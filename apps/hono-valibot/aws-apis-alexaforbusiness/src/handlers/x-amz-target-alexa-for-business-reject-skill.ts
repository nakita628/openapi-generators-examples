import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RejectSkillRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessRejectSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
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
      'x-amz-target': v.literal('AlexaForBusiness.RejectSkill'),
    }),
  ),
  sValidator('json', RejectSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
