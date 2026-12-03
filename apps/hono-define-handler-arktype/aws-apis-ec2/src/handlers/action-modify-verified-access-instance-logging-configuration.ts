import { Hono } from 'hono'
import {
  getActionModifyVerifiedAccessInstanceLoggingConfigurationHandler,
  postActionModifyVerifiedAccessInstanceLoggingConfigurationHandler,
} from '../routes'

export const actionModifyVerifiedAccessInstanceLoggingConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    getActionModifyVerifiedAccessInstanceLoggingConfigurationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/#Action=ModifyVerifiedAccessInstanceLoggingConfiguration',
    postActionModifyVerifiedAccessInstanceLoggingConfigurationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
