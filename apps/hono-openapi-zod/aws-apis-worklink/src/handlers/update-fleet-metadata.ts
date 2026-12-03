import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateFleetMetadataResponseSchema,
} from '../components'

export const updateFleetMetadataHandler = new Hono().post(
  '/UpdateFleetMetadata',
  describeRoute({
    deprecated: true,
    operationId: 'UpdateFleetMetadata',
    description: 'Updates fleet metadata, such as DisplayName.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFleetMetadataResponseSchema) } },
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
      DisplayName: z
        .string()
        .max(100)
        .meta({
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        })
        .exactOptional(),
      OptimizeForEndUserLocation: z
        .boolean()
        .meta({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
