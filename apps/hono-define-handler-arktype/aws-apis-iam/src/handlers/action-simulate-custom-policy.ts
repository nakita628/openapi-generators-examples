import { Hono } from 'hono'
import {
  getActionSimulateCustomPolicyHandler,
  postActionSimulateCustomPolicyHandler,
} from '../routes'

export const actionSimulateCustomPolicyHandler = new Hono()
  .get(
    '/#Action=SimulateCustomPolicy',
    getActionSimulateCustomPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SimulateCustomPolicy',
    postActionSimulateCustomPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
