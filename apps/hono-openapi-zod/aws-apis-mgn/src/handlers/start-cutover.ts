import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ConflictExceptionSchema,
  SourceServerIDSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  StartCutoverResponseSchema,
} from '../components'

export const startCutoverHandler = new Hono().post(
  '/StartCutover',
  describeRoute({
    operationId: 'StartCutover',
    description:
      'Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartCutoverResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(200)
        .meta({ description: 'Start Cutover by Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Start Cutover by Tags.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
