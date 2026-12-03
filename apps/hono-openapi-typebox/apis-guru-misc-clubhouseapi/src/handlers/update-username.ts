import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { success: { value: { error_message: null, success: true } } },
          },
        },
        description: 'username successfully set',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              emptyString: {
                value: {
                  error_message: 'This username is not allowed. Please try another one.',
                  success: false,
                },
              },
              taken: {
                value: {
                  error_message: 'This username has already been taken by a different user.',
                  success: false,
                },
              },
            },
          },
        },
        description: 'invalid/taken username (eg empty string)',
      },
    },
    summary: 'edits username.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
