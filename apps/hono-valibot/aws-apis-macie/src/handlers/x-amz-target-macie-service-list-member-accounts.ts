import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListMemberAccountsRequestSchema } from '../components'

export const xAmzTargetMacieServiceListMemberAccountsHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.ListMemberAccounts',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MacieService.ListMemberAccounts'),
    }),
  ),
  sValidator('json', ListMemberAccountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
