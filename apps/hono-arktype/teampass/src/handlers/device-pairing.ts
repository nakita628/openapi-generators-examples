import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DevicePairingClaimSchema, DevicePairingProofSchema } from '../components'

export const devicePairingHandler = new Hono()
  .get('/devicePairing/capabilities', (c) => { throw new Error('Not implemented') })
  .post(
    '/devicePairing/credentialStatus',
    sValidator('json', type({ token: type('string').and(/^[a-f0-9]{64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devicePairing/claim', sValidator('json', DevicePairingClaimSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/status', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/consume', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
