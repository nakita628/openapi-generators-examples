import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApiKeySchema, ApiSecretSchema } from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    tbValidator(
      'query',
      Type.Object({
        api_key: Type.String(),
        api_secret: Type.String(),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    tbValidator(
      'json',
      Type.Object({
        answer_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to make the request to `answer_url`. The default value is `GET`.',
            examples: ['GET'],
          }),
        ),
        answer_url: Type.Optional(
          Type.String({
            description:
              'The URL where your webhook delivers the Nexmo Call Control Object that governs this call. As soon as your user answers a call Nexmo makes a request to `answer_url`. Required for inbound calls only.',
            examples: ['https://example.com/webhooks/answer'],
          }),
        ),
        api_key: ApiKeySchema,
        api_secret: ApiSecretSchema,
        event_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to send event information to `event_url`. The default value is `POST`. For `voice` type applications only.',
            examples: ['POST'],
          }),
        ),
        event_url: Type.Optional(
          Type.String({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes for `voice` applications. Always required for `voice` applications.',
            examples: ['https://example.com/webhooks/event'],
          }),
        ),
        inbound_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to send event information to `inbound_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          }),
        ),
        inbound_url: Type.Optional(
          Type.String({
            description:
              'Nexmo sends a request to this URL when an inbound message is received. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/inbound'],
          }),
        ),
        name: Type.String({
          description: 'The name of your application.',
          examples: ['My Application'],
        }),
        status_method: Type.Optional(
          Type.String({
            description:
              'The HTTP method used to send event information to `status_url`. The default value is `POST`. For `messages` type applications only.',
            examples: ['POST'],
          }),
        ),
        status_url: Type.Optional(
          Type.String({
            description:
              'Nexmo sends event information asynchronously to this URL when status changes. Required for `messages` type applications only.',
            examples: ['https://example.com/webhooks/status'],
          }),
        ),
        type: Type.Union([Type.Literal('voice'), Type.Literal('messages')], {
          description:
            'The Nexmo product or products that you access with this application. Currently `voice` and `messages` application types are supported.',
          examples: ['voice'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
