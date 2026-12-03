import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  tbValidator('param', Type.Object({ DirectoryId: Type.String(), MailingListId: Type.String() })),
  tbValidator('json', CreateContactInMailingListSchema),
  (c) => { throw new Error('Not implemented') },
)
