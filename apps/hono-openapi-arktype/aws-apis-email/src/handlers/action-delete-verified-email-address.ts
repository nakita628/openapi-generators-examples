import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionDeleteVerifiedEmailAddressHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedEmailAddress',
    describeRoute({
      operationId: 'GET_DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        EmailAddress: 'string',
        Action: "'DeleteVerifiedEmailAddress'",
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
    '/#Action=DeleteVerifiedEmailAddress',
    describeRoute({
      operationId: 'POST_DeleteVerifiedEmailAddress',
      description:
        'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DeleteVerifiedEmailAddress'", Version: "'2010-12-01'" })),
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
