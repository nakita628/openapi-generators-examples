import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteVerifiedAccessEndpointResultSchema } from '../components'

export const actionDeleteVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessEndpoint',
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        VerifiedAccessEndpointId: v.string(),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DeleteVerifiedAccessEndpoint'),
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
    '/#Action=DeleteVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessEndpoint',
      description: 'Delete an Amazon Web Services Verified Access endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteVerifiedAccessEndpoint'),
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
