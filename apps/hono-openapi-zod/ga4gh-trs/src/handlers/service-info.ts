import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  describeRoute({
    summary:
      'Show information about this service. It is assumed that removing this endpoint from a URL will result in a valid URL to query against',
    operationId: 'getServiceInfo',
    tags: ['service-info'],
    responses: {
      '200': {
        description:
          'A successful operation to request the service information about this running service.',
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
                      examples: ['org.ga4gh.myservice'],
                    }),
                  name: z
                    .string()
                    .meta({
                      description: 'Name of this service. Should be human readable.',
                      examples: ['My project'],
                    }),
                  type: z
                    .object({
                      group: z
                        .string()
                        .meta({
                          description:
                            "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                          examples: ['org.ga4gh'],
                        }),
                      artifact: z
                        .string()
                        .meta({
                          description:
                            'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                          examples: ['beacon'],
                        }),
                      version: z
                        .string()
                        .meta({
                          description:
                            'Version of the API or specification. GA4GH specifications use semantic versioning.',
                          examples: ['1.0.0'],
                        }),
                    })
                    .meta({ description: 'Type of a GA4GH service' }),
                  description: z
                    .string()
                    .meta({
                      description:
                        'Description of the service. Should be human readable and provide information about the service.',
                      examples: ['This service provides...'],
                    })
                    .exactOptional(),
                  organization: z
                    .object({
                      name: z
                        .string()
                        .meta({
                          description: 'Name of the organization responsible for the service',
                          examples: ['My organization'],
                        }),
                      url: z
                        .url()
                        .meta({
                          description: 'URL of the website of the organization (RFC 3986 format)',
                          examples: ['https://example.com'],
                        }),
                    })
                    .meta({ description: 'Organization providing the service' }),
                  contactUrl: z
                    .url()
                    .meta({
                      description:
                        'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
                      examples: ['mailto:support@example.com'],
                    })
                    .exactOptional(),
                  documentationUrl: z
                    .url()
                    .meta({
                      description:
                        'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
                      examples: ['https://docs.myservice.example.com'],
                    })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
                      examples: ['2019-06-04T12:58:19Z'],
                    })
                    .exactOptional(),
                  updatedAt: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Timestamp describing when the service was last updated (RFC 3339 format)',
                      examples: ['2019-06-04T12:58:19Z'],
                    })
                    .exactOptional(),
                  environment: z
                    .string()
                    .meta({
                      description:
                        'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
                      examples: ['test'],
                    })
                    .exactOptional(),
                  version: z
                    .string()
                    .meta({
                      description:
                        'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
                      examples: ['1.0.0'],
                    }),
                })
                .meta({ description: 'GA4GH service' }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
