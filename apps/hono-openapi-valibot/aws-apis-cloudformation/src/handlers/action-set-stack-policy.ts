import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const actionSetStackPolicyHandler = new Hono()
  .get(
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'GET_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        StackName: v.string(),
        StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
        Action: v.literal('SetStackPolicy'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=SetStackPolicy',
    describeRoute({
      operationId: 'POST_SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SetStackPolicy'), Version: v.literal('2010-05-15') }),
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
