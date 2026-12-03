import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SecretInfoSchema, SecretMgmtLinksSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsApiKeySecrets: t.procedure
    .input(type({ api_key: 'string' }))
    .output(
      type({
        '_embedded?': type({
          'secrets?': type(SecretInfoSchema).array().describe('Array of API secrets'),
        }).describe('The single `secrets` key returns an array of API secrets'),
        '_links?': SecretMgmtLinksSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsApiKeySecrets: t.procedure
    .input(
      type({
        api_key: 'string',
        secret: type('string').describe(
          'The new secret must follow these rules:\n\n* minimum 8 characters\n* maximum 25 characters\n* minimum 1 lower case character\n* minimum 1 upper case character\n* minimum 1 digit\n',
        ),
      }),
    )
    .output(SecretInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsApiKeySecretsSecretId: t.procedure
    .input(type({ api_key: 'string', secret_id: 'string' }))
    .output(SecretInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsApiKeySecretsSecretId: t.procedure
    .input(type({ api_key: 'string', secret_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
