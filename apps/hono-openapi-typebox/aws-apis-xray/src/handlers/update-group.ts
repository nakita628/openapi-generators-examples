import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  NullableBooleanSchema,
  UpdateGroupResultSchema,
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

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
  describeRoute({
    operationId: 'UpdateGroup',
    description: 'Updates a group resource.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateGroupResultSchema)) },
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
        GroupName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description: 'The case-sensitive name of the group.',
          }),
        ),
        GroupARN: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 400,
            description: 'The ARN that was generated upon creation.',
          }),
        ),
        FilterExpression: Type.Optional(
          Type.String({
            description:
              'The updated filter expression defining criteria by which to group traces.',
          }),
        ),
        InsightsConfiguration: Type.Optional(
          Type.Object(
            {
              InsightsEnabled: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                  }),
                ]),
              ),
              NotificationsEnabled: Type.Optional(
                Type.Intersect([
                  NullableBooleanSchema,
                  Type.Any({
                    description:
                      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                  }),
                ]),
              ),
            },
            { description: 'The structure containing configurations related to insights.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
