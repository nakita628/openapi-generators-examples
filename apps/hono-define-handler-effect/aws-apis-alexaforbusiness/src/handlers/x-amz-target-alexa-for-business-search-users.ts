import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchUsersHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchUsersHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
  postXAmzTargetAlexaForBusinessSearchUsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
