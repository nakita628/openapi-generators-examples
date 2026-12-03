import { t, type UnwrapSchema } from 'elysia'

export const ServiceInfoModel = {
  GetServiceInfoResponse200: t.Intersect([
    t.Object(
      {
        id: t.String({
          example: 'org.ga4gh.myservice',
          description:
            'Unique ID of this service. Reverse domain name notation is recommended, though not required. The identifier should attempt to be globally unique so it can be used in downstream aggregator services e.g. Service Registry.',
        }),
        name: t.String({
          example: 'My project',
          description: 'Name of this service. Should be human readable.',
        }),
        type: t.Object(
          {
            group: t.String({
              example: 'org.ga4gh',
              description:
                "Namespace in reverse domain name format. Use `org.ga4gh` for implementations compliant with official GA4GH specifications. For services with custom APIs not standardized by GA4GH, or implementations diverging from official GA4GH specifications, use a different namespace (e.g. your organization's reverse domain name).",
            }),
            artifact: t.String({
              example: 'beacon',
              description:
                'Name of the API or GA4GH specification implemented. Official GA4GH types should be assigned as part of standards approval process. Custom artifacts are supported.',
            }),
            version: t.String({
              example: '1.0.0',
              description:
                'Version of the API or specification. GA4GH specifications use semantic versioning.',
            }),
          },
          { description: 'Type of a GA4GH service' },
        ),
        description: t.Optional(
          t.String({
            example: 'This service provides...',
            description:
              'Description of the service. Should be human readable and provide information about the service.',
          }),
        ),
        organization: t.Object(
          {
            name: t.String({
              example: 'My organization',
              description: 'Name of the organization responsible for the service',
            }),
            url: t.String({
              format: 'uri',
              example: 'https://example.com',
              description: 'URL of the website of the organization (RFC 3986 format)',
            }),
          },
          { description: 'Organization providing the service' },
        ),
        contactUrl: t.Optional(
          t.String({
            format: 'uri',
            example: 'mailto:support@example.com',
            description:
              'URL of the contact for the provider of this service, e.g. a link to a contact form (RFC 3986 format), or an email (RFC 2368 format).',
          }),
        ),
        documentationUrl: t.Optional(
          t.String({
            format: 'uri',
            example: 'https://docs.myservice.example.com',
            description:
              'URL of the documentation of this service (RFC 3986 format). This should help someone learn how to use your service, including any specifics required to access data, e.g. authentication.',
          }),
        ),
        createdAt: t.Optional(
          t.Date({
            example: '2019-06-04T12:58:19Z',
            description:
              'Timestamp describing when the service was first deployed and available (RFC 3339 format)',
          }),
        ),
        updatedAt: t.Optional(
          t.Date({
            example: '2019-06-04T12:58:19Z',
            description: 'Timestamp describing when the service was last updated (RFC 3339 format)',
          }),
        ),
        environment: t.Optional(
          t.String({
            example: 'test',
            description:
              'Environment the service is running in. Use this to distinguish between production, development and testing/staging deployments. Suggested values are prod, test, dev, staging. However this is advised and not enforced.',
          }),
        ),
        version: t.String({
          example: '1.0.0',
          description:
            'Version of the service being described. Semantic versioning is recommended, but other identifiers, such as dates or commit hashes, are also allowed. The version should be changed whenever the service is updated.',
        }),
      },
      { description: 'GA4GH service' },
    ),
    t.Object({
      maxBulkRequestLength: t.Integer({
        maximum: 9007199254740991,
        description:
          'DEPRECATED - In 2.0 this will move to under the drs section of service info and not at the root level. The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
      }),
      type: t.Object({ artifact: t.Literal('drs', { example: 'drs' }) }),
      drs: t.Optional(
        t.Object({
          maxBulkRequestLength: t.Integer({
            maximum: 9007199254740991,
            description:
              'The max length the bulk request endpoints can handle (>= 1) before generating a 413 error e.g. how long can the arrays bulk_object_ids and bulk_object_access_ids be for this server.',
          }),
          objectCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of objects in this DRS service.',
            }),
          ),
          totalObjectSize: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The total size of all objects in this DRS service in bytes.  As a general best practice, file bytes are counted for each unique file and not cloud mirrors or other redundant copies.',
            }),
          ),
        }),
      ),
    }),
  ]),
} as const

export type ServiceInfoModel = {
  [k in keyof typeof ServiceInfoModel]: UnwrapSchema<(typeof ServiceInfoModel)[k]>
}
