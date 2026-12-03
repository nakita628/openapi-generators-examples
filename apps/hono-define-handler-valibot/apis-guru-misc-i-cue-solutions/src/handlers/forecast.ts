import { Hono } from 'hono'
import {
  postForecastHandler,
  postForecastAIHandler,
  postForecastAIHistoryAndForecastHandler,
  postForecastFileToForecastHandler,
  postForecastForecastBottomUpHandler,
  postForecastForecastTopDownHandler,
  postForecastFullDetailHandler,
  postForecastHistoryAndForecastHandler,
  postForecastOptimalParameterHandler,
  postForecastRerunHandler,
  getForecastResultJobIdHandler,
  getForecastStatusJobIdHandler,
} from '../routes'

export const forecastHandler = new Hono()
  .post(
    '/forecast',
    postForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/AI',
    postForecastAIHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/AI/history-and-forecast',
    postForecastAIHistoryAndForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/file-to-forecast',
    postForecastFileToForecastHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/forecast-bottom-up',
    postForecastForecastBottomUpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/forecast-top-down',
    postForecastForecastTopDownHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/full-detail',
    postForecastFullDetailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/history-and-forecast',
    postForecastHistoryAndForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/optimal-parameter',
    postForecastOptimalParameterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/forecast/rerun',
    postForecastRerunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forecast/result/:jobId',
    getForecastResultJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/forecast/status/:jobId',
    getForecastStatusJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
