import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IdentitySchema, GetIdentityMailFromDomainAttributesResponseSchema } from '../components'

export const actionGetIdentityMailFromDomainAttributesHandler = new Hono()
  .get(
    '/#Action=GetIdentityMailFromDomainAttributes',
    describeRoute({
      operationId: 'GET_GetIdentityMailFromDomainAttributes',
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetIdentityMailFromDomainAttributesResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Identities: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(IdentitySchema),
        ),
        Action: z.literal('GetIdentityMailFromDomainAttributes'),
        Version: z.literal('2010-12-01'),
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
    '/#Action=GetIdentityMailFromDomainAttributes',
    describeRoute({
      operationId: 'POST_GetIdentityMailFromDomainAttributes',
      description:
        '<p>Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains).</p> <p>This operation is throttled at one request per second and can only get custom MAIL FROM attributes for up to 100 identities at a time.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetIdentityMailFromDomainAttributesResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetIdentityMailFromDomainAttributes'),
        Version: z.literal('2010-12-01'),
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
