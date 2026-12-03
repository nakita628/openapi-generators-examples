import { Hono } from 'hono'
import {
  getActionGetSubnetCidrReservationsHandler,
  postActionGetSubnetCidrReservationsHandler,
} from '../routes'

export const actionGetSubnetCidrReservationsHandler = new Hono()
  .get(
    '/#Action=GetSubnetCidrReservations',
    getActionGetSubnetCidrReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetSubnetCidrReservations',
    postActionGetSubnetCidrReservationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
