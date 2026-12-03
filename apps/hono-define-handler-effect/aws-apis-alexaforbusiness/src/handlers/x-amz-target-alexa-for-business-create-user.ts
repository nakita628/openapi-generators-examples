import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateUserHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateUser',
  postXAmzTargetAlexaForBusinessCreateUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
