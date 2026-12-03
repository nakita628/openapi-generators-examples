import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  describeRoute({
    description: 'Creates a contact in a given mailing list',
    operationId: 'CreateContactInMailinglist',
    responses: { '200': { description: 'OK - Contact created', headers: {} } },
    summary: 'Create contact in mailing list',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ DirectoryId: Schema.String, MailingListId: Schema.String }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateContactInMailingListSchema)),
  (c) => { throw new Error('Not implemented') },
)
