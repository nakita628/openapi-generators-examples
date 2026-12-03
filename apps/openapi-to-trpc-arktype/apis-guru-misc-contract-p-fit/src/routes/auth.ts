import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
    .input(AuthModelSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKey: t.procedure.output(type(APIKeyModelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthApiKey: t.procedure
    .input(APIKeyRequestSchema)
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyInboxInboxId: t.procedure
    .input(type({ inbox_id: 'string' }))
    .output(type(APIKeyModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthApiKeyInboxInboxId: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'active?': type('boolean').describe('Is the API Key active or not'),
        'expire_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date'),
        roles: type(TokenRoleModelSchema).array().describe('Roles to grant to this token bearer'),
        user: type('string').describe('User to give to the bearer'),
      }),
    )
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyKey: t.procedure
    .input(type({ key: 'string' }))
    .output(APIKeyModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthApiKeyKey: t.procedure.input(type({ key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthApiKeyKey: t.procedure
    .input(type({ key: 'string' }))
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthEphemeral: t.procedure.output(TokenReplyModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthGetJWT: t.procedure
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure.input(ResetPasswordModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthToken: t.procedure
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
