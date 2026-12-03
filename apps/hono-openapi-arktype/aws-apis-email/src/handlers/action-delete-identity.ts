import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteIdentityResponseSchema } from '../components'

export const actionDeleteIdentityHandler = new Hono()
  .get(
    '/#Action=DeleteIdentity',
    describeRoute({
      operationId: 'GET_DeleteIdentity',
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteIdentityResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Identity: 'string', Action: "'DeleteIdentity'", Version: "'2010-12-01'" }),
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
    '/#Action=DeleteIdentity',
    describeRoute({
      operationId: 'POST_DeleteIdentity',
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteIdentityResponseSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteIdentity'", Version: "'2010-12-01'" })),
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
