import { Hono } from 'hono'
import {
  getActionModifyInstanceCapacityReservationAttributesHandler,
  postActionModifyInstanceCapacityReservationAttributesHandler,
} from '../routes'

export const actionModifyInstanceCapacityReservationAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceCapacityReservationAttributes',
    getActionModifyInstanceCapacityReservationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceCapacityReservationAttributes',
    postActionModifyInstanceCapacityReservationAttributesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
