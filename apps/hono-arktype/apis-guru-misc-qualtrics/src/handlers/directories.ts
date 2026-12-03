import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  sValidator('param', type({ DirectoryId: 'string', MailingListId: 'string' })),
  sValidator('json', CreateContactInMailingListSchema),
  (c) => { throw new Error('Not implemented') },
)
