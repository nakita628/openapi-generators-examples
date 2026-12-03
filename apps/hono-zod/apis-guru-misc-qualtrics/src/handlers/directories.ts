import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  sValidator('param', z.object({ DirectoryId: z.string(), MailingListId: z.string() })),
  sValidator('json', CreateContactInMailingListSchema),
  (c) => { throw new Error('Not implemented') },
)
