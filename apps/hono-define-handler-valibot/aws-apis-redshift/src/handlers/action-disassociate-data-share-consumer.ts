import { Hono } from 'hono'
import {
  getActionDisassociateDataShareConsumerHandler,
  postActionDisassociateDataShareConsumerHandler,
} from '../routes'

export const actionDisassociateDataShareConsumerHandler = new Hono()
  .get(
    '/#Action=DisassociateDataShareConsumer',
    getActionDisassociateDataShareConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateDataShareConsumer',
    postActionDisassociateDataShareConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
