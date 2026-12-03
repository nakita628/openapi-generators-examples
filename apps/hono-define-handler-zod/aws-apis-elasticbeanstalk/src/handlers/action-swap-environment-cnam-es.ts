import { Hono } from 'hono'
import {
  getActionSwapEnvironmentCNAMEsHandler,
  postActionSwapEnvironmentCNAMEsHandler,
} from '../routes'

export const actionSwapEnvironmentCnamEsHandler = new Hono()
  .get(
    '/#Action=SwapEnvironmentCNAMEs',
    getActionSwapEnvironmentCNAMEsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SwapEnvironmentCNAMEs',
    postActionSwapEnvironmentCNAMEsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
