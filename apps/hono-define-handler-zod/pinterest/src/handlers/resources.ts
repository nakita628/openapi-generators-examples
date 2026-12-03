import { Hono } from 'hono'
import {
  getResourcesAdAccountCountriesHandler,
  getResourcesDeliveryMetricsHandler,
  getResourcesLeadFormQuestionsHandler,
  getResourcesMetricsReadyStateHandler,
  getResourcesTargetingInterestsInterestIdHandler,
  getResourcesTargetingTargetingTypeHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/ad_account_countries',
    getResourcesAdAccountCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/delivery_metrics',
    getResourcesDeliveryMetricsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/lead_form_questions',
    getResourcesLeadFormQuestionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/metrics_ready_state',
    getResourcesMetricsReadyStateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    getResourcesTargetingInterestsInterestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/targeting/:targeting_type',
    getResourcesTargetingTargetingTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
