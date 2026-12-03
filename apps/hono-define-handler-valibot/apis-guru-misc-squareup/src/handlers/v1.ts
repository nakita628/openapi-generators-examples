import { Hono } from 'hono'
import {
  getV1MeEmployeesHandler,
  postV1MeEmployeesHandler,
  getV1MeEmployeesEmployeeIdHandler,
  putV1MeEmployeesEmployeeIdHandler,
  getV1MeRolesHandler,
  postV1MeRolesHandler,
  getV1MeRolesRoleIdHandler,
  putV1MeRolesRoleIdHandler,
  getV1LocationIdOrdersHandler,
  getV1LocationIdOrdersOrderIdHandler,
  putV1LocationIdOrdersOrderIdHandler,
  getV1LocationIdPaymentsHandler,
  getV1LocationIdPaymentsPaymentIdHandler,
  getV1LocationIdRefundsHandler,
  postV1LocationIdRefundsHandler,
  getV1LocationIdSettlementsHandler,
  getV1LocationIdSettlementsSettlementIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/me/employees',
    getV1MeEmployeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/me/employees',
    postV1MeEmployeesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/me/employees/:employee_id',
    getV1MeEmployeesEmployeeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/me/employees/:employee_id',
    putV1MeEmployeesEmployeeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/me/roles',
    getV1MeRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/me/roles',
    postV1MeRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/me/roles/:role_id',
    getV1MeRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/me/roles/:role_id',
    putV1MeRolesRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/orders',
    getV1LocationIdOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    getV1LocationIdOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    putV1LocationIdOrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/payments',
    getV1LocationIdPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    getV1LocationIdPaymentsPaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/refunds',
    getV1LocationIdRefundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:location_id/refunds',
    postV1LocationIdRefundsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/settlements',
    getV1LocationIdSettlementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    getV1LocationIdSettlementsSettlementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
