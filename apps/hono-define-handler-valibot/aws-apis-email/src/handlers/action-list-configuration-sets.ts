import { Hono } from 'hono'
import {
  getActionListConfigurationSetsHandler,
  postActionListConfigurationSetsHandler,
} from '../routes'

export const actionListConfigurationSetsHandler = new Hono()
  .get(
    '/#Action=ListConfigurationSets',
    getActionListConfigurationSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListConfigurationSets',
    postActionListConfigurationSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
