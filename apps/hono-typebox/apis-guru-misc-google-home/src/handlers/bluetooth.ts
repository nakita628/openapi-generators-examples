import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ChangeDiscoverabilityRequestSchema,
  ForgetpaireddeviceRequestSchema,
  PairwithSpeakerRequestSchema,
  ScanfordevicesRequestSchema,
} from '../components'

export const bluetoothHandler = new Hono()
  .post('/bluetooth/bond', tbValidator('json', ForgetpaireddeviceRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/connect', tbValidator('json', PairwithSpeakerRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/discovery', tbValidator('json', ChangeDiscoverabilityRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/get_bonded', (c) => { throw new Error('Not implemented') })
  .post('/bluetooth/scan', tbValidator('json', ScanfordevicesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/scan_results', (c) => { throw new Error('Not implemented') })
  .get('/bluetooth/status', (c) => { throw new Error('Not implemented') })
