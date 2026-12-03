import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RecommendedRuleDecisionSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
  RecommendationListResponseResponse,
  RecommendationActionResponseResponse,
} from '../components'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/event_orchestrations/rules',
    describeRoute({
      tags: ['Recommendations'],
      operationId: 'listRecommendedRules',
      summary: 'List recommended rules',
      description:
        "List AI-generated recommended rules available for an account's Service Event Orchestrations.\n\nResults can be filtered by service or team. Use cursor-based pagination to retrieve large result sets.\n\nNote: `service_id` and `service_ids[]` cannot be used together in the same request.\n\nScoped OAuth requires: `recommendations.read`\n",
      responses: {
        '200': RecommendationListResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'service_id?': 'string',
        'service_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'actions[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suppress' | 'severity' | 'priority'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/dismiss',
    describeRoute({
      tags: ['Recommendations'],
      operationId: 'dismissRecommendedRule',
      summary: 'Dismiss a recommended rule',
      description:
        'Dismiss a recommended rule for a service, recording feedback on whether the recommendation was useful.\n\nScoped OAuth requires: `recommendations.write`\n',
      responses: {
        '200': RecommendationActionResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ service_id: 'string', recommendation_id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    validator('json', RecommendedRuleDecisionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recommendations/event_orchestrations/services/:service_id/rules/:recommendation_id/accept',
    describeRoute({
      tags: ['Recommendations'],
      operationId: 'acceptRecommendedRule',
      summary: 'Accept a recommended rule',
      description:
        "Accept a recommended rule and apply it to the service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
      responses: {
        '200': RecommendationActionResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ service_id: 'string', recommendation_id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/event_orchestrations/services/:service_id/accepted_rules/:rule_id',
    describeRoute({
      tags: ['Recommendations'],
      operationId: 'deleteAcceptedRecommendedRule',
      summary: 'Delete an accepted rule',
      description:
        "Remove a previously accepted recommended rule from a service's Event Orchestration.\n\nScoped OAuth requires: `recommendations.write`\n",
      responses: {
        '200': RecommendationActionResponseResponse,
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '429': TooManyRequestsResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ service_id: 'string', rule_id: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
