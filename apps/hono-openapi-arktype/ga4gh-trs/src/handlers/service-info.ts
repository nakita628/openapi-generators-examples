import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                id: type('string').describe(
                  'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
                ),
                name: type('string').describe('Name of this service. Should be human readable.'),
                type: type({
                  group: type('string').describe(
                    "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                  ),
                  artifact: type('string').describe(
                    'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                  ),
                  version: type('string').describe(
                    'Version of the API or specification. GA4GH specifications use semantic versioning.',
                  ),
                }).describe('Type of a GA4GH service'),
                'description?': type('string').describe(
                  'Description of the service. Should be human readable and provide information about the service.',
                ),
                organization: type({
                  name: type('string').describe(
                    'Name of the organization responsible for the service',
                  ),
                  url: type('string.url').describe(
                    'URL of the website of the organization (RFC 3986 format)',
                  ),
                }).describe('Organization providing the service'),
                'contactUrl?': type('string.url').describe(
                  'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
                ),
                'documentationUrl?': type('string.url').describe(
                  'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
                ),
                'createdAt?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
                ),
                'updatedAt?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Timestamp describing when the service was last updated (RFC 3339 format)',
                ),
                'environment?': type('string').describe(
                  'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
                ),
                version: type('string').describe(
                  'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
                ),
              }).describe('GA4GH service'),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
