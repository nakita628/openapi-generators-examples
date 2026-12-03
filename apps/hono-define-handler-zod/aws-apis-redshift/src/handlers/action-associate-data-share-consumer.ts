import { Hono } from 'hono'
import {
  getActionAssociateDataShareConsumerHandler,
  postActionAssociateDataShareConsumerHandler,
} from '../routes'

export const actionAssociateDataShareConsumerHandler = new Hono()
  .get(
    '/#Action=AssociateDataShareConsumer',
    getActionAssociateDataShareConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateDataShareConsumer',
    postActionAssociateDataShareConsumerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
