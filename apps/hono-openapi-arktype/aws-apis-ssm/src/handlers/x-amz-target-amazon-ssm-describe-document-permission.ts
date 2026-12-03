import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentOperationSchema,
  InvalidNextTokenSchema,
  DescribeDocumentPermissionResponseSchema,
  DescribeDocumentPermissionRequestSchema,
  InvalidPermissionTypeSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
  describeRoute({
    operationId: 'DescribeDocumentPermission',
    description:
      "Describes the permissions for a Amazon Web Services Systems Manager document (SSM document). If you created the document, you are the owner. If a document is shared, it can either be shared privately (by specifying a user's Amazon Web Services account ID) or publicly (<i>All</i>). ",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDocumentPermissionResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidDocument',
        content: { 'application/json': { schema: resolver(InvalidDocumentSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '483': {
        description: 'InvalidPermissionType',
        content: { 'application/json': { schema: resolver(InvalidPermissionTypeSchema) } },
      },
      '484': {
        description: 'InvalidDocumentOperation',
        content: { 'application/json': { schema: resolver(InvalidDocumentOperationSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DescribeDocumentPermission'",
    }),
  ),
  validator('json', DescribeDocumentPermissionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
