import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: SettingsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: SettingsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
