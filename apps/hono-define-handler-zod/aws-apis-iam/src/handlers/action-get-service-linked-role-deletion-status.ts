import { Hono } from 'hono'
import {
  getActionGetServiceLinkedRoleDeletionStatusHandler,
  postActionGetServiceLinkedRoleDeletionStatusHandler,
} from '../routes'

export const actionGetServiceLinkedRoleDeletionStatusHandler = new Hono()
  .get(
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    getActionGetServiceLinkedRoleDeletionStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    postActionGetServiceLinkedRoleDeletionStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
