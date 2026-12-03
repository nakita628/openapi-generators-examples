import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  DissociateEntityFromThingResponseSchema,
  DissociateEntityFromThingRequestSchema,
} from '../components'

export const xAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingHandler =
  new Hono().post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    describeRoute({
      deprecated: true,
      operationId: 'DissociateEntityFromThing',
      description:
        'Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DissociateEntityFromThingResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
        'x-amz-target': z.literal('IotThingsGraphFrontEndService.DissociateEntityFromThing'),
      }),
    ),
    validator('json', DissociateEntityFromThingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
