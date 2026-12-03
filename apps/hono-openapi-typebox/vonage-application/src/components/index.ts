import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ApiKeySchema = Type.String({
  ref: 'apiKey',
  description:
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
  examples: ['ap1k3y'],
})

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiSecretSchema = Type.String({
  ref: 'apiSecret',
  description:
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
  examples: ['230e6cf0709417176df1b4fc1e083adc'],
})

export type ApiSecret = Static<typeof ApiSecretSchema>

export const LinksSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description: 'The link URL.',
        examples: ['/v1/applications/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
  },
  {
    ref: 'links',
    description:
      'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
  },
)

export type Links = Static<typeof LinksSchema>

export const KeysSchema = Type.Object(
  {
    public_key: Type.Optional(
      Type.String({
        description:
          'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
        examples: ['PUBLIC_KEY'],
      }),
    ),
  },
  { ref: 'keys', description: 'The Nexmo product that you access with this application.' },
)

export type Keys = Static<typeof KeysSchema>

export const MessagesSchema = Type.Object(
  {
    webhooks: Type.Optional(
      Type.Array(
        Type.Object({
          endpoint: Type.String({
            description:
              '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
            examples: ['https://example.com/webhooks/status'],
          }),
          endpoint_type: Type.Union([Type.Literal('inbound_url'), Type.Literal('status_url')], {
            examples: ['status_url'],
          }),
          http_method: Type.Union([Type.Literal('GET'), Type.Literal('POST')], {
            description:
              'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
            examples: ['POST'],
          }),
        }),
      ),
    ),
  },
  { ref: 'messages', description: 'The Nexmo product that you access with this application.' },
)

export type Messages = Static<typeof MessagesSchema>

export const VoiceSchema = Type.Object(
  {
    webhooks: Type.Optional(
      Type.Array(
        Type.Object({
          endpoint: Type.String({
            description:
              '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
            examples: ['https://example.com/webhooks/answer'],
          }),
          endpoint_type: Type.Union([Type.Literal('answer_url'), Type.Literal('event_url')], {
            examples: ['answer_url'],
          }),
          http_method: Type.Union([Type.Literal('GET'), Type.Literal('POST')], {
            description:
              'The HTTP method used to send event information to the `event_url` or `answer_url`.',
            examples: ['GET'],
          }),
        }),
      ),
    ),
  },
  { ref: 'voice', description: 'The Nexmo product that you access with this application.' },
)

export type Voice = Static<typeof VoiceSchema>

export const ApplicationSchema = Type.Object(
  {
    _links: Type.Optional(LinksSchema),
    id: Type.Optional(Type.Unknown()),
    keys: Type.Optional(KeysSchema),
    messages: MessagesSchema,
    name: Type.Unknown(),
    voice: VoiceSchema,
  },
  { ref: 'application' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationBaseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID allocated to your application by Nexmo.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of your application', examples: ['My Application'] }),
    ),
  },
  { ref: 'applicationBase' },
)

export type ApplicationBase = Static<typeof ApplicationBaseSchema>

export const KeysWithPrivateKeySchema = Type.Intersect(
  [
    KeysSchema,
    Type.Object({
      private_key: Type.Optional(
        Type.String({
          description:
            'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
          examples: ['PRIVATE_KEY'],
        }),
      ),
    }),
  ],
  { ref: 'keysWithPrivateKey' },
)

export type KeysWithPrivateKey = Static<typeof KeysWithPrivateKeySchema>

export const ApplicationCreatedSchema = Type.Intersect(
  [ApplicationSchema, Type.Object({ keys: Type.Optional(KeysWithPrivateKeySchema) })],
  { ref: 'applicationCreated' },
)

export type ApplicationCreated = Static<typeof ApplicationCreatedSchema>

export const ApplicationsSchema = Type.Object(
  {
    _embedded: Type.Unknown(),
    _links: LinksSchema,
    count: Type.Unknown(),
    page_index: Type.Unknown(),
    page_size: Type.Unknown(),
  },
  { ref: 'applications' },
)

export type Applications = Static<typeof ApplicationsSchema>

export const ApplicationsBaseSchema = Type.Object(
  {
    _embedded: Type.Optional(
      Type.Object({
        applications: Type.Optional(
          Type.Array(ApplicationSchema, {
            description:
              'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
          }),
        ),
      }),
    ),
    count: Type.Optional(
      Type.Integer({
        description: 'The number of items associated with your account.',
        examples: [1],
      }),
    ),
    page_index: Type.Optional(
      Type.Integer({ description: 'The offset from the first page.', examples: [1] }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        description:
          'The number of items returned on each call to this endpoint. The default is 10 records.',
        examples: [10],
      }),
    ),
  },
  { ref: 'applicationsBase' },
)

export type ApplicationsBase = Static<typeof ApplicationsBaseSchema>

export const ApiKeyQueryStringParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiSecretQueryStringParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AppIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
