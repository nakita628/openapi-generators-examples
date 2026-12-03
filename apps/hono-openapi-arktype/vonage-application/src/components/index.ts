import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApiKeySchema = type('string')
  .describe(
    'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
  )
  .configure({ ref: 'apiKey' })

export type ApiKey = typeof ApiKeySchema.infer

export const ApiSecretSchema = type('string')
  .describe(
    'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
  )
  .configure({ ref: 'apiSecret' })

export type ApiSecret = typeof ApiSecretSchema.infer

export const LinksSchema = type({ 'href?': type('string.url').describe('The link URL.') })
  .describe(
    'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
  )
  .configure({ ref: 'links' })

export type Links = typeof LinksSchema.infer

export const KeysSchema = type({
  'public_key?': type('string').describe(
    'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
  ),
})
  .describe('The Nexmo product that you access with this application.')
  .configure({ ref: 'keys' })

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
})
  .describe('The Nexmo product that you access with this application.')
  .configure({ ref: 'messages' })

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
})
  .describe('The Nexmo product that you access with this application.')
  .configure({ ref: 'voice' })

export type Voice = typeof VoiceSchema.infer

export const ApplicationSchema = type({
  '_links?': LinksSchema,
  'id?': 'unknown',
  'keys?': KeysSchema,
  messages: MessagesSchema,
  name: 'unknown',
  voice: VoiceSchema,
}).configure({ ref: 'application' })

export type Application = typeof ApplicationSchema.infer

export const ApplicationBaseSchema = type({
  'id?': type('string').describe('The ID allocated to your application by Nexmo.'),
  'name?': type('string').describe('The name of your application'),
}).configure({ ref: 'applicationBase' })

export type ApplicationBase = typeof ApplicationBaseSchema.infer

export const KeysWithPrivateKeySchema = type(KeysSchema)
  .and(
    type({
      'private_key?': type('string').describe(
        'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
      ),
    }),
  )
  .configure({ ref: 'keysWithPrivateKey' })

export type KeysWithPrivateKey = typeof KeysWithPrivateKeySchema.infer

export const ApplicationCreatedSchema = type(ApplicationSchema)
  .and(type({ 'keys?': KeysWithPrivateKeySchema }))
  .configure({ ref: 'applicationCreated' })

export type ApplicationCreated = typeof ApplicationCreatedSchema.infer

export const ApplicationsSchema = type({
  _embedded: 'unknown',
  _links: LinksSchema,
  count: 'unknown',
  page_index: 'unknown',
  page_size: 'unknown',
}).configure({ ref: 'applications' })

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
}).configure({ ref: 'applicationsBase' })

export type ApplicationsBase = typeof ApplicationsBaseSchema.infer

export const ApiKeyQueryStringParamsSchema = resolver(type('string'))
export const ApiSecretQueryStringParamsSchema = resolver(type('string'))
export const AppIdParamsSchema = resolver(type('string'))
