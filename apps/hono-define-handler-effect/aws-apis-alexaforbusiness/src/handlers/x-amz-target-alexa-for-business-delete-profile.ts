import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteProfileHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
  postXAmzTargetAlexaForBusinessDeleteProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
