import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionSwapEnvironmentCnamEsHandler = new Hono()
  .get(
    '/#Action=SwapEnvironmentCNAMEs',
    describeRoute({
      operationId: 'GET_SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        SourceEnvironmentId: z.string().exactOptional(),
        SourceEnvironmentName: z.string().min(4).max(40).exactOptional(),
        DestinationEnvironmentId: z.string().exactOptional(),
        DestinationEnvironmentName: z.string().min(4).max(40).exactOptional(),
        Action: z.literal('SwapEnvironmentCNAMEs'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=SwapEnvironmentCNAMEs',
    describeRoute({
      operationId: 'POST_SwapEnvironmentCNAMEs',
      description: 'Swaps the CNAMEs of two environments.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('SwapEnvironmentCNAMEs'), Version: z.literal('2010-12-01') }),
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
