import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  sValidator('param', v.object({ DirectoryId: v.string(), MailingListId: v.string() })),
  sValidator('json', CreateContactInMailingListSchema),
  (c) => { throw new Error('Not implemented') },
)
