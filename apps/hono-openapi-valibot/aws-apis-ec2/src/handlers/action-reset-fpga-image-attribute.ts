import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResetFpgaImageAttributeResultSchema } from '../components'

export const actionResetFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ResetFpgaImageAttribute',
    describeRoute({
      operationId: 'GET_ResetFpgaImageAttribute',
      description:
        'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResetFpgaImageAttributeResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        FpgaImageId: v.string(),
        Attribute: v.optional(v.literal('loadPermission')),
        Action: v.literal('ResetFpgaImageAttribute'),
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
    '/#Action=ResetFpgaImageAttribute',
    describeRoute({
      operationId: 'POST_ResetFpgaImageAttribute',
      description:
        'Resets the specified attribute of the specified Amazon FPGA Image (AFI) to its default value. You can only reset the load permission attribute.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ResetFpgaImageAttributeResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ResetFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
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
