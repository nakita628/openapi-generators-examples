import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PasswordSchema,
  BadRequestErrorResponse,
  SuccessMessageResponse,
  UnauthorizedErrorResponse,
  UserResponse,
} from '../components'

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

export const profileHandler = new Hono()
  .get(
    '/profile/',
    describeRoute({ responses: { '200': UserResponse }, summary: 'User data', tags: ['Users'] }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile/change_password/',
    describeRoute({
      description:
        'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
      responses: {
        '200': SuccessMessageResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      summary: 'Change user password',
      tags: ['Users'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          confpassword: Type.Intersect([
            Type.Any({ description: 'New user password (confirmation)' }),
            PasswordSchema,
          ]),
          current_password: Type.Intersect([
            Type.Any({ description: 'Current user password' }),
            PasswordSchema,
          ]),
          password: Type.Intersect([
            Type.Any({ description: 'New user password' }),
            PasswordSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
