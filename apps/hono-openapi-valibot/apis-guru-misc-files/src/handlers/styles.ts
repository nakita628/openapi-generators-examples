import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StyleEntitySchema } from '../components'

export const stylesHandler = new Hono()
  .get(
    '/styles/:path',
    describeRoute({
      description: 'Show Style',
      operationId: 'GetStylesPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StyleEntitySchema) } },
          description: 'The Styles object.',
          'x-ms-summary': 'The Styles object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Style',
      tags: ['styles'],
    }),
    validator('param', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/styles/:path',
    describeRoute({
      description: 'Delete Style',
      operationId: 'DeleteStylesPath',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Style',
      tags: ['styles'],
    }),
    validator('param', v.object({ path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/styles/:path',
    describeRoute({
      description: 'Update Style',
      operationId: 'PatchStylesPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StyleEntitySchema) } },
          description: 'The Styles object.',
          'x-ms-summary': 'The Styles object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Style',
      tags: ['styles'],
    }),
    validator('param', v.object({ path: v.string() })),
    validator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('Logo for custom branding.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
