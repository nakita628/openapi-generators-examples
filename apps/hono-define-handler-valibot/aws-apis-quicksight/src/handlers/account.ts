import { Hono } from 'hono'
import {
  getAccountAwsAccountIdHandler,
  postAccountAwsAccountIdHandler,
  deleteAccountAwsAccountIdHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account/:AwsAccountId',
    getAccountAwsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/:AwsAccountId',
    postAccountAwsAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/:AwsAccountId',
    deleteAccountAwsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
