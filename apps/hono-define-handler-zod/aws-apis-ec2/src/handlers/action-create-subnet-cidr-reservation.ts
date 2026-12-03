import { Hono } from 'hono'
import {
  getActionCreateSubnetCidrReservationHandler,
  postActionCreateSubnetCidrReservationHandler,
} from '../routes'

export const actionCreateSubnetCidrReservationHandler = new Hono()
  .get(
    '/#Action=CreateSubnetCidrReservation',
    getActionCreateSubnetCidrReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateSubnetCidrReservation',
    postActionCreateSubnetCidrReservationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
