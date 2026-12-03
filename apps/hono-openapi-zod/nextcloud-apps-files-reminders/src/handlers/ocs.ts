import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-get',
      summary: 'Get a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ dueDate: z.string().nullable() }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-set',
      summary: 'Set a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder updated',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '201': {
          description: 'Reminder created successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Creating reminder is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        dueDate: z.string().meta({ description: 'ISO 8601 formatted date time string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    describeRoute({
      operationId: 'api-remove',
      summary: 'Remove a reminder',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reminder deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'Reminder not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
