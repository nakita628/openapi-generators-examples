import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { FolderSchema } from '../components'

export const inboxHandler = new Hono().get(
  '/Inbox',
  describeRoute({
    security: [{ OAuth2: ['files', 'files.read'] }],
    tags: ['Files'],
    summary: 'Retrieves inbox folder',
    operationId: 'getInbox',
    description: 'Search for the user inbox',
    responses: {
      '200': {
        description: 'search results matching criteria',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FolderSchema)),
            example:
              '{ "Name": "Inbox", "FileCount": 14, "Email": "xero.inbox.jpf4.6oo29retajkhtfus@xerofiles.com", "IsInbox": true, "Id": "bf924975-7097-46f2-a143-1ecfbab3c8c3" }',
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
