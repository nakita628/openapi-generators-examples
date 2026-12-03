import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SMTPTestSchema, SettingsSchema } from '../components'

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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(SettingsSchema) })),
              ),
            },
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SettingsSchema)),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SMTPTestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
