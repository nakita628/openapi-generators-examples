import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateContactHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
  postXAmzTargetAlexaForBusinessUpdateContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
