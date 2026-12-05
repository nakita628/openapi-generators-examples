import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                title: v.optional(
                  v.pipe(v.string(), v.metadata({ examples: ['Meteorological data server'] })),
                ),
                description: v.optional(
                  v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
                      ],
                    }),
                  ),
                ),
                links: v.pipe(
                  v.array(
                    v.object({
                      href: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'https://example.com/collections/monitoringsites/locations/1234',
                          ],
                        }),
                      ),
                      rel: v.pipe(v.string(), v.metadata({ examples: ['alternate'] })),
                      type: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['application/geo+json'] })),
                      ),
                      hreflang: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
                      title: v.optional(
                        v.pipe(v.string(), v.metadata({ examples: ['Monitoring site name'] })),
                      ),
                      length: v.optional(v.pipe(v.number(), v.integer())),
                      templated: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'defines if the link href value is a template with values requiring replacement',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.metadata({
                    examples: [
                      {
                        href: 'https://example.org/edr/collections',
                        hreflang: 'en',
                        rel: 'data',
                        type: 'application/json',
                        title: '',
                      },
                    ],
                  }),
                ),
                keywords: v.optional(
                  v.pipe(v.array(v.string()), v.metadata({ examples: ['Temperature'] })),
                ),
                provider: v.optional(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description('Name of organization providing the service'),
                      ),
                      url: v.pipe(v.string(), v.description('Link to service providers website')),
                    }),
                  ),
                ),
                contact: v.optional(
                  v.partial(
                    v.object({
                      email: v.pipe(v.string(), v.description('Email address of service provider')),
                      phone: v.pipe(v.string(), v.description('Phone number of service provider')),
                      fax: v.pipe(v.string(), v.description('Fax number of service provider')),
                      hours: v.string(),
                      instructions: v.string(),
                      address: v.string(),
                      postalCode: v.string(),
                      city: v.string(),
                      stateorprovince: v.string(),
                      country: v.string(),
                    }),
                  ),
                ),
              }),
            ),
          },
          'text/html': { schema: resolver(v.string()) },
        },
      },
    },
  }),
  validator('query', v.partial(v.object({ f: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
