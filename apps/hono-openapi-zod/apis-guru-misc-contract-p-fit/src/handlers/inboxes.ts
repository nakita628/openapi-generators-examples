import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(InboxModelGetSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Get list of inboxes',
      tags: ['inboxes'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    describeRoute({
      description: '**Permission required:** view_list',
      operationId: 'get_inbox_document_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DocumentModelGetSchema)) } },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        how: z.enum(['FULL', 'SOURCE_FILES']).default('FULL').exactOptional(),
        what: z.enum(['ALL', 'DONE']).default('ALL').exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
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
            'application/json': { schema: resolver(z.array(DocumentModelPaginatedSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get paginated list of documents in the inbox',
      tags: ['inboxes'],
    }),
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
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
    validator('param', z.object({ inbox_id: z.string() })),
    validator(
      'query',
      z.object({
        name: z.string().default('predicted').exactOptional(),
        reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        hints: z
          .string()
          .meta({
            description:
              'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
