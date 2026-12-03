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

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    describeRoute({
      description: '',
      operationId: 'Forgot Password',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'An email notification has been sent.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Forgot Password',
      tags: ['Forgot Account'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { username: Type.String({ description: 'Your username.' }) },
          { examples: [{ username: '0F6pKiiuca' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    describeRoute({
      description: '',
      operationId: 'Verify Forgot Password',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your password has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Verify Forgot Password',
      tags: ['Forgot Account'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            activation_token: Type.String({ description: 'Your email activation token.' }),
            password: Type.String({ description: 'Your new password.' }),
            subaccount_id: Type.Number({ description: 'Your subaccount id.' }),
          },
          {
            examples: [
              {
                activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
                password: '0F6pKiiuca',
                subaccount_id: 54,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
