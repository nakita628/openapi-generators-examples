import { Hono } from 'hono'
import {
  getActionComposeEnvironmentsHandler,
  postActionComposeEnvironmentsHandler,
} from '../routes'

export const actionComposeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=ComposeEnvironments',
    getActionComposeEnvironmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ComposeEnvironments',
    postActionComposeEnvironmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
