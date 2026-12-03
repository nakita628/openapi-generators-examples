import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        SourceEnvironmentId: v.optional(v.string()),
        SourceEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        DestinationEnvironmentId: v.optional(v.string()),
        DestinationEnvironmentName: v.optional(
          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        ),
        Action: v.literal('SwapEnvironmentCNAMEs'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('SwapEnvironmentCNAMEs'), Version: v.literal('2010-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
