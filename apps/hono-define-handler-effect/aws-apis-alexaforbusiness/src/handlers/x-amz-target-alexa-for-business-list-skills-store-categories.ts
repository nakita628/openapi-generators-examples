import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
  postXAmzTargetAlexaForBusinessListSkillsStoreCategoriesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
