import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ownerId: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    tbValidator(
      'json',
      Type.Object({
        ownerId: Type.String({
          description:
            'The ID of the owner (team or personal user) whose resources should be returned',
        }),
        url: Type.String(),
        name: Type.String(),
        enabled: Type.Boolean(),
        eventFilter: Type.Array(
          Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
          {
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String({
          pattern: '^whk-[0-9a-z]{20}$',
          examples: ['whk-d04m9b1r0fns73ckp94f'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String({
          pattern: '^whk-[0-9a-z]{20}$',
          examples: ['whk-d04m9b1r0fns73ckp94f'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhookId',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Type.String({
          pattern: '^whk-[0-9a-z]{20}$',
          examples: ['whk-d04m9b1r0fns73ckp94f'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
        enabled: Type.Optional(Type.Boolean()),
        eventFilter: Type.Optional(
          Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/events',
    tbValidator(
      'query',
      Type.Object({
        sentBefore: Type.Optional(Type.String({ format: 'date-time' })),
        sentAfter: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
