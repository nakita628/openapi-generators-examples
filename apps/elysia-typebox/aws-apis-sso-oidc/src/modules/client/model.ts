import { t, type UnwrapSchema } from 'elysia'
import { ScopeSchema } from '../../components/schemas'

export const ClientModel = {
  RegisterClientHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterClientBody: t.Object({
    clientName: t.String({ description: 'The friendly name of the client.' }),
    clientType: t.String({
      description:
        'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
    }),
    scopes: t.Optional(
      t.Array(ScopeSchema, {
        description:
          'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
      }),
    ),
  }),
} as const

export type ClientModel = { [k in keyof typeof ClientModel]: UnwrapSchema<(typeof ClientModel)[k]> }
