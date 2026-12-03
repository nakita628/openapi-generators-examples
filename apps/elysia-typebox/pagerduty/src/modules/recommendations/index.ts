import { Elysia } from 'elysia'
import { RecommendedRuleSchema, RecommendedRuleDecisionSchema } from '../../components/schemas'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .model({
    RecommendedRule: RecommendedRuleSchema,
    RecommendedRuleDecision: RecommendedRuleDecisionSchema,
  })
  .get('/recommendations/event_orchestrations/rules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.listRecommendedRulesQuery,
    headers: RecommendationsModel.listRecommendedRulesHeaders,
    response: {
      200: RecommendationsModel.listRecommendedRulesResponse200,
      400: RecommendationsModel.listRecommendedRulesResponse400,
      401: RecommendationsModel.listRecommendedRulesResponse401,
      403: RecommendationsModel.listRecommendedRulesResponse403,
      429: RecommendationsModel.listRecommendedRulesResponse429,
      500: RecommendationsModel.listRecommendedRulesResponse500,
    },
    detail: {
      tags: ['Recommendations'],
      summary: 'List recommended rules',
      description:
        "List AI-generated recommended rules available for an account's Service Event Orchestrations.\n\nResults can be filtered by service or team. Use cursor-based pagination to retrieve large result sets.\n\nNote: `service_id` and `service_ids[]` cannot be used together in the same request.\n\nScoped OAuth requires: `recommendations.read`\n",
      operationId: 'listRecommendedRules',
    },
  })
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/dismiss',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RecommendationsModel.dismissRecommendedRuleParams,
      headers: RecommendationsModel.dismissRecommendedRuleHeaders,
      body: 'RecommendedRuleDecision',
      response: {
        200: RecommendationsModel.dismissRecommendedRuleResponse200,
        400: RecommendationsModel.dismissRecommendedRuleResponse400,
        401: RecommendationsModel.dismissRecommendedRuleResponse401,
        403: RecommendationsModel.dismissRecommendedRuleResponse403,
        404: RecommendationsModel.dismissRecommendedRuleResponse404,
        429: RecommendationsModel.dismissRecommendedRuleResponse429,
        500: RecommendationsModel.dismissRecommendedRuleResponse500,
      },
      detail: {
        tags: ['Recommendations'],
        summary: 'Dismiss a recommended rule',
        description:
          'Dismiss a recommended rule for a service, recording feedback on whether the recommendation was useful.\n\nScoped OAuth requires: `recommendations.write`\n',
        operationId: 'dismissRecommendedRule',
      },
    },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/accept',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RecommendationsModel.acceptRecommendedRuleParams,
      headers: RecommendationsModel.acceptRecommendedRuleHeaders,
      response: {
        200: RecommendationsModel.acceptRecommendedRuleResponse200,
        400: RecommendationsModel.acceptRecommendedRuleResponse400,
        401: RecommendationsModel.acceptRecommendedRuleResponse401,
        403: RecommendationsModel.acceptRecommendedRuleResponse403,
        404: RecommendationsModel.acceptRecommendedRuleResponse404,
        429: RecommendationsModel.acceptRecommendedRuleResponse429,
        500: RecommendationsModel.acceptRecommendedRuleResponse500,
      },
      detail: {
        tags: ['Recommendations'],
        summary: 'Accept a recommended rule',
        description:
          "Accept a recommended rule and apply it to the service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
        operationId: 'acceptRecommendedRule',
      },
    },
  )
  .delete(
    '/recommendations/event_orchestrations/services/:service_id/accepted_rules/:rule_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RecommendationsModel.deleteAcceptedRecommendedRuleParams,
      headers: RecommendationsModel.deleteAcceptedRecommendedRuleHeaders,
      response: {
        200: RecommendationsModel.deleteAcceptedRecommendedRuleResponse200,
        400: RecommendationsModel.deleteAcceptedRecommendedRuleResponse400,
        401: RecommendationsModel.deleteAcceptedRecommendedRuleResponse401,
        403: RecommendationsModel.deleteAcceptedRecommendedRuleResponse403,
        404: RecommendationsModel.deleteAcceptedRecommendedRuleResponse404,
        429: RecommendationsModel.deleteAcceptedRecommendedRuleResponse429,
        500: RecommendationsModel.deleteAcceptedRecommendedRuleResponse500,
      },
      detail: {
        tags: ['Recommendations'],
        summary: 'Delete an accepted rule',
        description:
          "Remove a previously accepted recommended rule from a service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
        operationId: 'deleteAcceptedRecommendedRule',
      },
    },
  )
