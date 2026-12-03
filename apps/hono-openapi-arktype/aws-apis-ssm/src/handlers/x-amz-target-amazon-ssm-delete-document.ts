import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  DeleteDocumentResultSchema,
  DeleteDocumentRequestSchema,
  InvalidDocumentOperationSchema,
  AssociatedInstancesSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteDocument',
  describeRoute({
    operationId: 'DeleteDocument',
    description:
      '<p>Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document.</p> <p>Before you delete the document, we recommend that you use <a>DeleteAssociation</a> to disassociate all managed nodes that are associated with the document.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDocumentResultSchema) } },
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
        description: 'InvalidDocumentOperation',
        content: { 'application/json': { schema: resolver(InvalidDocumentOperationSchema) } },
      },
      '483': {
        description: 'AssociatedInstances',
        content: { 'application/json': { schema: resolver(AssociatedInstancesSchema) } },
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
      'x-amz-target': "'AmazonSSM.DeleteDocument'",
    }),
  ),
  validator('json', DeleteDocumentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
