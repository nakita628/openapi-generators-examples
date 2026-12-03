import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetStackPolicyOutputSchema } from '../components'

export const actionGetStackPolicyHandler = new Hono()
  .get(
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'GET_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackName: v.string(),
        Action: v.literal('GetStackPolicy'),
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
    '/#Action=GetStackPolicy',
    describeRoute({
      operationId: 'POST_GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetStackPolicyOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetStackPolicy'), Version: v.literal('2010-05-15') }),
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
