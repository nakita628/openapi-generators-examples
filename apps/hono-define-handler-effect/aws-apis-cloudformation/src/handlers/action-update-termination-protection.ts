import { Hono } from 'hono'
import {
  getActionUpdateTerminationProtectionHandler,
  postActionUpdateTerminationProtectionHandler,
} from '../routes'

export const actionUpdateTerminationProtectionHandler = new Hono()
  .get(
    '/#Action=UpdateTerminationProtection',
    getActionUpdateTerminationProtectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateTerminationProtection',
    postActionUpdateTerminationProtectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
