import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DisplayPreferencesDtoSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    describeRoute({
      operationId: 'GetDisplayPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisplayPreferencesDtoSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(DisplayPreferencesDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(DisplayPreferencesDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          displayPreferencesId: Type.String({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ format: 'uuid', description: 'User id.' }),
          client: Type.String({ description: 'Client.' }),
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
      toStandardSchemaV1(
        Type.Object({
          displayPreferencesId: Type.String({ description: 'Display preferences id.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String({ format: 'uuid', description: 'User Id.' }),
          client: Type.String({ description: 'Client.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DisplayPreferencesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
