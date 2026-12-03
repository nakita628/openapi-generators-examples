import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScopeSchema } from '../components'

export const clientHandler = new Hono().post(
  '/client/register',
  sValidator(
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
  sValidator(
    'json',
    type({
      clientName: type('string').describe('The friendly name of the client.'),
      clientType: type('string').describe(
        'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      ),
      'scopes?': type(ScopeSchema)
        .array()
        .describe(
          'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
