import { Hono } from 'hono'
import {
  postEnvironmentalImpactEstimateHandler,
  getEnvironmentalImpactReportHandler,
} from '../routes'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    postEnvironmentalImpactEstimateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/environmental-impact/report',
    getEnvironmentalImpactReportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
