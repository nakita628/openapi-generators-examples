import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CredentialsSchema, UserSchema, UserTokenSchema } from '../components'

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

export const authHandler = new Hono()
  .post(
    '/auth/login',
    describeRoute({
      deprecated: false,
      description:
        'Authenticate using username and password, returns token, which must be added to X-Auth-Token in header of all future requests',
      operationId: 'logIn',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserTokenSchema)) } },
          description: 'Description was not specified',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Log In',
      tags: ['auth-controller'],
    }),
    validator('json', toStandardSchemaV1(CredentialsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/logout/:token',
    describeRoute({
      deprecated: false,
      description: 'Log Out',
      operationId: 'logOut',
      responses: {
        '200': { description: 'Description was not specified' },
        '204': { description: 'No Content' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Log Out',
      tags: ['auth-controller'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/:token/basicuserinformation',
    describeRoute({
      deprecated: false,
      description:
        'Once logged in and have a token, get basic user information including group role membership',
      operationId: 'getBasicUserInformation',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Basic User Information',
      tags: ['auth-controller'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
