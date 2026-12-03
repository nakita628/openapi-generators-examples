import { Hono } from 'hono'
import { putSkillInvocationsSkillIdHandler } from '../routes'

export const skillInvocationsHandler = new Hono().put(
  '/skill_invocations/:skill_id',
  putSkillInvocationsSkillIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
