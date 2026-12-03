import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SMTPTestSchema, SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    describeRoute({
      tags: ['Settings'],
      description: 'returns settings from DB',
      operationId: 'getSettings',
      responses: {
        '200': {
          description: 'settings object',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: SettingsSchema }))) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings',
    describeRoute({
      tags: ['Settings'],
      description: 'returns updated settings from the DB.',
      operationId: 'updateSettings',
      responses: {
        '200': {
          description: 'updated settings object',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/smtp/test',
    describeRoute({
      tags: ['Settings'],
      description: 'test smtp settings',
      operationId: 'testSMTPSettings',
      responses: {
        '200': {
          description: 'updated SMTP test settings',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator('json', SMTPTestSchema),
    (c) => { throw new Error('Not implemented') },
  )
