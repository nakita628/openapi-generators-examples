import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  AssociationLimitExceededSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  InvalidOutputLocationSchema,
  InvalidTargetSchema,
  InvalidScheduleSchema,
  InvalidTargetMapsSchema,
  CreateAssociationBatchResultSchema,
  CreateAssociationBatchRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateAssociationBatchHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociationBatch',
  describeRoute({
    operationId: 'CreateAssociationBatch',
    description:
      '<p>Associates the specified Amazon Web Services Systems Manager document (SSM document) with the specified managed nodes or targets.</p> <p>When you associate a document with one or more managed nodes using IDs or tags, Amazon Web Services Systems Manager Agent (SSM Agent) running on the managed node processes the document and configures the node as specified.</p> <p>If you associate a document with a managed node that already has an associated document, the system returns the AssociationAlreadyExists exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAssociationBatchResultSchema) } },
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
        description: 'InvalidDocumentVersion',
        content: { 'application/json': { schema: resolver(InvalidDocumentVersionSchema) } },
      },
      '483': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '484': {
        description: 'InvalidParameters',
        content: { 'application/json': { schema: resolver(InvalidParametersSchema) } },
      },
      '485': {
        description: 'DuplicateInstanceId',
        content: { 'application/json': { schema: resolver(DuplicateInstanceIdSchema) } },
      },
      '486': {
        description: 'AssociationLimitExceeded',
        content: { 'application/json': { schema: resolver(AssociationLimitExceededSchema) } },
      },
      '487': {
        description: 'UnsupportedPlatformType',
        content: { 'application/json': { schema: resolver(UnsupportedPlatformTypeSchema) } },
      },
      '488': {
        description: 'InvalidOutputLocation',
        content: { 'application/json': { schema: resolver(InvalidOutputLocationSchema) } },
      },
      '489': {
        description: 'InvalidTarget',
        content: { 'application/json': { schema: resolver(InvalidTargetSchema) } },
      },
      '490': {
        description: 'InvalidSchedule',
        content: { 'application/json': { schema: resolver(InvalidScheduleSchema) } },
      },
      '491': {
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
      'x-amz-target': z.literal('AmazonSSM.CreateAssociationBatch'),
    }),
  ),
  validator('json', CreateAssociationBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
