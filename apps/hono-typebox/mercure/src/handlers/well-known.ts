import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    tbValidator(
      'query',
      Type.Object({
        match: Type.Optional(Type.Array(Type.String())),
        match_urlpattern: Type.Optional(Type.Array(Type.String())),
        last_event_id: Type.Optional(Type.String()),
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
        topic: Type.String({
          description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
        }),
        data: Type.String({ description: 'The content of the new version of this topic.' }),
        private: Type.Optional(
          Codec(
            Type.String({
              description:
                'To mark an update as private. If not provided, this update will be public.',
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(
          Type.String({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          }),
        ),
        type: Type.Optional(
          Type.String({ description: "The SSE's `event` property (a specific event type)." }),
        ),
        retry: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                description: "The SSE's `retry` property (the reconnection time).",
                pattern: '^-?(?:0|[1-9]\\d*)$',
              }),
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
  .get('/.well-known/oauth-protected-resource/.well-known/mercure', (c) => { throw new Error('Not implemented') })
  .get('/.well-known/mercure/subscriptions', (c) => { throw new Error('Not implemented') })
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    tbValidator('param', Type.Object({ match_type: Type.String(), match: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    tbValidator(
      'param',
      Type.Object({ match_type: Type.String(), match: Type.String(), subscriber: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
