import { Hono } from 'hono'
import {
  getActionModifyInstanceMaintenanceOptionsHandler,
  postActionModifyInstanceMaintenanceOptionsHandler,
} from '../routes'

export const actionModifyInstanceMaintenanceOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceMaintenanceOptions',
    getActionModifyInstanceMaintenanceOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstanceMaintenanceOptions',
    postActionModifyInstanceMaintenanceOptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
