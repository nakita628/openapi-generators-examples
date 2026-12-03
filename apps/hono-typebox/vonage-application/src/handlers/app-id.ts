import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const appIdHandler = new Hono()
  .get(
    '/:app_id',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator('query', Type.Object({ api_key: Type.String(), api_secret: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:app_id',
    tbValidator('param', Type.Object({ app_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        answer_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
            default: 'GET',
          }),
        ),
        answer_url: Type.Optional(
          Type.String({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`.',
            examples: ['https://example.com/webhooks/answer'],
          }),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is POST.',
            examples: ['POST'],
            default: 'POST',
          }),
        ),
        event_url: Type.Optional(
          Type.String({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes.',
            examples: ['https://example.com/webhooks/event'],
          }),
        ),
        name: Type.String({
          description: 'The name of your application.',
          examples: ['UpdatedApplication'],
        }),
        type: Type.Union([Type.Literal('voice'), Type.Literal('messages')], {
          description:
            "The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported. You  can't change the type of application.",
          examples: ['voice'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:app_id', tbValidator('param', Type.Object({ app_id: Type.String() })), (c) => { throw new Error('Not implemented') })
