import { Elysia, t } from 'elysia'
import { KeystoreModel } from './model'

export const keystore = new Elysia().get(
  '/:intermediatePath/:authorizableId/keystore/store.p12',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: KeystoreModel.getKeystoreParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'getKeystore' },
  },
)
