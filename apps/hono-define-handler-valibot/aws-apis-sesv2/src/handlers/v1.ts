import { Hono } from 'hono'
import { putV1EmailIdentitiesEmailIdentityDkimSigningHandler } from '../routes'

export const v1Handler = new Hono().put(
  '/v1/email/identities/:EmailIdentity/dkim/signing',
  putV1EmailIdentitiesEmailIdentityDkimSigningHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
