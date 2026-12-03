import { Hono } from 'hono'
import {
  getActionPutScheduledUpdateGroupActionHandler,
  postActionPutScheduledUpdateGroupActionHandler,
} from '../routes'

export const actionPutScheduledUpdateGroupActionHandler = new Hono()
  .get(
    '/#Action=PutScheduledUpdateGroupAction',
    getActionPutScheduledUpdateGroupActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PutScheduledUpdateGroupAction',
    postActionPutScheduledUpdateGroupActionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
