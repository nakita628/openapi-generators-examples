import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchSkillGroupsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchSkillGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
  postXAmzTargetAlexaForBusinessSearchSkillGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
