import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthorizationInvalidResponse, SignUpResponse } from '../components'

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

export const signUpsHandler = new Hono()
  .get(
    '/sign_ups/:id',
    describeRoute({
      operationId: 'GetSignUp',
      summary: 'Retrieve a sign-up by ID',
      description: 'Retrieve the details of the sign-up with the given ID',
      tags: ['Sign Ups'],
      responses: { '200': SignUpResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sign_ups/:id',
    describeRoute({
      operationId: 'UpdateSignUp',
      summary: 'Update a sign-up',
      description: 'Update the sign-up with the given ID',
      tags: ['Sign Ups'],
      responses: { '200': SignUpResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
              }),
              Type.Null(),
            ]),
          ),
          custom_action: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'If true, the sign-up will be marked as a custom action.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
