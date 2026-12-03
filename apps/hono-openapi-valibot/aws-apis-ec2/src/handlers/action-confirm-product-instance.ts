import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        InstanceId: v.string(),
        ProductCode: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ConfirmProductInstance'),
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
      v.object({ Action: v.literal('ConfirmProductInstance'), Version: v.literal('2016-11-15') }),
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
