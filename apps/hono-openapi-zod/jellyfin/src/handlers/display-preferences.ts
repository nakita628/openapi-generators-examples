import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema } from '../components'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      tags: ['DisplayPreference'],
      summary: 'Get Display Preferences.',
      operationId: 'GetDisplayPreferences',
      responses: {
        '200': {
          description: 'Display preferences retrieved.',
          content: {
            'application/json': { schema: resolver(DisplayPreferencesDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(DisplayPreferencesDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(DisplayPreferencesDtoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ displayPreferencesId: z.string() })),
    validator('query', z.object({ userId: z.uuid().exactOptional(), client: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      tags: ['DisplayPreference'],
      summary: 'Update Display Preferences.',
      operationId: 'UpdateDisplayPreferences',
      responses: {
        '204': { description: 'Display preferences updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ displayPreferencesId: z.string() })),
    validator('query', z.object({ userId: z.uuid().exactOptional(), client: z.string() })),
    validator(
      'json',
      DisplayPreferencesDtoSchema.meta({
        description:
          'Defines the display preferences for any item that supports them (usually Folders).',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
