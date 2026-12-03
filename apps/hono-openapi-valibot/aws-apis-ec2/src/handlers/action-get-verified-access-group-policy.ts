import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetVerifiedAccessGroupPolicyResultSchema } from '../components'

export const actionGetVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'GET_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        VerifiedAccessGroupId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetVerifiedAccessGroupPolicy'),
        Version: v.literal('2016-11-15'),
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
    '/#Action=GetVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'POST_GetVerifiedAccessGroupPolicy',
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetVerifiedAccessGroupPolicyResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('GetVerifiedAccessGroupPolicy'),
        Version: v.literal('2016-11-15'),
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
