import { Hono } from 'hono'
import {
  postPropertiesBatchAggregatesHandler,
  postPropertiesBatchLatestHandler,
  postPropertiesBatchHistoryHandler,
  postPropertiesHandler,
  getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateHandler,
  getPropertiesLatestHandler,
  getPropertiesHistoryHandler,
  getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeHandler,
} from '../routes'

export const propertiesHandler = new Hono()
  .post(
    '/properties/batch/aggregates',
    postPropertiesBatchAggregatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/properties/batch/latest',
    postPropertiesBatchLatestHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/properties/batch/history',
    postPropertiesBatchHistoryHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/properties',
    postPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/properties/aggregates#aggregateTypes&resolution&startDate&endDate',
    getPropertiesAggregatesAggregateTypesResolutionStartDateEndDateHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/properties/latest',
    getPropertiesLatestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/properties/history',
    getPropertiesHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/properties/interpolated#startTimeInSeconds&endTimeInSeconds&quality&intervalInSeconds&type',
    getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsTypeHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
