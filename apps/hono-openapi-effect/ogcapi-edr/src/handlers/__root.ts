import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['Capabilities'],
    summary: 'landing page of this API',
    description:
      'The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.',
    operationId: 'getLandingPage',
    responses: {
      '200': {
        description: 'links to the API capabilities',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  title: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Meteorological data server'] }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
                      ],
                    }),
                  ),
                  links: Schema.Array(
                    Schema.Struct({
                      href: Schema.String.annotate({
                        jsonSchemaExamples: [
                          'https://example.com/collections/monitoringsites/locations/1234',
                        ],
                      }),
                      rel: Schema.String.annotate({ jsonSchemaExamples: ['alternate'] }),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['application/geo+json'] }),
                      ),
                      hreflang: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['en'] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Monitoring site name'] }),
                      ),
                      length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      templated: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'defines if the link href value is a template with values requiring replacement',
                        }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
                      {
                        href: 'https://example.org/edr/collections',
                        hreflang: 'en',
                        rel: 'data',
                        type: 'application/json',
                        title: '',
                      },
                    ],
                  }),
                  keywords: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['Temperature'] }),
                  ),
                  provider: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Name of organization providing the service',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Link to service providers website',
                        }),
                      ),
                    }),
                  ),
                  contact: Schema.optionalKey(
                    Schema.Struct({
                      email: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Email address of service provider',
                        }),
                      ),
                      phone: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Phone number of service provider' }),
                      ),
                      fax: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Fax number of service provider' }),
                      ),
                      hours: Schema.optionalKey(Schema.String),
                      instructions: Schema.optionalKey(Schema.String),
                      address: Schema.optionalKey(Schema.String),
                      postalCode: Schema.optionalKey(Schema.String),
                      city: Schema.optionalKey(Schema.String),
                      stateorprovince: Schema.optionalKey(Schema.String),
                      country: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
            ),
          },
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ f: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
