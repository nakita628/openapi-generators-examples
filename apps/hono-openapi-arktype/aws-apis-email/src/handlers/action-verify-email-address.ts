import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const actionVerifyEmailAddressHandler = new Hono()
  .get(
    '/#Action=VerifyEmailAddress',
    describeRoute({
      operationId: 'GET_VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({ EmailAddress: 'string', Action: "'VerifyEmailAddress'", Version: "'2010-12-01'" }),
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
    '/#Action=VerifyEmailAddress',
    describeRoute({
      operationId: 'POST_VerifyEmailAddress',
      description:
        'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'VerifyEmailAddress'", Version: "'2010-12-01'" })),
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
