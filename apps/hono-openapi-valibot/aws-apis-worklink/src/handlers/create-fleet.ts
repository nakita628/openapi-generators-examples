import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  TooManyRequestsExceptionSchema,
  CreateFleetResponseSchema,
  TagValueSchema,
} from '../components'

export const createFleetHandler = new Hono().post(
  '/createFleet',
  describeRoute({
    deprecated: true,
    operationId: 'CreateFleet',
    description:
      'Creates a fleet. A fleet consists of resources and the configuration that delivers associated websites to authorized users who download and set up the Amazon WorkLink app.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFleetResponseSchema) } },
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
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      FleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(48),
        ),
        v.description('A unique name for the fleet.'),
      ),
      DisplayName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The fleet name to display.'),
        ),
      ),
      OptimizeForEndUserLocation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags to add to the resource. A tag is a key-value pair.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
