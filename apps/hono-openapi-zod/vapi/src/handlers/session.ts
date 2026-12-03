import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SessionSchema,
  CreateSessionDTOSchema,
  UpdateSessionDTOSchema,
  SessionPaginatedResponseSchema,
} from '../components'

export const sessionHandler = new Hono()
  .get(
    '/session',
    describeRoute({
      operationId: 'SessionController_findAllPaginated',
      summary: 'List Sessions',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionPaginatedResponseSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().max(40).exactOptional(),
        assistantId: z.string().exactOptional(),
        assistantIdAny: z
          .string()
          .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
          .exactOptional(),
        squadId: z.string().exactOptional(),
        workflowId: z.string().exactOptional(),
        numberE164CheckEnabled: z.stringbool().default(true).exactOptional(),
        extension: z
          .string()
          .max(10)
          .meta({ examples: [null] })
          .exactOptional(),
        assistantOverrides: z.any().exactOptional(),
        squadOverrides: z.any().exactOptional(),
        number: z.string().min(3).max(40).exactOptional(),
        sipUri: z.string().exactOptional(),
        email: z.string().max(40).exactOptional(),
        externalId: z.string().max(40).exactOptional(),
        customerNumberAny: z
          .string()
          .meta({ examples: ['+1234567890,+0987654321'] })
          .exactOptional(),
        idAny: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        phoneNumberIdAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    describeRoute({
      operationId: 'SessionController_create',
      summary: 'Create Session',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateSessionDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_findOne',
      summary: 'Get Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_remove',
      summary: 'Delete Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_update',
      summary: 'Update Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', UpdateSessionDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
