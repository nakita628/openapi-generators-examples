import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateSkillFromSkillGroupRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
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
      'x-amz-target': "'AlexaForBusiness.DisassociateSkillFromSkillGroup'",
    }),
  ),
  sValidator('json', DisassociateSkillFromSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
