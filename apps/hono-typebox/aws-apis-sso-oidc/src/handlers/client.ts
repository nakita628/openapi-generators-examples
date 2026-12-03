import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScopeSchema } from '../components'

export const clientHandler = new Hono().post(
  '/client/register',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      clientName: Type.String({ description: 'The friendly name of the client.' }),
      clientType: Type.String({
        description:
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      }),
      scopes: Type.Optional(
        Type.Array(ScopeSchema, {
          description:
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
