import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  InvalidParametersSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  AssociationDoesNotExistSchema,
  InvalidAssociationVersionSchema,
  UpdateAssociationResultSchema,
  UpdateAssociationRequestSchema,
  InvalidUpdateSchema,
  AssociationVersionLimitExceededSchema,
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

export const xAmzTargetAmazonSsmUpdateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
  describeRoute({
    operationId: 'UpdateAssociation',
    description:
      "<p>Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call <code>UpdateAssociation</code>, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the <code>Name</code> parameter. Before calling this API action, we recommend that you call the <a>DescribeAssociation</a> API operation and make a note of all optional parameters required for your <code>UpdateAssociation</code> call.</p> <p>In order to call this API operation, a user, group, or role must be granted permission to call the <a>DescribeAssociation</a> API operation. If you don't have permission to call <code>DescribeAssociation</code>, then you receive the following error: <code>An error occurred (AccessDeniedException) when calling the UpdateAssociation operation: User: &lt;user_arn&gt; isn't authorized to perform: ssm:DescribeAssociation on resource: &lt;resource_arn&gt;</code> </p> <important> <p>When you update an association, the association immediately runs against the specified targets. You can add the <code>ApplyOnlyAtCronInterval</code> parameter to run the association during the next schedule run.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateAssociationResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidSchedule',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidScheduleSchema)) },
        },
      },
      '482': {
        description: 'InvalidParameters',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidParametersSchema)) },
        },
      },
      '483': {
        description: 'InvalidOutputLocation',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidOutputLocationSchema)) },
        },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '485': {
        description: 'AssociationDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssociationDoesNotExistSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidUpdate',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidUpdateSchema)) },
        },
      },
      '487': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '488': {
        description: 'InvalidDocument',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDocumentSchema)) },
        },
      },
      '489': {
        description: 'InvalidTarget',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTargetSchema)) },
        },
      },
      '490': {
        description: 'InvalidAssociationVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAssociationVersionSchema)),
          },
        },
      },
      '491': {
        description: 'AssociationVersionLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssociationVersionLimitExceededSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidTargetMaps',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTargetMapsSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.UpdateAssociation'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateAssociationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
