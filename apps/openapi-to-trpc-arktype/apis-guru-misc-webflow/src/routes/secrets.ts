import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema, PostSecretsSchema, SecretSchema, SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(type({ 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(SecretsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(PostSecretsSchema)
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSecrets: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretId: t.procedure
    .input(type({ secretId: 'string' }))
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSecretsSecretId: t.procedure
    .input(type({ secretId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecretsSecretId: t.procedure
    .input(
      type({
        secretId: 'string',
        'data?': type({}),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
