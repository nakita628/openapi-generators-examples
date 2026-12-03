import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ExtrasSchema, MessageSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prefix: Type.Optional(Type.String()),
        by: Type.Optional(Type.Union([Type.Literal('value'), Type.Literal('id')])),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/messages',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        start: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(Type.String({ default: 'now' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], {
            default: 'backwards',
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/messages',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    tbValidator('json', MessageSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          clientId: Type.Optional(
            Type.String({
              description:
                'The [client ID](https://www.ably.io/documentation/core-features/authentication#identified-clients) of the publisher of this message.',
            }),
          ),
          connectionId: Type.Optional(
            Type.String({ description: 'The connection ID of the publisher of this message.' }),
          ),
          data: Type.Optional(
            Type.String({
              description: 'The string encoded payload, with the encoding specified below.',
            }),
          ),
          encoding: Type.Optional(
            Type.String({
              description:
                'This will typically be empty as all messages received from Ably are automatically decoded client-side using this value. However, if the message encoding cannot be processed, this attribute will contain the remaining transformations not applied to the data payload.',
            }),
          ),
          extras: Type.Optional(ExtrasSchema),
          id: Type.Optional(
            Type.String({
              description:
                'A Unique ID that can be specified by the publisher for [idempotent publishing](https://www.ably.io/documentation/rest/messages#idempotent).',
              readOnly: true,
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The event name, if provided.' })),
          timestamp: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        },
        { description: 'Message object.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        clientId: Type.Optional(Type.String()),
        connectionId: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/presence/history',
    tbValidator('param', Type.Object({ channel_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
        start: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end: Type.Optional(Type.String({ default: 'now' })),
        direction: Type.Optional(
          Type.Union([Type.Literal('forwards'), Type.Literal('backwards')], {
            default: 'backwards',
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
