import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConfigSchema, PermissionDeniedResponse, UnauthenticatedResponse } from '../components'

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

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    operationId: 'get_config',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              sections: [
                {
                  name: 'core',
                  options: [{ key: 'dags_folder', value: '/home/user/my-dags-folder' }],
                },
                {
                  name: 'smtp',
                  options: [
                    { key: 'smtp_host', value: 'localhost' },
                    { key: 'smtp_mail_from', value: 'airflow@example.com' },
                  ],
                },
              ],
            },
            schema: resolver(toStandardSchemaV1(ConfigSchema)),
          },
          'text/plain': {
            example:
              '[core]\ndags_folder = /home/user/my-dags-folder\n[smtp]\nsmtp_host = localhost\nsmtp_mail_from =  airflow@example.com\n',
            schema: resolver(toStandardSchemaV1(Type.String())),
          },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
    },
    summary: 'Get current configuration',
    tags: ['Config'],
  }),
  (c) => { throw new Error('Not implemented') },
)
