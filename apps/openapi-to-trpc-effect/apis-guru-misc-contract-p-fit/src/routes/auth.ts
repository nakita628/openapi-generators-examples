import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
  TokenRoleModelSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(Schema.toStandardSchemaV1(AuthModelSchema))
    .output(Schema.toStandardSchemaV1(TokenReplyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKey: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(APIKeyModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(APIKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(APIKeyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyInboxInboxId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(APIKeyModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthApiKeyInboxInboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is the API Key active or not' }),
          ),
          expire_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Expiration date' }),
          ),
          roles: Schema.Array(TokenRoleModelSchema).annotate({
            description: 'Roles to grant to this token bearer',
          }),
          user: Schema.String.annotate({ description: 'User to give to the bearer' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIKeyModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthApiKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthApiKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIKeyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthEphemeral: t.procedure
    .output(Schema.toStandardSchemaV1(TokenReplyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthGetJWT: t.procedure
    .input(Schema.toStandardSchemaV1(TokenModelBaseSchema))
    .output(Schema.toStandardSchemaV1(TokenReplyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ResetPasswordModelPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .input(Schema.toStandardSchemaV1(TokenModelBaseSchema))
    .output(Schema.toStandardSchemaV1(TokenReplyModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
