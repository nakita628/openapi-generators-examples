import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure
    .input(type({ 'account_id?': 'string' }))
    .output(AccountApiKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKey: t.procedure
    .input(
      type({
        'account_id?': 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe(
            'Name for the API key. Must be unique on the account and at most 25 characters.',
          ),
      }),
    )
    .output(AccountApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeyApiKeyId: t.procedure
    .input(
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
        'account_id?': 'string',
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeyApiKeyId: t.procedure
    .input(
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
        'account_id?': 'string',
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
          ),
        )
          .or('null')
          .describe(
            'New name for the API key. Must be unique on the account and at most 25 characters.',
          ),
        'is_primary?': type('boolean | null').describe(
          "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
        ),
      }),
    )
    .output(AccountApiKeyGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeyApiKeyId: t.procedure
    .input(
      type({
        api_key_id: type('string')
          .and(/^[0-9a-fA-F]{40}$/)
          .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
        'account_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
