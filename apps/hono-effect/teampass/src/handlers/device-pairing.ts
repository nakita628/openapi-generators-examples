import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DevicePairingClaimSchema, DevicePairingProofSchema } from '../components'

export const devicePairingHandler = new Hono()
  .get('/devicePairing/capabilities', (c) => { throw new Error('Not implemented') })
  .post(
    '/devicePairing/credentialStatus',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/claim',
    sValidator('json', Schema.toStandardSchemaV1(DevicePairingClaimSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/status',
    sValidator('json', Schema.toStandardSchemaV1(DevicePairingProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devicePairing/consume',
    sValidator('json', Schema.toStandardSchemaV1(DevicePairingProofSchema)),
    (c) => { throw new Error('Not implemented') },
  )
