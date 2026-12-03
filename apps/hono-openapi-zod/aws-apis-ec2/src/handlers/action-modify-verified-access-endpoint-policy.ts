import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVerifiedAccessEndpointPolicyResultSchema } from '../components'

export const actionModifyVerifiedAccessEndpointPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessEndpointPolicy',
      description: 'Modifies the specified Verified Access endpoint policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessEndpointId: z.string(),
        PolicyEnabled: z.stringbool(),
        PolicyDocument: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ModifyVerifiedAccessEndpointPolicy',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessEndpointPolicy',
      description: 'Modifies the specified Verified Access endpoint policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessEndpointPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVerifiedAccessEndpointPolicy'),
        Version: z.literal('2016-11-15'),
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
