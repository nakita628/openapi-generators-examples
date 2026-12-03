import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the access request.',
        }),
        permission: Schema.Literals(['read', 'read_write', 'admin'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('read')))
          .annotate({ description: 'The permission to grant the requesting user.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
