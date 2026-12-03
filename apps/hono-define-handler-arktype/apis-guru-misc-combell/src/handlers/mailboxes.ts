import { Hono } from 'hono'
import {
  getMailboxesHandler,
  postMailboxesHandler,
  getMailboxesMailboxNameHandler,
  deleteMailboxesMailboxNameHandler,
  putMailboxesMailboxNameAutoforwardHandler,
  putMailboxesMailboxNameAutoreplyHandler,
  putMailboxesMailboxNamePasswordHandler,
} from '../routes'

export const mailboxesHandler = new Hono()
  .get(
    '/mailboxes',
    getMailboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mailboxes',
    postMailboxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mailboxes/:mailboxName',
    getMailboxesMailboxNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mailboxes/:mailboxName',
    deleteMailboxesMailboxNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    putMailboxesMailboxNameAutoforwardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    putMailboxesMailboxNameAutoreplyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailboxes/:mailboxName/password',
    putMailboxesMailboxNamePasswordHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
