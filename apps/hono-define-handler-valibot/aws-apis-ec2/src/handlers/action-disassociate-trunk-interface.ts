import { Hono } from 'hono'
import {
  getActionDisassociateTrunkInterfaceHandler,
  postActionDisassociateTrunkInterfaceHandler,
} from '../routes'

export const actionDisassociateTrunkInterfaceHandler = new Hono()
  .get(
    '/#Action=DisassociateTrunkInterface',
    getActionDisassociateTrunkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateTrunkInterface',
    postActionDisassociateTrunkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
