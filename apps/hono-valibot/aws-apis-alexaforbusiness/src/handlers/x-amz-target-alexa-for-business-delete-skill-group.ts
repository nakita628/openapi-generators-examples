import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeleteSkillGroupRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessDeleteSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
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
      'x-amz-target': v.literal('AlexaForBusiness.DeleteSkillGroup'),
    }),
  ),
  sValidator('json', DeleteSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
