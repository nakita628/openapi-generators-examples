import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSearchContactsHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSearchContactsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
  postXAmzTargetAlexaForBusinessSearchContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
