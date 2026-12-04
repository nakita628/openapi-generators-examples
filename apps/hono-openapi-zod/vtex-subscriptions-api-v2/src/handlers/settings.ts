import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      deprecated: false,
      description: 'Lists the current Subscriptions settings in your store.',
      operationId: 'GetSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get Subscriptions Settings',
      tags: ['Settings'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings',
    describeRoute({
      deprecated: false,
      description: 'Edits Subscriptions settings in your store.',
      operationId: 'EditSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Edit Subscriptions settings',
      tags: ['Settings'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
