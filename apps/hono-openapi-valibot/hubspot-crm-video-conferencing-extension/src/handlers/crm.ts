import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
