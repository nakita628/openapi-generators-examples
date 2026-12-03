import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyNameIdSchema, ApiKeyNameIdScopesSchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type({ 'result?': type(ApiKeyNameIdSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(
      type({
        name: type('string').describe('The name you will use to describe this API Key.'),
        'scopes?': type('string[]').describe(
          'The individual permissions that you are giving to this API Key.',
        ),
      }),
    )
    .output(
      type({
        'api_key?': 'string',
        'api_key_id?': 'string',
        'name?': 'string',
        'scopes?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysApiKeyId: t.procedure
    .input(type({ api_key_id: 'string' }))
    .output(type({ 'result?': type(ApiKeyNameIdScopesSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeysApiKeyId: t.procedure
    .input(type({ api_key_id: 'string', name: 'string', 'scopes?': 'string[]' }))
    .output(ApiKeyNameIdScopesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyId: t.procedure.input(type({ api_key_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyId: t.procedure
    .input(
      type({ api_key_id: 'string', name: type('string').describe('The new name of the API Key.') }),
    )
    .output(ApiKeyNameIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
