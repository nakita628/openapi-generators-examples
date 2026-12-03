import { Hono } from 'hono'
import {
  getActionGetGroupsForCapacityReservationHandler,
  postActionGetGroupsForCapacityReservationHandler,
} from '../routes'

export const actionGetGroupsForCapacityReservationHandler = new Hono()
  .get(
    '/#Action=GetGroupsForCapacityReservation',
    getActionGetGroupsForCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetGroupsForCapacityReservation',
    postActionGetGroupsForCapacityReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
