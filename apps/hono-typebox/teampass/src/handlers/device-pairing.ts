import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DevicePairingClaimSchema, DevicePairingProofSchema } from '../components'

export const devicePairingHandler = new Hono()
  .get('/devicePairing/capabilities', (c) => { throw new Error('Not implemented') })
  .post(
    '/devicePairing/credentialStatus',
    tbValidator('json', Type.Object({ token: Type.String({ pattern: '^[a-f0-9]{64}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devicePairing/claim', tbValidator('json', DevicePairingClaimSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/status', tbValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/consume', tbValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
