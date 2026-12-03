import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVerifiedAccessGroupPolicyResultSchema } from '../components'

export const actionModifyVerifiedAccessGroupPolicyHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessGroupPolicy',
      description: 'Modifies the specified Verified Access group policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessGroupPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessGroupId: z.string(),
        PolicyEnabled: z.stringbool(),
        PolicyDocument: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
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
    '/#Action=ModifyVerifiedAccessGroupPolicy',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessGroupPolicy',
      description: 'Modifies the specified Verified Access group policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessGroupPolicyResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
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
