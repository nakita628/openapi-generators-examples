import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DevicePairingClaimSchema, DevicePairingProofSchema } from '../components'

export const devicePairingHandler = new Hono()
  .get('/devicePairing/capabilities', (c) => { throw new Error('Not implemented') })
  .post(
    '/devicePairing/credentialStatus',
    sValidator('json', z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/devicePairing/claim', sValidator('json', DevicePairingClaimSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/status', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
  .post('/devicePairing/consume', sValidator('json', DevicePairingProofSchema), (c) => { throw new Error('Not implemented') })
