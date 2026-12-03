import { t } from 'elysia'

export const ApiKeySchema = t.String({
  example: 'ap1k3y',
  description:
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
})

export const ApiSecretSchema = t.String({
  example: '230e6cf0709417176df1b4fc1e083adc',
  description:
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
})

export const LinksSchema = t.Object(
  {
    href: t.Optional(
      t.String({
        format: 'url',
        example: '/v1/applications/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
        description: 'The link URL.',
      }),
    ),
  },
  {
    description:
      'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
  },
)

export const KeysSchema = t.Object(
  {
    public_key: t.Optional(
      t.String({
        example: 'PUBLIC_KEY',
        description:
          'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
      }),
    ),
  },
  { description: 'The Nexmo product that you access with this application.' },
)

export const MessagesSchema = t.Object(
  {
    webhooks: t.Optional(
      t.Array(
        t.Object({
          endpoint: t.String({
            format: 'url',
            example: 'https://example.com/webhooks/status',
            description:
              '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
          }),
          endpoint_type: t.UnionEnum(['inbound_url', 'status_url'], {
            example: 'status_url',
            default: undefined,
          }),
          http_method: t.UnionEnum(['GET', 'POST'], {
            example: 'POST',
            description:
              'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
            default: undefined,
          }),
        }),
      ),
    ),
  },
  { description: 'The Nexmo product that you access with this application.' },
)

export const VoiceSchema = t.Object(
  {
    webhooks: t.Optional(
      t.Array(
        t.Object({
          endpoint: t.String({
            format: 'url',
            example: 'https://example.com/webhooks/answer',
            description:
              '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
          }),
          endpoint_type: t.UnionEnum(['answer_url', 'event_url'], {
            example: 'answer_url',
            default: undefined,
          }),
          http_method: t.UnionEnum(['GET', 'POST'], {
            example: 'GET',
            description:
              'The HTTP method used to send event information to the `event_url` or `answer_url`.',
            default: undefined,
          }),
        }),
      ),
    ),
  },
  { description: 'The Nexmo product that you access with this application.' },
)

export const ApplicationSchema = t.Object({
  _links: t.Optional(LinksSchema),
  id: t.Optional(t.Unknown()),
  keys: t.Optional(KeysSchema),
  messages: MessagesSchema,
  name: t.Unknown(),
  voice: VoiceSchema,
})

export const ApplicationBaseSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'The ID allocated to your application by Nexmo.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'My Application', description: 'The name of your application' }),
  ),
})

export const KeysWithPrivateKeySchema = t.Intersect([
  KeysSchema,
  t.Object({
    private_key: t.Optional(
      t.String({
        example: 'PRIVATE_KEY',
        description:
          'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
      }),
    ),
  }),
])

export const ApplicationCreatedSchema = t.Intersect([
  ApplicationSchema,
  t.Object({ keys: t.Optional(KeysWithPrivateKeySchema) }),
])

export const ApplicationsSchema = t.Object({
  _embedded: t.Unknown(),
  _links: LinksSchema,
  count: t.Unknown(),
  page_index: t.Unknown(),
  page_size: t.Unknown(),
})

export const ApplicationsBaseSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      applications: t.Optional(
        t.Array(ApplicationSchema, {
          description:
            'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
        }),
      ),
    }),
  ),
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of items associated with your account.',
    }),
  ),
  page_index: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The offset from the first page.',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'The number of items returned on each call to this endpoint. The default is 10 records.',
    }),
  ),
})
