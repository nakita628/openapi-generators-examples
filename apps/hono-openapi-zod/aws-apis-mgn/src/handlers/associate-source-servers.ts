import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  AssociateSourceServersResponseSchema,
  SourceServerIDSchema,
} from '../components'

export const associateSourceServersHandler = new Hono().post(
  '/AssociateSourceServers',
  describeRoute({
    operationId: 'AssociateSourceServers',
    description: 'Associate source servers to application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateSourceServersResponseSchema) } },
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
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '483': {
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
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Source server IDs list.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
