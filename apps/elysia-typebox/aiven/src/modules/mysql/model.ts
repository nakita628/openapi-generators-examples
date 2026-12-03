import { t, type UnwrapSchema } from 'elysia'

export const MysqlModel = {
  MySQLServiceMetadataValidateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('metadata_validation_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'metadata_validation_failed: Metadata validation failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  MySQLServiceQueryValidateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('query_validation_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'query_validation_failed: Query validation failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type MysqlModel = { [k in keyof typeof MysqlModel]: UnwrapSchema<(typeof MysqlModel)[k]> }
