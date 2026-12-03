import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  DeleteSimulationApplicationResponseSchema,
} from '../components'

export const deleteSimulationApplicationHandler = new Hono().post(
  '/deleteSimulationApplication',
  describeRoute({
    operationId: 'DeleteSimulationApplication',
    description: 'Deletes a simulation application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteSimulationApplicationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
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
      application: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The application information for the simulation application to delete.',
        }),
      applicationVersion: z
        .string()
        .regex(/(\$LATEST)|[0-9]*/)
        .min(1)
        .max(255)
        .meta({ description: 'The version of the simulation application to delete.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
