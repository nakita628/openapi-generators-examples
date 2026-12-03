import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RejectSkillRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessRejectSkillHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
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
      'x-amz-target': "'AlexaForBusiness.RejectSkill'",
    }),
  ),
  sValidator('json', RejectSkillRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
