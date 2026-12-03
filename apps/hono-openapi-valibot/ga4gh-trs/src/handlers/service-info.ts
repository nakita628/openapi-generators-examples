import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
                    ),
                    v.metadata({ examples: ['org.ga4gh.myservice'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Name of this service. Should be human readable.'),
                    v.metadata({ examples: ['My project'] }),
                  ),
                  type: v.pipe(
                    v.object({
                      group: v.pipe(
                        v.string(),
                        v.description(
                          "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                        ),
                        v.metadata({ examples: ['org.ga4gh'] }),
                      ),
                      artifact: v.pipe(
                        v.string(),
                        v.description(
                          'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                        ),
                        v.metadata({ examples: ['beacon'] }),
                      ),
                      version: v.pipe(
                        v.string(),
                        v.description(
                          'Version of the API or specification. GA4GH specifications use semantic versioning.',
                        ),
                        v.metadata({ examples: ['1.0.0'] }),
                      ),
                    }),
                    v.description('Type of a GA4GH service'),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Description of the service. Should be human readable and provide information about the service.',
                      ),
                      v.metadata({ examples: ['This service provides...'] }),
                    ),
                  ),
                  organization: v.pipe(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the organization responsible for the service'),
                        v.metadata({ examples: ['My organization'] }),
                      ),
                      url: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('URL of the website of the organization (RFC 3986 format)'),
                        v.metadata({ examples: ['https://example.com'] }),
                      ),
                    }),
                    v.description('Organization providing the service'),
                  ),
                  contactUrl: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
                      ),
                      v.metadata({ examples: ['mailto:support@example.com'] }),
                    ),
                  ),
                  documentationUrl: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
                      ),
                      v.metadata({ examples: ['https://docs.myservice.example.com'] }),
                    ),
                  ),
                  createdAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
                      ),
                      v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
                    ),
                  ),
                  updatedAt: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Timestamp describing when the service was last updated (RFC 3339 format)',
                      ),
                      v.metadata({ examples: ['2019-06-04T12:58:19Z'] }),
                    ),
                  ),
                  environment: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
                      ),
                      v.metadata({ examples: ['test'] }),
                    ),
                  ),
                  version: v.pipe(
                    v.string(),
                    v.description(
                      'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
                    ),
                    v.metadata({ examples: ['1.0.0'] }),
                  ),
                }),
                v.description('GA4GH service'),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
