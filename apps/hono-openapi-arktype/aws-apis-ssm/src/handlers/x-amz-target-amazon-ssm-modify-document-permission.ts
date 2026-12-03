import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  DocumentLimitExceededSchema,
  InvalidPermissionTypeSchema,
  ModifyDocumentPermissionResponseSchema,
  ModifyDocumentPermissionRequestSchema,
  DocumentPermissionLimitSchema,
} from '../components'

export const xAmzTargetAmazonSsmModifyDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
  describeRoute({
    operationId: 'ModifyDocumentPermission',
    description:
      'Shares a Amazon Web Services Systems Manager document (SSM document)publicly or privately. If you share a document privately, you must specify the Amazon Web Services user IDs for those people who can use the document. If you share a document publicly, you must specify <i>All</i> as the account ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyDocumentPermissionResponseSchema) },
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
        description: 'InvalidPermissionType',
        content: { 'application/json': { schema: resolver(InvalidPermissionTypeSchema) } },
      },
      '483': {
        description: 'DocumentPermissionLimit',
        content: { 'application/json': { schema: resolver(DocumentPermissionLimitSchema) } },
      },
      '484': {
        description: 'DocumentLimitExceeded',
        content: { 'application/json': { schema: resolver(DocumentLimitExceededSchema) } },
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
      'x-amz-target': "'AmazonSSM.ModifyDocumentPermission'",
    }),
  ),
  validator('json', ModifyDocumentPermissionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
