import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssociateTeamMemberResultSchema,
  AssociateTeamMemberRequestSchema,
  LimitExceededExceptionSchema,
  ProjectNotFoundExceptionSchema,
  TeamMemberAlreadyAssociatedExceptionSchema,
  ValidationExceptionSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectConfigurationExceptionSchema,
  ConcurrentModificationExceptionSchema,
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

export const xAmzTargetCodeStar20170419AssociateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
  describeRoute({
    operationId: 'AssociateTeamMember',
    description: 'Adds an IAM user to the team for an AWS CodeStar project.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssociateTeamMemberResultSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ProjectNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProjectNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TeamMemberAlreadyAssociatedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TeamMemberAlreadyAssociatedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '484': {
        description: 'InvalidServiceRoleException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidServiceRoleExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ProjectConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProjectConfigurationExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeStar_20170419.AssociateTeamMember'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AssociateTeamMemberRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
