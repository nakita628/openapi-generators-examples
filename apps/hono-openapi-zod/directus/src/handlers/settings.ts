import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': {
              schema: resolver(z.object({ data: SettingsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
          content: {
            'application/json': {
              schema: resolver(z.object({ data: SettingsSchema.exactOptional() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Settings'],
    }),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
