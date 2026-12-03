import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySchema = type('string').describe(
  'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
)

export type ApiKey = typeof ApiKeySchema.infer

export const ApiSecretSchema = type('string').describe(
  'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
)

export type ApiSecret = typeof ApiSecretSchema.infer

export const LinksSchema = type({ 'href?': type('string.url').describe('The link URL.') }).describe(
  'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
)

export type Links = typeof LinksSchema.infer

export const KeysSchema = type({
  'public_key?': type('string').describe(
    'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
  ),
}).describe('The Nexmo product that you access with this application.')

export type Keys = typeof KeysSchema.infer

export const MessagesSchema = type({
  'webhooks?': type(
    type({
      endpoint: type('string.url').describe(
        '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
      ),
      endpoint_type: "'inbound_url' | 'status_url'",
      http_method: type("'GET' | 'POST'").describe(
        'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
      ),
    }),
  ).array(),
}).describe('The Nexmo product that you access with this application.')

export type Messages = typeof MessagesSchema.infer

export const VoiceSchema = type({
  'webhooks?': type(
    type({
      endpoint: type('string.url').describe(
        '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
      ),
      endpoint_type: "'answer_url' | 'event_url'",
      http_method: type("'GET' | 'POST'").describe(
        'The HTTP method used to send event information to the `event_url` or `answer_url`.',
      ),
    }),
  ).array(),
}).describe('The Nexmo product that you access with this application.')

export type Voice = typeof VoiceSchema.infer

export const ApplicationSchema = type({
  '_links?': LinksSchema,
  'id?': 'unknown',
  'keys?': KeysSchema,
  messages: MessagesSchema,
  name: 'unknown',
  voice: VoiceSchema,
})

export type Application = typeof ApplicationSchema.infer

export const ApplicationBaseSchema = type({
  'id?': type('string').describe('The ID allocated to your application by Nexmo.'),
  'name?': type('string').describe('The name of your application'),
})

export type ApplicationBase = typeof ApplicationBaseSchema.infer

export const KeysWithPrivateKeySchema = type(KeysSchema).and(
  type({
    'private_key?': type('string').describe(
      'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
    ),
  }),
)

export type KeysWithPrivateKey = typeof KeysWithPrivateKeySchema.infer

export const ApplicationCreatedSchema = type(ApplicationSchema).and(
  type({ 'keys?': KeysWithPrivateKeySchema }),
)

export type ApplicationCreated = typeof ApplicationCreatedSchema.infer

export const ApplicationsSchema = type({
  _embedded: 'unknown',
  _links: LinksSchema,
  count: 'unknown',
  page_index: 'unknown',
  page_size: 'unknown',
})

export type Applications = typeof ApplicationsSchema.infer

export const ApplicationsBaseSchema = type({
  '_embedded?': type({
    'applications?': type(ApplicationSchema)
      .array()
      .describe(
        'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
      ),
  }),
  'count?': type('number.integer').describe('The number of items associated with your account.'),
  'page_index?': type('number.integer').describe('The offset from the first page.'),
  'page_size?': type('number.integer').describe(
    'The number of items returned on each call to this endpoint. The default is 10 records.',
  ),
})

export type ApplicationsBase = typeof ApplicationsBaseSchema.infer

export const ApiKeyQueryStringParamsSchema = type('string')
export const ApiSecretQueryStringParamsSchema = type('string')
export const AppIdParamsSchema = type('string')

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      api_secret: 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApplicationsSchema['~standard'] },
})

export const postHandler = defineHandler({
  json: {
    '~standard': type({
      'answer_method?': type('string').describe(
        'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
      ),
      'answer_url?': type('string').describe(
        'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      'event_method?': type('string').describe(
        'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
      ),
      'event_url?': type('string').describe(
        'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
      ),
      'inbound_method?': type('string').describe(
        'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
      ),
      'inbound_url?': type('string').describe(
        'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
      ),
      name: type('string').describe('The name of your application.'),
      'status_method?': type('string').describe(
        'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
      ),
      'status_url?': type('string').describe(
        'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
      ),
      type: type("'voice' | 'messages'").describe(
        'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApplicationCreatedSchema['~standard'] },
})

export const getAppIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const putAppIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'answer_method?': type('string').describe(
        'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
      ),
      'answer_url?': type('string.url').describe(
        'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
      ),
      api_key: ApiKeySchema,
      api_secret: ApiSecretSchema,
      'event_method?': type('string').describe(
        'The HTTP method used to send event information to `event_url`. The default value is POST.',
      ),
      'event_url?': type('string.url').describe(
        'Nexmo sends event information asynchronously to this URL when status changes.',
      ),
      name: type('string').describe('The name of your application.'),
      type: type("'voice' | 'messages'").describe(
        "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
      ),
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const deleteAppIdHandler = defineHandler({
  param: { '~standard': type({ app_id: 'string' })['~standard'] },
})
