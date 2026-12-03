import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ChangeDiscoverabilityRequestSchema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

export const bluetoothHandler = new Hono()
  .post('/bluetooth/bond', sValidator('json', ForgetpaireddeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/connect', sValidator('json', PairwithSpeakerRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/discovery', sValidator('json', ChangeDiscoverabilityRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/get_bonded', (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/scan', sValidator('json', ScanfordevicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/scan_results', (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/status', (c) => { throw new Error('Not implemented') })
