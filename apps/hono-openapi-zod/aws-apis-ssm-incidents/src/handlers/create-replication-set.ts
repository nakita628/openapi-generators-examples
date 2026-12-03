import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
  describeRoute({
    operationId: 'CreateReplicationSet',
    description:
      'A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. ',
    responses: {
      '201': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateReplicationSetOutputSchema) } },
      },
      '480': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that the operation is called only once with the specified details.',
        })
        .exactOptional(),
      regions: z
        .record(z.string(), RegionMapInputValueSchema)
        .meta({
          description:
            'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'A list of tags to add to the replication set.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
