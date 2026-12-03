import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ScopeSchema } from '../components'

export const clientHandler = new Hono().post(
  '/client/register',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      clientName: v.pipe(v.string(), v.description('The friendly name of the client.')),
      clientType: v.pipe(
        v.string(),
        v.description(
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(ScopeSchema),
          v.description(
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
