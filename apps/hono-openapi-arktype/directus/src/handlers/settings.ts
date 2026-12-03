import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SettingsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      summary: 'Retrieve Settings',
      description: 'List the settings.',
      operationId: 'getSettings',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': SettingsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings',
    describeRoute({
      summary: 'Update Settings',
      description: 'Update the settings',
      operationId: 'updateSetting',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': SettingsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
