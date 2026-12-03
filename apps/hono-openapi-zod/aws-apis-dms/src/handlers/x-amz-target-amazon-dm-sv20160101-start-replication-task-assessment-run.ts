import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(StartReplicationTaskAssessmentRunResponseSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: { 'application/json': { schema: resolver(AccessDeniedFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
      },
      '483': {
        description: 'KMSAccessDeniedFault',
        content: { 'application/json': { schema: resolver(KMSAccessDeniedFaultSchema) } },
      },
      '484': {
        description: 'KMSDisabledFault',
        content: { 'application/json': { schema: resolver(KMSDisabledFaultSchema) } },
      },
      '485': {
        description: 'KMSFault',
        content: { 'application/json': { schema: resolver(KMSFaultSchema) } },
      },
      '486': {
        description: 'KMSInvalidStateFault',
        content: { 'application/json': { schema: resolver(KMSInvalidStateFaultSchema) } },
      },
      '487': {
        description: 'KMSNotFoundFault',
        content: { 'application/json': { schema: resolver(KMSNotFoundFaultSchema) } },
      },
      '488': {
        description: 'KMSKeyNotAccessibleFault',
        content: { 'application/json': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
      },
      '489': {
        description: 'S3AccessDeniedFault',
        content: { 'application/json': { schema: resolver(S3AccessDeniedFaultSchema) } },
      },
      '490': {
        description: 'S3ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(S3ResourceNotFoundFaultSchema) } },
      },
      '491': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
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
      'x-amz-target': z.literal('AmazonDMSv20160101.StartReplicationTaskAssessmentRun'),
    }),
  ),
  validator('json', StartReplicationTaskAssessmentRunMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
