import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
