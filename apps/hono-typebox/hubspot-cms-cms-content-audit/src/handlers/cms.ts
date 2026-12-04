import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CmsAuditLoggingExportSettingsSchema } from '../components'

export const cmsHandler = new Hono()
  .get(
    '/cms/audit-logs/2026-09',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        before: Type.Optional(Type.String({ examples: [null] })),
        eventType: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        objectId: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        objectType: Type.Optional(
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        ),
        sort: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
        userId: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cms/audit-logs/2026-09/export',
    tbValidator('json', CmsAuditLoggingExportSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
