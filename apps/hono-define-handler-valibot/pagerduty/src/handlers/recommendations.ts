import { Hono } from 'hono'
import {
  getRecommendationsEventOrchestrationsRulesHandler,
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismissHandler,
  postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAcceptHandler,
  deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleIdHandler,
} from '../routes'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/event_orchestrations/rules',
    getRecommendationsEventOrchestrationsRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/dismiss',
    postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdDismissHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/accept',
    postRecommendationsEventOrchestrationsServicesServiceIdRulesRecommendationIdAcceptHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/recommendations/event_orchestrations/services/:service_id/accepted_rules/:rule_id',
    deleteRecommendationsEventOrchestrationsServicesServiceIdAcceptedRulesRuleIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
