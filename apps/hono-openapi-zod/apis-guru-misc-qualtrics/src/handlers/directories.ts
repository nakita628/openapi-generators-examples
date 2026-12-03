import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateContactInMailingListSchema } from '../components'

export const directoriesHandler = new Hono().post(
  '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
  describeRoute({
    description: 'Creates a contact in a given mailing list',
    operationId: 'CreateContactInMailinglist',
    responses: { '200': { description: 'OK - Contact created', headers: {} } },
    summary: 'Create contact in mailing list',
  }),
  validator('param', z.object({ DirectoryId: z.string(), MailingListId: z.string() })),
  validator('json', CreateContactInMailingListSchema),
  (c) => { throw new Error('Not implemented') },
)
