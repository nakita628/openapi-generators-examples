import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      operationId: 'GetDisplayPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
