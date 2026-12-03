import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConfirmProductInstanceResultSchema } from '../components'

export const actionConfirmProductInstanceHandler = new Hono()
  .get(
    '/#Action=ConfirmProductInstance',
    describeRoute({
      operationId: 'GET_ConfirmProductInstance',
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmProductInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        InstanceId: z.string(),
        ProductCode: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ConfirmProductInstance'),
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
    '/#Action=ConfirmProductInstance',
    describeRoute({
      operationId: 'POST_ConfirmProductInstance',
      description:
        "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfirmProductInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ConfirmProductInstance'), Version: z.literal('2016-11-15') }),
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
