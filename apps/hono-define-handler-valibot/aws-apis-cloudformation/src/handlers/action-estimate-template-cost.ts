import { Hono } from 'hono'
import {
  getActionEstimateTemplateCostHandler,
  postActionEstimateTemplateCostHandler,
} from '../routes'

export const actionEstimateTemplateCostHandler = new Hono()
  .get(
    '/#Action=EstimateTemplateCost',
    getActionEstimateTemplateCostHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EstimateTemplateCost',
    postActionEstimateTemplateCostHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
