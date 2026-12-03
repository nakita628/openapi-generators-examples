import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ConflictExceptionSchema,
  SourceServerIDSchema,
  ValidationExceptionSchema,
  TagValueSchema,
  StartTestResponseSchema,
} from '../components'

export const startTestHandler = new Hono().post(
  '/StartTest',
  describeRoute({
    operationId: 'StartTest',
    description:
      'Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartTestResponseSchema) } },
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
        .meta({ description: 'Start Test for Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Start Test by Tags.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
