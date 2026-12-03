import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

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

export const profilePictureHandler = new Hono().post(
  '/profile-picture',
  describeRoute({
    description:
      'Upload a profile picture on your account. This is used where your profile is mentioned throughout the platform. Your picture is not used publicly.',
    operationId: 'uploadProfilePicture',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
        },
        description: 'Successful operation',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Email already exists',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'UserNotFound',
      },
    },
    summary: 'Upload profile picture',
    tags: ['User'],
  }),
  validator('json', toStandardSchemaV1(ProfilePictureUploadSchema)),
  validator('form', toStandardSchemaV1(ProfilePictureUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
