import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    tbValidator(
      'query',
      Type.Object({
        file_id: Type.Optional(Type.String()),
        file_version_id: Type.Optional(Type.String()),
        policy_id: Type.Optional(Type.String()),
        disposition_action: Type.Optional(
          Type.Union([Type.Literal('permanently_delete'), Type.Literal('remove_retention')]),
        ),
        disposition_before: Type.Optional(Type.String()),
        disposition_after: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        marker: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    tbValidator('param', Type.Object({ file_version_retention_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
