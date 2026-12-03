import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ModifyVerifiedAccessInstanceResultSchema } from '../components'

export const actionModifyVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstance',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessInstance',
      description: 'Modifies the configuration of the specified Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessInstanceId: z.string(),
        Description: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessInstance'),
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
    '/#Action=ModifyVerifiedAccessInstance',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessInstance',
      description: 'Modifies the configuration of the specified Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyVerifiedAccessInstance'),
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
