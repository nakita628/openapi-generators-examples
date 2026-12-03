import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  MethodNotAllowedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerErrorExceptionSchema,
  NotFoundExceptionSchema,
  UpdateGroupOutputSchema,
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
  '/update-group',
  describeRoute({
    operationId: 'UpdateGroup',
    description:
      '<p>Updates the description for an existing group. You cannot update the name of a resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroup</code> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateGroupOutputSchema)) },
        },
      },
      '480': {
        description: 'BadRequestException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
        },
      },
      '481': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '482': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '483': {
        description: 'MethodNotAllowedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MethodNotAllowedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
          },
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
            pattern: '[a-zA-Z0-9_\\.-]+',
            minLength: 1,
            maxLength: 300,
            description: "Don't use this parameter. Use <code>Group</code> instead.",
          }),
        ),
        Group: Type.Optional(
          Type.String({
            pattern:
              '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
            minLength: 1,
            maxLength: 1600,
            description: 'The name or the ARN of the resource group to modify.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '[\\sa-zA-Z0-9_\\.-]*',
            maxLength: 1024,
            description:
              'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
