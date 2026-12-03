import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
  InboxModelPatchSchema,
  InboxModelPostSchema,
} from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    describeRoute({
      description: 'Simply return the list of inboxes',
      operationId: 'get_inboxes_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(InboxModelGetSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Get list of inboxes',
      tags: ['inboxes'],
    }),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes',
    describeRoute({
      description:
        'Create a new inbox in the given **project**\n\n**Permission required:** create_inbox',
      operationId: 'post_inboxes_resource',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InboxModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Project Not Found' },
      },
      summary: 'Create an inbox',
      tags: ['inboxes'],
    }),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    validator('json', InboxModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    describeRoute({
      description: 'Get the given inbox attributes\n\n**Permission required:** view_list',
      operationId: 'get_inbox_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboxModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Inbox attributes',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id',
    describeRoute({
      description:
        'Delete the given inbox.\n\n**WARNING** This will completely remove the inbox, this is not recoverable',
      operationId: 'delete_inbox_resource',
      responses: { '204': { description: 'Success' }, '404': { description: 'Not Found' } },
      summary: 'Delete an inbox',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id',
    describeRoute({
      description:
        'Update the given inbox with the provided arguments\n\n**Permission required:** view_list',
      operationId: 'patch_inbox_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboxModelGetSchema) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update inbox',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    validator('json', InboxModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    describeRoute({
      operationId: 'get_inbox_document_versions_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    describeRoute({
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_document_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DocumentModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    describeRoute({
      description:
        'in the given inbox.\n\nhow parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\nwhat parameter: if what == "DONE", we will only delete files which have status_data.feedback == True\nif what == "ALL" we will delete all files\n\nStart_date and end_date: when specified we will only delete files which are received after (respectively before) the timestamp\n\n**WARNING** This will completely remove the documents, this is **not recoverable**',
      operationId: 'delete_inbox_document_resource',
      responses: { '204': { description: 'No Content' }, '404': { description: 'Not Found' } },
      summary: 'Delete documents',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator(
      'query',
      v.object({
        how: v.optional(v.picklist(['FULL', 'SOURCE_FILES']), 'FULL'),
        what: v.optional(v.picklist(['ALL', 'DONE']), 'ALL'),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    describeRoute({
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_paginated_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(DocumentModelPaginatedSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get paginated list of documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        start_receive_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_receive_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        order_by: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    describeRoute({
      description:
        'This endpoint schedule reprocessing for documents in the given inbox; this will call the async processing,\njust like async document upload\n\n\n**Permission required:** upload',
      operationId: 'post_inbox_reprocess_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Schedule inbox reprocessing',
      tags: ['inboxes'],
    }),
    validator('param', v.object({ inbox_id: v.string() })),
    validator(
      'query',
      v.object({
        name: v.optional(v.string(), 'predicted'),
        reviewer: v.optional(v.picklist(['Human', 'Machine']), 'Machine'),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          hints: v.pipe(
            v.string(),
            v.description(
              'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
