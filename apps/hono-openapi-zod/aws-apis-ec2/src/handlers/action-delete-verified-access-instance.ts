import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteVerifiedAccessInstanceResultSchema } from '../components'

export const actionDeleteVerifiedAccessInstanceHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessInstance',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessInstance',
      description: 'Delete an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VerifiedAccessInstanceId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('DeleteVerifiedAccessInstance'),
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
    '/#Action=DeleteVerifiedAccessInstance',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessInstance',
      description: 'Delete an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteVerifiedAccessInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteVerifiedAccessInstance'),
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
