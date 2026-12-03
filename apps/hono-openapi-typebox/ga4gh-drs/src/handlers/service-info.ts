import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const serviceInfoHandler = new Hono().get(
  '/service-info',
  describeRoute({
    summary: 'Retrieve information about this service',
    description:
      'Returns information about the DRS service along with stats pertaning to total object count and cumulative size in bytes.\n\nExtends the\n[v1.0.0 GA4GH Service Info specification](https://github.com/ga4gh-discovery/ga4gh-service-info)\nas the standardized format for GA4GH web services to self-describe.\n\nAccording to the \n[service-info type registry](https://github.com/ga4gh/TASC/blob/master/service-info/ga4gh-service-info.json)\nmaintained by the [Technical Alignment Sub Committee (TASC)](https://github.com/ga4gh/TASC),\na DRS service MUST have:\n  * a `type.group` value of `org.ga4gh`\n  * a `type.artifact` value of `drs`\n\ne.g.\n```\n{\n    "id": "com.example.drs",\n    "description": "Serves data according to DRS specification",\n    ...\n    "type": {\n        "group": "org.ga4gh",\n        "artifact": "drs",\n        "version": "1.5"\n    }\n    ...\n    "drs":{\n      "maxBulkRequestLength": 200,\n      "stats": {\n        "objectCount": 774560,\n        "totalObjectSize": 4018437188907752\n      }\n    }\n}\n```\n\nSee the [Service Registry Appendix](#tag/GA4GH-Service-Registry) for more information on how to register a DRS service with a service registry.',
    operationId: 'GetServiceInfo',
    responses: {
      '200': {
        description: 'Retrieve info about the DRS service',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      id: Type.String({
                        description:
                          'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
                        examples: ['org.ga4gh.myservice'],
                      }),
                      name: Type.String({
                        description: 'Name of this service. Should be human readable.',
                        examples: ['My project'],
                      }),
                      type: Type.Object(
                        {
                          group: Type.String({
                            description:
                              "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
                            examples: ['org.ga4gh'],
                          }),
                          artifact: Type.String({
                            description:
                              'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
                            examples: ['beacon'],
                          }),
                          version: Type.String({
                            description:
                              'Version of the API or specification. GA4GH specifications use semantic versioning.',
                            examples: ['1.0.0'],
                          }),
                        },
                        { description: 'Type of a GA4GH service' },
                      ),
                      description: Type.Optional(
                        Type.String({
                          description:
                            'Description of the service. Should be human readable and provide information about the service.',
                          examples: ['This service provides...'],
                        }),
                      ),
                      organization: Type.Object(
                        {
                          name: Type.String({
                            description: 'Name of the organization responsible for the service',
                            examples: ['My organization'],
                          }),
                          url: Type.String({
                            format: 'uri',
                            description: 'URL of the website of the organization (RFC 3986 format)',
                            examples: ['https://example.com'],
                          }),
                        },
                        { description: 'Organization providing the service' },
                      ),
                      contactUrl: Type.Optional(
                        Type.String({
                          format: 'uri',
                          description:
                            'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
                          examples: ['mailto:support@example.com'],
                        }),
                      ),
                      documentationUrl: Type.Optional(
                        Type.String({
                          format: 'uri',
                          description:
                            'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
                          examples: ['https://docs.myservice.example.com'],
                        }),
                      ),
                      createdAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
                          examples: ['2019-06-04T12:58:19Z'],
                        }),
                      ),
                      updatedAt: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description:
                            'Timestamp describing when the service was last updated (RFC 3339 format)',
                          examples: ['2019-06-04T12:58:19Z'],
                        }),
                      ),
                      environment: Type.Optional(
                        Type.String({
                          description:
                            'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
                          examples: ['test'],
                        }),
                      ),
                      version: Type.String({
                        description:
                          'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
                        examples: ['1.0.0'],
                      }),
                    },
                    { description: 'GA4GH service' },
                  ),
                  Type.Object({
                    maxBulkRequestLength: Type.Integer({
                      description:
                        'DEPRECATED - In 2.0 this will move to under the drs section of service info and not at the root level. The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
                    }),
                    type: Type.Object({ artifact: Type.Literal('drs', { examples: ['drs'] }) }),
                    drs: Type.Optional(
                      Type.Object({
                        maxBulkRequestLength: Type.Integer({
                          description:
                            'The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
                        }),
                        objectCount: Type.Optional(
                          Type.Integer({
                            description: 'The total number of objects in this DRS service.',
                          }),
                        ),
                        totalObjectSize: Type.Optional(
                          Type.Integer({
                            description:
                              'The total size of all objects in this DRS service in bytes.  As a general best practice, file bytes are counted for each unique file and not cloud mirrors or other redundant copies.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
      },
      '500': { $ref: '#/paths/~1objects/post/responses/500' },
    },
    tags: ['Service Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
