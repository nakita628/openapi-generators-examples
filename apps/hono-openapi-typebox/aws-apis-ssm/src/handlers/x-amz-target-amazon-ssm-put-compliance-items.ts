import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidResourceTypeSchema,
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  PutComplianceItemsResultSchema,
  PutComplianceItemsRequestSchema,
  InvalidItemContentExceptionSchema,
  TotalSizeLimitExceededExceptionSchema,
  ItemSizeLimitExceededExceptionSchema,
  ComplianceTypeCountLimitExceededExceptionSchema,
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

export const xAmzTargetAmazonSsmPutComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
  describeRoute({
    operationId: 'PutComplianceItems',
    description:
      "<p>Registers a compliance type and other compliance details on a designated resource. This operation lets you register custom compliance details with a resource. This call overwrites existing compliance information on the resource, so you must provide a full list of compliance items each time that you send the request.</p> <p>ComplianceType can be one of the following:</p> <ul> <li> <p>ExecutionId: The execution ID when the patch, association, or custom compliance item was applied.</p> </li> <li> <p>ExecutionType: Specify patch, association, or Custom:<code>string</code>.</p> </li> <li> <p>ExecutionTime. The time the patch, association, or custom compliance item was applied to the managed node.</p> </li> <li> <p>Id: The patch, association, or custom compliance ID.</p> </li> <li> <p>Title: A title.</p> </li> <li> <p>Status: The status of the compliance item. For example, <code>approved</code> for patches, or <code>Failed</code> for associations.</p> </li> <li> <p>Severity: A patch severity. For example, <code>Critical</code>.</p> </li> <li> <p>DocumentName: An SSM document name. For example, <code>AWS-RunPatchBaseline</code>.</p> </li> <li> <p>DocumentVersion: An SSM document version number. For example, 4.</p> </li> <li> <p>Classification: A patch classification. For example, <code>security updates</code>.</p> </li> <li> <p>PatchBaselineId: A patch baseline ID.</p> </li> <li> <p>PatchSeverity: A patch severity. For example, <code>Critical</code>.</p> </li> <li> <p>PatchState: A patch state. For example, <code>InstancesWithFailedPatches</code>.</p> </li> <li> <p>PatchGroup: The name of a patch group.</p> </li> <li> <p>InstalledTime: The time the association, patch, or custom compliance item was applied to the resource. Specify the time by using the following format: yyyy-MM-dd'T'HH:mm:ss'Z'</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PutComplianceItemsResultSchema)),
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
        description: 'InvalidItemContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidItemContentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TotalSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TotalSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ItemSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ItemSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ComplianceTypeCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ComplianceTypeCountLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidResourceType',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidResourceTypeSchema)) },
        },
      },
      '486': {
        description: 'InvalidResourceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidResourceIdSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.PutComplianceItems'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutComplianceItemsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
