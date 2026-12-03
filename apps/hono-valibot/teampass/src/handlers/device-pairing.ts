import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DevicePairingClaimSchema, DevicePairingProofSchema } from '../components'

export const devicePairingHandler = new Hono()
  .get('/devicePairing/capabilities', (c) => { throw new Error('Not implemented') })
  .post(
    '/devicePairing/credentialStatus',
    sValidator('json', v.object({ token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devicePairing/claim', sValidator('json', DevicePairingClaimSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/status', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/consume', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
