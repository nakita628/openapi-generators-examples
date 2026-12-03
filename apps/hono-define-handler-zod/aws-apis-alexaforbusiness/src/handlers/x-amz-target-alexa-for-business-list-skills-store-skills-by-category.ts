import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
  postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
