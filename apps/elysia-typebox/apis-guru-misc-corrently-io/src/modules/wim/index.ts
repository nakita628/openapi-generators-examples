import { Elysia } from 'elysia'
import { WimModel } from './model'

export const wim = new Elysia().get('/wim/status', ({ query }) => { throw new Error('Not implemented') }, {
  query: WimModel.wimstatusQuery,
  response: { 200: WimModel.wimstatusResponse200 },
  detail: {
    tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
    summary: 'WiM Proess Informtion',
    description:
      'Access to status information of an existing metering change and allocation process.\n',
    operationId: 'wimstatus',
  },
})
