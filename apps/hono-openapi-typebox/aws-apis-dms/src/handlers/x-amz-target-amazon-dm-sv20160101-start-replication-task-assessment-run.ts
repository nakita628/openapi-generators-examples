import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  S3AccessDeniedFaultSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  S3ResourceNotFoundFaultSchema,
  StartReplicationTaskAssessmentRunResponseSchema,
  StartReplicationTaskAssessmentRunMessageSchema,
  KMSFaultSchema,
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

export const xAmzTargetAmazonDmSv20160101StartReplicationTaskAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
  describeRoute({
    operationId: 'StartReplicationTaskAssessmentRun',
    description:
      '<p>Starts a new premigration assessment run for one or more individual assessments of a migration task.</p> <p>The assessments that you can specify depend on the source and target database engine and the migration type defined for the given task. To run this operation, your migration task must already be created. After you run this operation, you can review the status of each individual assessment. You can also run the migration task manually after the assessment run and its individual assessments complete.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StartReplicationTaskAssessmentRunResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedFaultSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)) },
        },
      },
      '482': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '483': {
        description: 'KMSAccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSAccessDeniedFaultSchema)) },
        },
      },
      '484': {
        description: 'KMSDisabledFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSDisabledFaultSchema)) },
        },
      },
      '485': {
        description: 'KMSFault',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(KMSFaultSchema)) } },
      },
      '486': {
        description: 'KMSInvalidStateFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInvalidStateFaultSchema)) },
        },
      },
      '487': {
        description: 'KMSNotFoundFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSNotFoundFaultSchema)) },
        },
      },
      '488': {
        description: 'KMSKeyNotAccessibleFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
          },
        },
      },
      '489': {
        description: 'S3AccessDeniedFault',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(S3AccessDeniedFaultSchema)) },
        },
      },
      '490': {
        description: 'S3ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(S3ResourceNotFoundFaultSchema)),
          },
        },
      },
      '491': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.StartReplicationTaskAssessmentRun'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(StartReplicationTaskAssessmentRunMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
