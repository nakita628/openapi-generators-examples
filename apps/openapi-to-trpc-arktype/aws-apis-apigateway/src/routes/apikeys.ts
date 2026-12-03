import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeySchema,
  ApiKeysSchema,
  PatchOperationSchema,
  StageKeySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      type({
        'position?': 'string',
        'limit?': 'number.integer',
        'name?': 'string',
        'customerId?': 'string',
        'includeValues?': 'boolean',
      }),
    )
    .output(ApiKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(
      type({
        'name?': type('string').describe('The name of the ApiKey.'),
        'description?': type('string').describe('The description of the ApiKey.'),
        'enabled?': type('boolean').describe(
          'Specifies whether the ApiKey can be used by callers.',
        ),
        'generateDistinctId?': type('boolean').describe(
          'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
        ),
        'value?': type('string').describe('Specifies a value of the API key.'),
        'stageKeys?': type(StageKeySchema)
          .array()
          .describe('DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.'),
        'customerId?': type('string').describe(
          'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysApiKey: t.procedure
    .input(type({ api_Key: 'string', 'includeValue?': 'boolean' }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysApiKey: t.procedure.input(type({ api_Key: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApikeysApiKey: t.procedure
    .input(
      type({
        api_Key: 'string',
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
