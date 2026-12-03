import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Identities: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(IdentitySchema),
        ),
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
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
      v.object({
        Action: v.literal('GetIdentityMailFromDomainAttributes'),
        Version: v.literal('2010-12-01'),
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
