import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ DirectoryId: Schema.String, MailingListId: Schema.String }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CreateContactInMailingListSchema)),
  (c) => { throw new Error('Not implemented') },
)
