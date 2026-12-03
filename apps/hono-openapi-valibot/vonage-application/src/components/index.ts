import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
    ),
    v.metadata({ examples: ['ap1k3y'] }),
  ),
  v.metadata({ ref: 'apiKey' }),
)

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ApiSecretSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
    ),
    v.metadata({ examples: ['230e6cf0709417176df1b4fc1e083adc'] }),
  ),
  v.metadata({ ref: 'apiSecret' }),
)

export type ApiSecret = v.InferOutput<typeof ApiSecretSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        href: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The link URL.'),
          v.metadata({ examples: ['/v1/applications/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    ),
    v.description(
      'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
    ),
  ),
  v.metadata({ ref: 'links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const KeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        public_key: v.pipe(
          v.string(),
          v.description(
            'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
          ),
          v.metadata({ examples: ['PUBLIC_KEY'] }),
        ),
      }),
    ),
    v.description('The Nexmo product that you access with this application.'),
  ),
  v.metadata({ ref: 'keys' }),
)

export type Keys = v.InferOutput<typeof KeysSchema>

export const MessagesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        webhooks: v.array(
          v.object({
            endpoint: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
              ),
              v.metadata({ examples: ['https://example.com/webhooks/status'] }),
            ),
            endpoint_type: v.pipe(
              v.picklist(['inbound_url', 'status_url']),
              v.metadata({ examples: ['status_url'] }),
            ),
            http_method: v.pipe(
              v.picklist(['GET', 'POST']),
              v.description(
                'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
              ),
              v.metadata({ examples: ['POST'] }),
            ),
          }),
        ),
      }),
    ),
    v.description('The Nexmo product that you access with this application.'),
  ),
  v.metadata({ ref: 'messages' }),
)

export type Messages = v.InferOutput<typeof MessagesSchema>

export const VoiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        webhooks: v.array(
          v.object({
            endpoint: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
              ),
              v.metadata({ examples: ['https://example.com/webhooks/answer'] }),
            ),
            endpoint_type: v.pipe(
              v.picklist(['answer_url', 'event_url']),
              v.metadata({ examples: ['answer_url'] }),
            ),
            http_method: v.pipe(
              v.picklist(['GET', 'POST']),
              v.description(
                'The HTTP method used to send event information to the `event_url` or `answer_url`.',
              ),
              v.metadata({ examples: ['GET'] }),
            ),
          }),
        ),
      }),
    ),
    v.description('The Nexmo product that you access with this application.'),
  ),
  v.metadata({ ref: 'voice' }),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

export const ApplicationSchema = v.pipe(
  v.object({
    _links: v.optional(LinksSchema),
    id: v.optional(v.unknown()),
    keys: v.optional(KeysSchema),
    messages: MessagesSchema,
    name: v.unknown(),
    voice: VoiceSchema,
  }),
  v.metadata({ ref: 'application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationBaseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID allocated to your application by Nexmo.'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of your application'),
        v.metadata({ examples: ['My Application'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'applicationBase' }),
)

export type ApplicationBase = v.InferOutput<typeof ApplicationBaseSchema>

export const KeysWithPrivateKeySchema = v.pipe(
  v.intersect([
    KeysSchema,
    v.partial(
      v.object({
        private_key: v.pipe(
          v.string(),
          v.description(
            'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
          ),
          v.metadata({ examples: ['PRIVATE_KEY'] }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'keysWithPrivateKey' }),
)

export type KeysWithPrivateKey = v.InferOutput<typeof KeysWithPrivateKeySchema>

export const ApplicationCreatedSchema = v.pipe(
  v.intersect([ApplicationSchema, v.partial(v.object({ keys: KeysWithPrivateKeySchema }))]),
  v.metadata({ ref: 'applicationCreated' }),
)

export type ApplicationCreated = v.InferOutput<typeof ApplicationCreatedSchema>

export const ApplicationsSchema = v.pipe(
  v.object({
    _embedded: v.unknown(),
    _links: LinksSchema,
    count: v.unknown(),
    page_index: v.unknown(),
    page_size: v.unknown(),
  }),
  v.metadata({ ref: 'applications' }),
)

export type Applications = v.InferOutput<typeof ApplicationsSchema>

export const ApplicationsBaseSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(
        v.object({
          applications: v.pipe(
            v.array(ApplicationSchema),
            v.description(
              'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
            ),
          ),
        }),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items associated with your account.'),
        v.metadata({ examples: [1] }),
      ),
      page_index: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The offset from the first page.'),
        v.metadata({ examples: [1] }),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of items returned on each call to this endpoint. The default is 10 records.',
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  v.metadata({ ref: 'applicationsBase' }),
)

export type ApplicationsBase = v.InferOutput<typeof ApplicationsBaseSchema>

export const ApiKeyQueryStringParamsSchema = resolver(v.string())
export const ApiSecretQueryStringParamsSchema = resolver(v.string())
export const AppIdParamsSchema = resolver(v.string())
