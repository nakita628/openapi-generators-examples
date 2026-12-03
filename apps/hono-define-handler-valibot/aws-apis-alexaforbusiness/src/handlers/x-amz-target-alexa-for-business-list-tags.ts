import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessListTagsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessListTagsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListTags',
  postXAmzTargetAlexaForBusinessListTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
