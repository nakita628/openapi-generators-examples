import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListVerifiedEmailAddressesResponseSchema } from '../components'

export const actionListVerifiedEmailAddressesHandler = new Hono()
  .get(
    '/#Action=ListVerifiedEmailAddresses',
    describeRoute({
      operationId: 'GET_ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListVerifiedEmailAddressesResponseSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" })),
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
    '/#Action=ListVerifiedEmailAddresses',
    describeRoute({
      operationId: 'POST_ListVerifiedEmailAddresses',
      description:
        'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListVerifiedEmailAddressesResponseSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ListVerifiedEmailAddresses'", Version: "'2010-12-01'" })),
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
