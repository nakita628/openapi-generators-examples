import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      operationId: 'GetDisplayPreferences',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DisplayPreferencesDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(DisplayPreferencesDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(DisplayPreferencesDtoSchema),
            },
          },
          description: 'Display preferences retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get Display Preferences.',
      tags: ['DisplayPreferences'],
    }),
    validator(
      'param',
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        userId: z.uuid().meta({ description: 'User id.' }),
        client: z.string().meta({ description: 'Client.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      operationId: 'UpdateDisplayPreferences',
      responses: {
        '204': { description: 'Display preferences updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update Display Preferences.',
      tags: ['DisplayPreferences'],
    }),
    validator(
      'param',
      z.object({
        displayPreferencesId: z.string().meta({ description: 'Display preferences id.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        userId: z.uuid().meta({ description: 'User Id.' }),
        client: z.string().meta({ description: 'Client.' }),
      }),
    ),
    validator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
