import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListSubscribedAddressesSchema } from '../components'

export const listSubscribedAddressesHandler = new Hono().post(
  '/listSubscribedAddresses',
  describeRoute({
    deprecated: false,
    description: 'Returns all subscriptions/IPNs created with an account.',
    operationId: 'listSubscribedAddresses',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              ipns: [
                {
                  contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
                  ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
                  url: 'https://yoururl.com/ipnreceiver.php',
                },
              ],
              ok: true,
            },
            schema: resolver(ListSubscribedAddressesSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'listSubscribedAddresses',
    tags: ['Subscription/IPN Requests'],
  }),
  validator('header', type({ 'content-type': 'string', authorization: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
