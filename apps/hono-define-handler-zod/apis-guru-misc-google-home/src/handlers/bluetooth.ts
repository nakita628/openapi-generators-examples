import { Hono } from 'hono'
import {
  postBluetoothBondHandler,
  postBluetoothConnectHandler,
  postBluetoothDiscoveryHandler,
  getBluetoothGetBondedHandler,
  postBluetoothScanHandler,
  getBluetoothScanResultsHandler,
  getBluetoothStatusHandler,
} from '../routes'

export const bluetoothHandler = new Hono()
  .post(
    '/bluetooth/bond',
    postBluetoothBondHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bluetooth/connect',
    postBluetoothConnectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bluetooth/discovery',
    postBluetoothDiscoveryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bluetooth/get_bonded',
    getBluetoothGetBondedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bluetooth/scan',
    postBluetoothScanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bluetooth/scan_results',
    getBluetoothScanResultsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bluetooth/status',
    getBluetoothStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
