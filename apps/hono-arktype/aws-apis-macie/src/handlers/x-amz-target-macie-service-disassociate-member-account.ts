import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateMemberAccountRequestSchema } from '../components'

export const xAmzTargetMacieServiceDisassociateMemberAccountHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MacieService.DisassociateMemberAccount'",
    }),
  ),
  sValidator('json', DisassociateMemberAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
