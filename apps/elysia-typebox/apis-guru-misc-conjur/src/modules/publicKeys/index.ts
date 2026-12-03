import { Elysia, t } from 'elysia'
import { PublicKeysModel } from './model'

export const publicKeys = new Elysia().get(
  '/public_keys/:account/:kind/:identifier',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: PublicKeysModel.showPublicKeysParams,
    headers: PublicKeysModel.showPublicKeysHeaders,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 422: t.Void(), 500: t.Void() },
    detail: {
      tags: ['public keys'],
      summary: 'Shows all public keys for a resource.',
      description:
        'Shows all public keys for a resource as newline delimited string for compatibility with the authorized_keys SSH format.\nReturns an empty string if the resource does not exist, to prevent attackers from determining whether a resource exists.\n',
      operationId: 'showPublicKeys',
    },
  },
)
