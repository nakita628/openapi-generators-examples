import { Hono } from 'hono'
import { postV1InitializeCustomerHandler } from '../routes'

export const v1InitializeCustomerHandler = new Hono().post(
  '/v1:initializeCustomer',
  postV1InitializeCustomerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
