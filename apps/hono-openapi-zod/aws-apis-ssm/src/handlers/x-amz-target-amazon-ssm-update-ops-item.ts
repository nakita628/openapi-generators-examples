import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemAlreadyExistsExceptionSchema,
  OpsItemAccessDeniedExceptionSchema,
  UpdateOpsItemResponseSchema,
  UpdateOpsItemRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
  describeRoute({
    operationId: 'UpdateOpsItem',
    description:
      '<p>Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateOpsItemResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: { 'application/json': { schema: resolver(OpsItemNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OpsItemAlreadyExistsException',
        content: { 'application/json': { schema: resolver(OpsItemAlreadyExistsExceptionSchema) } },
      },
      '483': {
        description: 'OpsItemLimitExceededException',
        content: { 'application/json': { schema: resolver(OpsItemLimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': { schema: resolver(OpsItemInvalidParameterExceptionSchema) },
        },
      },
      '485': {
        description: 'OpsItemAccessDeniedException',
        content: { 'application/json': { schema: resolver(OpsItemAccessDeniedExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.UpdateOpsItem'),
    }),
  ),
  validator('json', UpdateOpsItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
