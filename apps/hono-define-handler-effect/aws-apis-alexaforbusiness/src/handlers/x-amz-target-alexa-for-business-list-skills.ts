import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListSkillsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListSkillsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkills',
  postXAmzTargetAlexaForBusinessListSkillsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
