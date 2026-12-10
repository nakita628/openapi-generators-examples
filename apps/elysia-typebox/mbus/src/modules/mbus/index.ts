import { Elysia, t } from 'elysia'
import { HatSchema } from '../../components/schemas'
import { MbusModel } from './model'

export const mbus = new Elysia()
  .model({ Hat: HatSchema })
  .get('/mbus/api', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Returns this API specification', operationId: 'mbus_api' },
  })
  .get('/mbus/hat', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Hat', 404: t.Void() },
    detail: { tags: [], description: 'Gets Raspberry Pi Hat information', operationId: 'hat' },
  })
  .post('/mbus/hat/on', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Turns on power to the M-Bus', operationId: 'hatOn' },
  })
  .post('/mbus/hat/off', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Turns off power to the M-Bus', operationId: 'hatOff' },
  })
  .post('/mbus/scan/:device/:baudrate', ({ params }) => { throw new Error('Not implemented') }, {
    params: MbusModel.scanParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Scan the specified device for slaves', operationId: 'scan' },
  })
  .post('/mbus/get/:device/:baudrate/:address', ({ params }) => { throw new Error('Not implemented') }, {
    params: MbusModel.getParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Gets data from the slave identified by {address}',
      operationId: 'get',
    },
  })
  .post('/mbus/getMulti/:device/:baudrate/:address/:maxframes', ({ params }) => { throw new Error('Not implemented') }, {
    params: MbusModel.getMultiParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets data from the slave identified by {address}, and supports multiple responses from the slave',
      operationId: 'getMulti',
    },
  })
