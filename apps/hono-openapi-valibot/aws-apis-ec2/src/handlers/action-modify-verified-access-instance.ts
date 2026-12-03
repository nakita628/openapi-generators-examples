import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        VerifiedAccessInstanceId: v.string(),
        Description: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ModifyVerifiedAccessInstance'),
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
      v.object({
        Action: v.literal('ModifyVerifiedAccessInstance'),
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
