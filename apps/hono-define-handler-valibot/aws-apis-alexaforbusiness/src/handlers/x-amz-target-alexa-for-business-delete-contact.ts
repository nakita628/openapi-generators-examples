import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteContactHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
  postXAmzTargetAlexaForBusinessDeleteContactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
