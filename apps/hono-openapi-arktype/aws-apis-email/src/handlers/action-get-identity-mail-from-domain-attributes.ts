import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        Identities: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(IdentitySchema).array(),
        ),
        Action: "'GetIdentityMailFromDomainAttributes'",
        Version: "'2010-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
      type({ Action: "'GetIdentityMailFromDomainAttributes'", Version: "'2010-12-01'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
