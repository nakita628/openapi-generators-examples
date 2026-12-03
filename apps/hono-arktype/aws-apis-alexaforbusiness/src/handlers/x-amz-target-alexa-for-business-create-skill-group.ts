import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSkillGroupRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessCreateSkillGroupHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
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
      'x-amz-target': "'AlexaForBusiness.CreateSkillGroup'",
    }),
  ),
  sValidator('json', CreateSkillGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
