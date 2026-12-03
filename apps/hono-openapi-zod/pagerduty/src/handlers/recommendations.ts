import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        service_id: z.string().exactOptional(),
        'service_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'actions[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['suppress', 'severity', 'priority']))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(25)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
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
    validator('param', z.object({ service_id: z.string(), recommendation_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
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
    validator('param', z.object({ service_id: z.string(), recommendation_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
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
    validator('param', z.object({ service_id: z.string(), rule_id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
