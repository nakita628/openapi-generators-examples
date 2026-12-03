import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  ListExportErrorsResponseSchema,
} from '../components'

export const listExportErrorsHandler = new Hono().post(
  '/ListExportErrors',
  describeRoute({
    operationId: 'ListExportErrors',
    description: 'List export errors.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExportErrorsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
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
      exportID: z
        .string()
        .regex(/^export-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'List export errors request export id.' }),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'List export errors request max results.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'List export errors request next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
