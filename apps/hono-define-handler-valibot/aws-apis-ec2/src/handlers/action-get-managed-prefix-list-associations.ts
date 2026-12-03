import { Hono } from 'hono'
import {
  getActionGetManagedPrefixListAssociationsHandler,
  postActionGetManagedPrefixListAssociationsHandler,
} from '../routes'

export const actionGetManagedPrefixListAssociationsHandler = new Hono()
  .get(
    '/#Action=GetManagedPrefixListAssociations',
    getActionGetManagedPrefixListAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetManagedPrefixListAssociations',
    postActionGetManagedPrefixListAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
