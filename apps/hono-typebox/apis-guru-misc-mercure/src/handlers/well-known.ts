import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    tbValidator(
      'query',
      Type.Object({
        topic: Type.Array(Type.String()),
        'Last-Event-ID': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'last-event-id': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    tbValidator(
      'form',
      Type.Object({
        data: Type.String({ description: 'The content of the new version of this topic.' }),
        id: Type.Optional(
          Type.String({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          }),
        ),
        private: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        retry: Type.Optional(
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
        topic: Type.Array(Type.String(), {
          description:
            'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
        }),
        type: Type.Optional(
          Type.String({ description: "The SSE's `event` property (a specific event type)." }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    tbValidator('param', Type.Object({ topic: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    tbValidator('param', Type.Object({ topic: Type.String(), subscriber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
