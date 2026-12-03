import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdSchema,
  EventResponse,
  EventListResponse,
  ForbiddenErrorResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/',
    describeRoute({
      responses: {
        '200': EventListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List account events',
      tags: ['Events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:id/',
    describeRoute({
      responses: {
        '200': EventResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve account event',
      tags: ['Events'],
    }),
    validator('param', v.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
