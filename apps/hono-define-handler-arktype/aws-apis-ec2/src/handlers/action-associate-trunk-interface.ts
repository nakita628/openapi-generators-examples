import { Hono } from 'hono'
import {
  getActionAssociateTrunkInterfaceHandler,
  postActionAssociateTrunkInterfaceHandler,
} from '../routes'

export const actionAssociateTrunkInterfaceHandler = new Hono()
  .get(
    '/#Action=AssociateTrunkInterface',
    getActionAssociateTrunkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateTrunkInterface',
    postActionAssociateTrunkInterfaceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
