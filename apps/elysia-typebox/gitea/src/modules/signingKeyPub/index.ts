import { Elysia, t } from 'elysia'
import { SigningKeyPubModel } from './model'

export const signingKeyPub = new Elysia().get('/signing-key.pub', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.pub',
    operationId: 'getSigningKeySSH',
  },
})
