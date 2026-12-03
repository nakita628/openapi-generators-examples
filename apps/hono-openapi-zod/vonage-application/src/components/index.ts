import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApiKeySchema = z
  .string()
  .meta({
    description:
      'You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)',
    examples: ['ap1k3y'],
  })
  .meta({ ref: 'apiKey' })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiSecretSchema = z
  .string()
  .meta({
    description:
      'You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)',
    examples: ['230e6cf0709417176df1b4fc1e083adc'],
  })
  .meta({ ref: 'apiSecret' })

export type ApiSecret = z.infer<typeof ApiSecretSchema>

export const LinksSchema = z
  .object({
    href: z
      .url()
      .meta({
        description: 'The link URL.',
        examples: ['/v1/applications/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A series of links between resources in this API in the following [HAL specification](http://stateless.co/hal_specification.html).',
  })
  .meta({ ref: 'links' })

export type Links = z.infer<typeof LinksSchema>

export const KeysSchema = z
  .object({
    public_key: z
      .string()
      .meta({
        description:
          'The public key used to validate the [JWT](https://en.wikipedia.org/wiki/JSON_Web_Token).',
        examples: ['PUBLIC_KEY'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The Nexmo product that you access with this application.' })
  .meta({ ref: 'keys' })

export type Keys = z.infer<typeof KeysSchema>

export const MessagesSchema = z
  .object({
    webhooks: z
      .array(
        z.object({
          endpoint: z
            .url()
            .meta({
              description:
                '`inbound_url`: The URL where inbound messages are delivered. `status_url`: The URL where message status is delivered.',
              examples: ['https://example.com/webhooks/status'],
            }),
          endpoint_type: z.enum(['inbound_url', 'status_url']).meta({ examples: ['status_url'] }),
          http_method: z
            .enum(['GET', 'POST'])
            .meta({
              description:
                'The HTTP method used to send data to the `inbound_url` or `status_url`. Default is POST.',
              examples: ['POST'],
            }),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Nexmo product that you access with this application.' })
  .meta({ ref: 'messages' })

export type Messages = z.infer<typeof MessagesSchema>

export const VoiceSchema = z
  .object({
    webhooks: z
      .array(
        z.object({
          endpoint: z
            .url()
            .meta({
              description:
                '`answer_url`: The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to answer_url. `event_url`: Nexmo sends event information asynchronously to this URL when status changes.',
              examples: ['https://example.com/webhooks/answer'],
            }),
          endpoint_type: z.enum(['answer_url', 'event_url']).meta({ examples: ['answer_url'] }),
          http_method: z
            .enum(['GET', 'POST'])
            .meta({
              description:
                'The HTTP method used to send event information to the `event_url` or `answer_url`.',
              examples: ['GET'],
            }),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Nexmo product that you access with this application.' })
  .meta({ ref: 'voice' })

export type Voice = z.infer<typeof VoiceSchema>

export const ApplicationSchema = z
  .object({
    _links: LinksSchema.exactOptional(),
    id: z.unknown().exactOptional(),
    keys: KeysSchema.exactOptional(),
    messages: MessagesSchema,
    name: z.unknown(),
    voice: VoiceSchema,
  })
  .meta({ ref: 'application' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID allocated to your application by Nexmo.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of your application', examples: ['My Application'] })
      .exactOptional(),
  })
  .meta({ ref: 'applicationBase' })

export type ApplicationBase = z.infer<typeof ApplicationBaseSchema>

export const KeysWithPrivateKeySchema = z
  .intersection(
    KeysSchema,
    z.object({
      private_key: z
        .string()
        .meta({
          description:
            'The private key you use to generate the JSON Web Token (JWT) that authenticates your requests to Messages API.',
          examples: ['PRIVATE_KEY'],
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'keysWithPrivateKey' })

export type KeysWithPrivateKey = z.infer<typeof KeysWithPrivateKeySchema>

export const ApplicationCreatedSchema = z
  .intersection(ApplicationSchema, z.object({ keys: KeysWithPrivateKeySchema.exactOptional() }))
  .meta({ ref: 'applicationCreated' })

export type ApplicationCreated = z.infer<typeof ApplicationCreatedSchema>

export const ApplicationsSchema = z
  .object({
    _embedded: z.unknown(),
    _links: LinksSchema,
    count: z.unknown(),
    page_index: z.unknown(),
    page_size: z.unknown(),
  })
  .meta({ ref: 'applications' })

export type Applications = z.infer<typeof ApplicationsSchema>

export const ApplicationsBaseSchema = z
  .object({
    _embedded: z
      .object({
        applications: z
          .array(ApplicationSchema)
          .meta({
            description:
              'The collection of your applications. Each object contains information about an an individual application. The public_key is not included in the application information.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    count: z
      .int()
      .meta({ description: 'The number of items associated with your account.', examples: [1] })
      .exactOptional(),
    page_index: z
      .int()
      .meta({ description: 'The offset from the first page.', examples: [1] })
      .exactOptional(),
    page_size: z
      .int()
      .meta({
        description:
          'The number of items returned on each call to this endpoint. The default is 10 records.',
        examples: [10],
      })
      .exactOptional(),
  })
  .meta({ ref: 'applicationsBase' })

export type ApplicationsBase = z.infer<typeof ApplicationsBaseSchema>

export const ApiKeyQueryStringParamsSchema = resolver(z.string())
export const ApiSecretQueryStringParamsSchema = resolver(z.string())
export const AppIdParamsSchema = resolver(z.string())
