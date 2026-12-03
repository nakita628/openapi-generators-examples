import { Hono } from 'hono'
import {
  getActionListServiceSpecificCredentialsHandler,
  postActionListServiceSpecificCredentialsHandler,
} from '../routes'

export const actionListServiceSpecificCredentialsHandler = new Hono()
  .get(
    '/#Action=ListServiceSpecificCredentials',
    getActionListServiceSpecificCredentialsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListServiceSpecificCredentials',
    postActionListServiceSpecificCredentialsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
