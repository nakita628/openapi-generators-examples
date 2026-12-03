import { Hono } from 'hono'
import {
  getOperationGetShippingLabelActionGetShippingLabelHandler,
  postOperationGetShippingLabelActionGetShippingLabelHandler,
} from '../routes'

export const operationGetShippingLabelActionGetShippingLabelHandler = new Hono()
  .get(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    getOperationGetShippingLabelActionGetShippingLabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    postOperationGetShippingLabelActionGetShippingLabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
