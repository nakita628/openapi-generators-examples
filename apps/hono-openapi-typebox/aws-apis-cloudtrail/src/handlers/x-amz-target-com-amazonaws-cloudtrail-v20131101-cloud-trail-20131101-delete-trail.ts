import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CloudTrailARNInvalidExceptionSchema,
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  DeleteTrailResponseSchema,
  DeleteTrailRequestSchema,
  TrailNotFoundExceptionSchema,
  InvalidHomeRegionExceptionSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
    describeRoute({
      operationId: 'DeleteTrail',
      description:
        'Deletes a trail. This operation must be called from the region in which the trail was created. <code>DeleteTrail</code> cannot be called on the shadow trails (replicated trails in other regions) of a trail that is enabled in all regions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteTrailResponseSchema)) },
          },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrailNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailARNInvalidExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'InvalidHomeRegionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidHomeRegionExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InsufficientDependencyServiceAccessPermissionExceptionSchema),
              ),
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
          'x-amz-target': Type.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteTrail',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteTrailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
