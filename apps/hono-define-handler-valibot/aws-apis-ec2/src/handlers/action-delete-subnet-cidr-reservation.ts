import { Hono } from 'hono'
import {
  getActionDeleteSubnetCidrReservationHandler,
  postActionDeleteSubnetCidrReservationHandler,
} from '../routes'

export const actionDeleteSubnetCidrReservationHandler = new Hono()
  .get(
    '/#Action=DeleteSubnetCidrReservation',
    getActionDeleteSubnetCidrReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteSubnetCidrReservation',
    postActionDeleteSubnetCidrReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
