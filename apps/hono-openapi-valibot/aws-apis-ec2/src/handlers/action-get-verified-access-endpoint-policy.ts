import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetVerifiedAccessEndpointPolicyResultSchema } from '../components'

export const actionGetVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=GetVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'GET_GetVerifiedAccessEndpointPolicy',
      description: 'Get the Verified Access policy associated with the endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        VerifiedAccessEndpointId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetVerifiedAccessEndpointPolicy'),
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
    '/#Action=GetVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'POST_GetVerifiedAccessEndpointPolicy',
      description: 'Get the Verified Access policy associated with the endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('GetVerifiedAccessEndpointPolicy'),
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
