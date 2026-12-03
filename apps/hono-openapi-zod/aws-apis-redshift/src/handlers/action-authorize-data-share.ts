import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DataShareSchema, InvalidDataShareFaultSchema } from '../components'

export const actionAuthorizeDataShareHandler = new Hono()
  .get(
    '/#Action=AuthorizeDataShare',
    describeRoute({
      operationId: 'GET_AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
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
        Action: z.literal('AuthorizeDataShare'),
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
    '/#Action=AuthorizeDataShare',
    describeRoute({
      operationId: 'POST_AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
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
      z.object({ Action: z.literal('AuthorizeDataShare'), Version: z.literal('2012-12-01') }),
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
