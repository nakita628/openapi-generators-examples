import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteUserHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
  postXAmzTargetAlexaForBusinessDeleteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
