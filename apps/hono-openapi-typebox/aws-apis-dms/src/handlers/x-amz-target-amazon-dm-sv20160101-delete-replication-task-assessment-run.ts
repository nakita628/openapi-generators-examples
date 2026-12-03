import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
  DeleteReplicationTaskAssessmentRunMessageSchema,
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

export const xAmzTargetAmazonDmSv20160101DeleteReplicationTaskAssessmentRunHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    describeRoute({
      operationId: 'DeleteReplicationTaskAssessmentRun',
      description:
        '<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteReplicationTaskAssessmentRunResponseSchema),
              ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundFaultSchema)),
            },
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
          'x-amz-target': Type.Literal('AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteReplicationTaskAssessmentRunMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
