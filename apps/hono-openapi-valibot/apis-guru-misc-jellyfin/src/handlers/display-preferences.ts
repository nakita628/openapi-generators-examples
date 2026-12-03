import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      }),
    ),
    validator(
      'query',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User id.'),
        ),
        client: v.pipe(v.string(), v.description('Client.')),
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
      v.object({
        displayPreferencesId: v.pipe(v.string(), v.description('Display preferences id.')),
      }),
    ),
    validator(
      'query',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User Id.'),
        ),
        client: v.pipe(v.string(), v.description('Client.')),
      }),
    ),
    validator('json', DisplayPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
