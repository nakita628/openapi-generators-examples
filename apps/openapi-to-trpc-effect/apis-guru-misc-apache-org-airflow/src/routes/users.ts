import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  RoleSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserCollectionItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          update_mask: Schema.optionalKey(Schema.Array(Schema.String)),
          body: UserSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
