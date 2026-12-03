import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateAuditStreamConfigurationResponseSchema,
} from '../components'

export const updateAuditStreamConfigurationHandler = new Hono().post(
  '/updateAuditStreamConfiguration',
  describeRoute({
    deprecated: true,
    operationId: 'UpdateAuditStreamConfiguration',
    description: 'Updates the audit stream configuration for the fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateAuditStreamConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      AuditStreamArn: z
        .string()
        .regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
        .meta({
          description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
