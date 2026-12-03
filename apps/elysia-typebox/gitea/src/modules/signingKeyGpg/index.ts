import { Elysia, t } from 'elysia'
import { SigningKeyGpgModel } from './model'

export const signingKeyGpg = new Elysia().get('/signing-key.gpg', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.gpg',
    operationId: 'getSigningKey',
  },
})
