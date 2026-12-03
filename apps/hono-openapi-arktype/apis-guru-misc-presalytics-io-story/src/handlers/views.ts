import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ViewSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
} from '../components'

export const viewsHandler = new Hono()
  .get(
    '/views/:view_id',
    describeRoute({
      description: 'Get view meta data',
      operationId: 'views_id_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViewSchema) } },
          description: 'A List of session views',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: Get View',
      tags: ['Views'],
    }),
    validator('param', type({ view_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:view_id',
    describeRoute({
      description: 'Remove a view and dependant data.',
      operationId: 'views_id_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: Delete by Id',
      tags: ['Views'],
    }),
    validator('param', type({ view_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
