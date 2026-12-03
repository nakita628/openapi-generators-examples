import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ChangeDiscoverabilityRequestSchema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

export const bluetoothHandler = new Hono()
  .post(
    '/bluetooth/bond',
    sValidator('json', Schema.toStandardSchemaV1(ForgetpaireddeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bluetooth/connect',
    sValidator('json', Schema.toStandardSchemaV1(PairwithSpeakerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bluetooth/discovery',
    sValidator('json', Schema.toStandardSchemaV1(ChangeDiscoverabilityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bluetooth/get_bonded', (c) => { throw new Error('Not implemented') })
  .post(
    '/bluetooth/scan',
    sValidator('json', Schema.toStandardSchemaV1(ScanfordevicesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/bluetooth/scan_results', (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/status', (c) => { throw new Error('Not implemented') })
