import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationSchema,
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
} from '../components'

export const updateApplicationHandler = new Hono().post(
  '/UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Update application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ApplicationSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      applicationID: z
        .string()
        .regex(/^app-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Application ID.' }),
      description: z
        .string()
        .regex(/^[^\x00]*$/)
        .min(0)
        .max(600)
        .meta({ description: 'Application description.' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[^\s\x00]( *[^\s\x00])*$/)
        .min(1)
        .max(256)
        .meta({ description: 'Application name.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
