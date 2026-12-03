import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SessionSchema,
  ViewSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    describeRoute({
      description: 'Get session metadata',
      operationId: 'session_id_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SessionSchema) } },
          description: 'A session object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Get',
      tags: ['Sessions'],
    }),
    validator('param', z.object({ session_id: z.uuid() })),
    validator('query', z.object({ include_relationships: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:session_id',
    describeRoute({
      description: 'Remove a session and dependant data.',
      operationId: 'session_id_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Delete by Id',
      tags: ['Sessions'],
    }),
    validator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Get data for all views in a session',
      operationId: 'sessions_id_views_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ViewSchema)) } },
          description: 'A List of session views',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: List Session Views',
      tags: ['Views'],
    }),
    validator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Create a page view object for a viewing session',
      operationId: 'sessions_id_views_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViewSchema) } },
          description: 'A new view object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: Create A Session View',
      tags: ['Views'],
    }),
    validator('param', z.object({ session_id: z.uuid() })),
    validator(
      'json',
      z
        .object({
          activeMSecs: z.int().exactOptional(),
          additional: z.string().exactOptional(),
          endTime: z.iso.datetime({ offset: true }),
          pageNumber: z.int(),
          startTime: z.iso.datetime({ offset: true }),
        })
        .meta({
          description: 'A page view required a page number from the story outline to be created',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
