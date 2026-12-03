import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisassociateSkillGroupFromRoomRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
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
      'x-amz-target': v.literal('AlexaForBusiness.DisassociateSkillGroupFromRoom'),
    }),
  ),
  sValidator('json', DisassociateSkillGroupFromRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
