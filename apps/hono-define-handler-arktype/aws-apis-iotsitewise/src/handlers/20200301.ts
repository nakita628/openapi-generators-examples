import { Hono } from 'hono'
import {
  get20200301GatewaysHandler,
  post20200301GatewaysHandler,
  get20200301GatewaysGatewayIdHandler,
  put20200301GatewaysGatewayIdHandler,
  delete20200301GatewaysGatewayIdHandler,
  get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceHandler,
  post20200301GatewaysGatewayIdCapabilityHandler,
} from '../routes'

export const _20200301Handler = new Hono()
  .get(
    '/20200301/gateways',
    get20200301GatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/20200301/gateways',
    post20200301GatewaysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/20200301/gateways/:gatewayId',
    get20200301GatewaysGatewayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/20200301/gateways/:gatewayId',
    put20200301GatewaysGatewayIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/20200301/gateways/:gatewayId',
    delete20200301GatewaysGatewayIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/20200301/gateways/:gatewayId/capability/:capabilityNamespace',
    get20200301GatewaysGatewayIdCapabilityCapabilityNamespaceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/20200301/gateways/:gatewayId/capability',
    post20200301GatewaysGatewayIdCapabilityHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
