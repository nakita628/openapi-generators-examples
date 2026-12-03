import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DataShareSchema, InvalidDataShareFaultSchema } from '../components'

export const actionRejectDataShareHandler = new Hono()
  .get(
    '/#Action=RejectDataShare',
    describeRoute({
      operationId: 'GET_RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DataShareArn: z.string().max(2147483647),
        Action: z.literal('RejectDataShare'),
        Version: z.literal('2012-12-01'),
      }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RejectDataShare',
    describeRoute({
      operationId: 'POST_RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DataShareSchema) } },
        },
        '480': {
          description: 'InvalidDataShareFault',
          content: { 'text/xml': { schema: resolver(InvalidDataShareFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RejectDataShare'), Version: z.literal('2012-12-01') }),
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
    (c) => { throw new Error('Not implemented') },
  )
