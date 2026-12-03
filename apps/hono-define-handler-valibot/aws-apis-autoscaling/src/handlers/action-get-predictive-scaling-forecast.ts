import { Hono } from 'hono'
import {
  getActionGetPredictiveScalingForecastHandler,
  postActionGetPredictiveScalingForecastHandler,
} from '../routes'

export const actionGetPredictiveScalingForecastHandler = new Hono()
  .get(
    '/#Action=GetPredictiveScalingForecast',
    getActionGetPredictiveScalingForecastHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetPredictiveScalingForecast',
    postActionGetPredictiveScalingForecastHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
