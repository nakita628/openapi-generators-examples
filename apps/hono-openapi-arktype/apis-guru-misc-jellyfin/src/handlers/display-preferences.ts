import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ displayPreferencesId: type('string').describe('Display preferences id.') }),
    ),
    validator(
      'query',
      type({
        userId: type('string.uuid').describe('User id.'),
        client: type('string').describe('Client.'),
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
      type({ displayPreferencesId: type('string').describe('Display preferences id.') }),
    ),
    validator(
      'query',
      type({
        userId: type('string.uuid').describe('User Id.'),
        client: type('string').describe('Client.'),
      }),
    ),
    validator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
