import { Elysia } from 'elysia'
import { DnsModel } from './model'

export const dns = new Elysia()
  .get('/dns/blocking', () => { throw new Error('Not implemented') }, {
    response: { 200: DnsModel.get_blockingResponse200 },
    detail: {
      tags: ['DNS control'],
      summary: 'Get current blocking status',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      operationId: 'get_blocking',
    },
  })
  .post('/dns/blocking', ({ body }) => { throw new Error('Not implemented') }, {
    body: DnsModel.set_blockingBody,
    response: {
      200: DnsModel.set_blockingResponse200,
      400: DnsModel.set_blockingResponse400,
      401: DnsModel.set_blockingResponse401,
    },
    detail: {
      tags: ['DNS control'],
      summary: 'Change current blocking status',
      description:
        'Change the current blocking mode by setting `blocking` to the desired value.\nThe optional `timer` object may used to set a timer. Once this timer elapsed, the opposite blocking mode is automatically set.\nFor instance, you can request `{blocking: false, timer: 60}` to disable Pi-hole for one minute.\nBlocking will be automatically resumed afterwards.\n\nYou can terminate a possibly running timer by setting `timer` to `null` (the set mode becomes permanent).\n',
      operationId: 'set_blocking',
    },
  })
