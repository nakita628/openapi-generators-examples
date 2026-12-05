import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                title: z
                  .string()
                  .meta({ examples: ['Meteorological data server'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({
                    examples: [
                      'Access to Meteorological data via a Web API that conforms to the OGC API Environmental Data Retrieval specification.',
                    ],
                  })
                  .exactOptional(),
                links: z
                  .array(
                    z.object({
                      href: z
                        .string()
                        .meta({
                          examples: [
                            'https://example.com/collections/monitoringsites/locations/1234',
                          ],
                        }),
                      rel: z.string().meta({ examples: ['alternate'] }),
                      type: z
                        .string()
                        .meta({ examples: ['application/geo+json'] })
                        .exactOptional(),
                      hreflang: z
                        .string()
                        .meta({ examples: ['en'] })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ examples: ['Monitoring site name'] })
                        .exactOptional(),
                      length: z.int().exactOptional(),
                      templated: z
                        .boolean()
                        .meta({
                          description:
                            'defines if the link href value is a template with values requiring replacement',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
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
                keywords: z
                  .array(z.string())
                  .meta({ examples: ['Temperature'] })
                  .exactOptional(),
                provider: z
                  .object({
                    name: z
                      .string()
                      .meta({ description: 'Name of organization providing the service' })
                      .exactOptional(),
                    url: z
                      .string()
                      .meta({ description: 'Link to service providers website' })
                      .exactOptional(),
                  })
                  .exactOptional(),
                contact: z
                  .object({
                    email: z
                      .string()
                      .meta({ description: 'Email address of service provider' })
                      .exactOptional(),
                    phone: z
                      .string()
                      .meta({ description: 'Phone number of service provider' })
                      .exactOptional(),
                    fax: z
                      .string()
                      .meta({ description: 'Fax number of service provider' })
                      .exactOptional(),
                    hours: z.string().exactOptional(),
                    instructions: z.string().exactOptional(),
                    address: z.string().exactOptional(),
                    postalCode: z.string().exactOptional(),
                    city: z.string().exactOptional(),
                    stateorprovince: z.string().exactOptional(),
                    country: z.string().exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
          'text/html': { schema: resolver(z.string()) },
        },
      },
    },
  }),
  validator('query', z.object({ f: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
