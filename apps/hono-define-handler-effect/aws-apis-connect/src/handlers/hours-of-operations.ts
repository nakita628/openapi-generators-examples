import { Hono } from 'hono'
import {
  putHoursOfOperationsInstanceIdHandler,
  getHoursOfOperationsInstanceIdHoursOfOperationIdHandler,
  postHoursOfOperationsInstanceIdHoursOfOperationIdHandler,
  deleteHoursOfOperationsInstanceIdHoursOfOperationIdHandler,
} from '../routes'

export const hoursOfOperationsHandler = new Hono()
  .put(
    '/hours-of-operations/:InstanceId',
    putHoursOfOperationsInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    getHoursOfOperationsInstanceIdHoursOfOperationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    postHoursOfOperationsInstanceIdHoursOfOperationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/hours-of-operations/:InstanceId/:HoursOfOperationId',
    deleteHoursOfOperationsInstanceIdHoursOfOperationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
