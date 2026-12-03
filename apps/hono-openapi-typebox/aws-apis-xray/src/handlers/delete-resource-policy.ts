import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  DeleteResourcePolicyResultSchema,
  InvalidPolicyRevisionIdExceptionSchema,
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

export const deleteResourcePolicyHandler = new Hono().post(
  '/DeleteResourcePolicy',
  describeRoute({
    operationId: 'DeleteResourcePolicy',
    description: 'Deletes a resource policy from the target Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteResourcePolicyResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPolicyRevisionIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPolicyRevisionIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        PolicyName: Type.String({
          pattern: '[\\w+=,.@-]+',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the resource policy to delete.',
        }),
        PolicyRevisionId: Type.Optional(
          Type.String({
            description:
              'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
