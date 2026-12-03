import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DataShareSchema, InvalidDataShareFaultSchema } from '../components'

export const actionDeauthorizeDataShareHandler = new Hono()
  .get(
    '/#Action=DeauthorizeDataShare',
    describeRoute({
      operationId: 'GET_DeauthorizeDataShare',
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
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
        ConsumerIdentifier: z.string().max(2147483647),
        Action: z.literal('DeauthorizeDataShare'),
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
    '/#Action=DeauthorizeDataShare',
    describeRoute({
      operationId: 'POST_DeauthorizeDataShare',
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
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
      z.object({ Action: z.literal('DeauthorizeDataShare'), Version: z.literal('2012-12-01') }),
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
