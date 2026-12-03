import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const xAmzTargetAmazonSsmUpdateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
  describeRoute({
    operationId: 'UpdateAssociation',
    description:
      "<p>Updates an association. You can update the association name and version, the document version, schedule, parameters, and Amazon Simple Storage Service (Amazon S3) output. When you call <code>UpdateAssociation</code>, the system removes all optional parameters from the request and overwrites the association with null values for those parameters. This is by design. You must specify all optional parameters in the call, even if you are not changing the parameters. This includes the <code>Name</code> parameter. Before calling this API action, we recommend that you call the <a>DescribeAssociation</a> API operation and make a note of all optional parameters required for your <code>UpdateAssociation</code> call.</p> <p>In order to call this API operation, a user, group, or role must be granted permission to call the <a>DescribeAssociation</a> API operation. If you don't have permission to call <code>DescribeAssociation</code>, then you receive the following error: <code>An error occurred (AccessDeniedException) when calling the UpdateAssociation operation: User: &lt;user_arn&gt; isn't authorized to perform: ssm:DescribeAssociation on resource: &lt;resource_arn&gt;</code> </p> <important> <p>When you update an association, the association immediately runs against the specified targets. You can add the <code>ApplyOnlyAtCronInterval</code> parameter to run the association during the next schedule run.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateAssociationResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidSchedule',
        content: { 'application/json': { schema: resolver(InvalidScheduleSchema) } },
      },
      '482': {
        description: 'InvalidParameters',
        content: { 'application/json': { schema: resolver(InvalidParametersSchema) } },
      },
      '483': {
        description: 'InvalidOutputLocation',
        content: { 'application/json': { schema: resolver(InvalidOutputLocationSchema) } },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '485': {
        description: 'AssociationDoesNotExist',
        content: { 'application/json': { schema: resolver(AssociationDoesNotExistSchema) } },
      },
      '486': {
        description: 'InvalidUpdate',
        content: { 'application/json': { schema: resolver(InvalidUpdateSchema) } },
      },
      '487': {
        description: 'TooManyUpdates',
        content: { 'application/json': { schema: resolver(TooManyUpdatesSchema) } },
      },
      '488': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '489': {
        description: 'InvalidTarget',
        content: { 'application/json': { schema: resolver(InvalidTargetSchema) } },
      },
      '490': {
        description: 'InvalidAssociationVersion',
        content: { 'application/json': { schema: resolver(InvalidAssociationVersionSchema) } },
      },
      '491': {
        description: 'AssociationVersionLimitExceeded',
        content: {
          'application/json': { schema: resolver(AssociationVersionLimitExceededSchema) },
        },
      },
      '492': {
        description: 'InvalidTargetMaps',
        content: { 'application/json': { schema: resolver(InvalidTargetMapsSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.UpdateAssociation'),
    }),
  ),
  validator('json', UpdateAssociationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
