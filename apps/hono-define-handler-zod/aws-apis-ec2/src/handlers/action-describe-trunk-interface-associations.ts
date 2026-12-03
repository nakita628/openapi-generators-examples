import { Hono } from 'hono'
import {
  getActionDescribeTrunkInterfaceAssociationsHandler,
  postActionDescribeTrunkInterfaceAssociationsHandler,
} from '../routes'

export const actionDescribeTrunkInterfaceAssociationsHandler = new Hono()
  .get(
    '/#Action=DescribeTrunkInterfaceAssociations',
    getActionDescribeTrunkInterfaceAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTrunkInterfaceAssociations',
    postActionDescribeTrunkInterfaceAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
