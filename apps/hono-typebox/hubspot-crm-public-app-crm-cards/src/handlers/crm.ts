import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CardCreateRequestSchema,
  CardMigrateViewsRequestSchema,
  CardPatchRequestSchema,
} from '../components'

export const crmHandler = new Hono()
  .get('/crm/extensions/cards-dev/2026-09/sample-response', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CardCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId/views/migrate',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CardMigrateViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cardId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', CardPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
