import { Hono } from 'hono'
import {
  getActionModifyAvailabilityZoneGroupHandler,
  postActionModifyAvailabilityZoneGroupHandler,
} from '../routes'

export const actionModifyAvailabilityZoneGroupHandler = new Hono()
  .get(
    '/#Action=ModifyAvailabilityZoneGroup',
    getActionModifyAvailabilityZoneGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyAvailabilityZoneGroup',
    postActionModifyAvailabilityZoneGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
