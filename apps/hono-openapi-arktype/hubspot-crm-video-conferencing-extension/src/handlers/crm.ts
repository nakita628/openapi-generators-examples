import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExternalSettingsSchema, ErrorResponse } from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Get settings',
      description: 'Fetch video conference extension settings for your app',
      operationId: 'get-/crm/extensions/videoconferencing/2026-09/settings/{appId}_getById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(ExternalSettingsSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create or update settings',
      description: 'Create or update video conference extension settings for your app',
      operationId: 'put-/crm/extensions/videoconferencing/2026-09/settings/{appId}_replace',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(ExternalSettingsSchema), example: null },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', ExternalSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete settings',
      description: 'Delete video conference extension settings for your app',
      operationId: 'delete-/crm/extensions/videoconferencing/2026-09/settings/{appId}_archive',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
