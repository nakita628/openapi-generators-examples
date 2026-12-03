import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ImpactSchema,
  StatusDashboardSchema,
  CursorPaginationSchema,
  LiveListResponseSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const statusDashboardsHandler = new Hono()
  .get(
    '/status_dashboards',
    describeRoute({
      tags: ['Status Dashboards'],
      operationId: 'listStatusDashboards',
      description:
        "Get all your account's custom Status Dashboard views.\n\nScoped OAuth requires: `status_dashboards.read`\n",
      summary: 'List Status Dashboards',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CursorPaginationSchema,
                  v.partial(v.object({ status_dashboards: v.array(StatusDashboardSchema) })),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    next_cursor: null,
                    status_dashboards: [
                      { id: 'PFCVPS0', url_slug: 'analytics-api', name: 'Analytics API' },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id',
    describeRoute({
      tags: ['Status Dashboards'],
      operationId: 'getStatusDashboardById',
      description:
        'Get a Status Dashboard by its PagerDuty `id`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      summary: 'Get a single Status Dashboard by `id`',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ status_dashboard: StatusDashboardSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_dashboard: {
                      id: 'PFCVPS0',
                      url_slug: 'analytics-api',
                      name: 'Analytics API',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/:id/service_impacts',
    describeRoute({
      tags: ['Status Dashboards'],
      operationId: 'getStatusDashboardServiceImpactsById',
      description:
        'Get impacted Business Services for a Status Dashboard by `id`\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the specified Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get Impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sorted response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      summary: 'Get impacted Business Services for a Status Dashboard by `id`.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  LiveListResponseSchema,
                  v.partial(v.object({ services: v.array(ImpactSchema) })),
                  v.partial(
                    v.object({
                      additional_fields: v.partial(
                        v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
                      ),
                    }),
                  ),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    services: [
                      {
                        id: 'PD1234',
                        name: 'Web API',
                        type: 'business_service',
                        status: 'impacted',
                        additional_fields: {
                          highest_impacting_priority: { id: 'PQOMK4S', order: 128 },
                        },
                      },
                      {
                        id: 'PF9KMXH',
                        name: 'Analytics Backend',
                        type: 'business_service',
                        status: 'not_impacted',
                        additional_fields: { highest_impacting_priority: null },
                      },
                    ],
                    additional_fields: { total_impacted_count: 1 },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug',
    describeRoute({
      tags: ['Status Dashboards'],
      operationId: 'getStatusDashboardByUrlSlug',
      description:
        'Get a Status Dashboard by its PagerDuty `url_slug`.  A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      summary: 'Get a single Status Dashboard by `url_slug`',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ status_dashboard: StatusDashboardSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    status_dashboard: {
                      id: 'PFCVPS0',
                      url_slug: 'analytics-api',
                      name: 'Analytics API',
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ url_slug: v.string() })),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    describeRoute({
      tags: ['Status Dashboards'],
      operationId: 'getStatusDashboardServiceImpactsByUrlSlug',
      description:
        'Get Business Service Impacts for the Business Services on a Status Dashboard by its `url_slug`. A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sored response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      summary: 'Get impacted Business Services for a  Status Dashboard by `url_slug`',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  LiveListResponseSchema,
                  v.partial(v.object({ services: v.array(ImpactSchema) })),
                  v.partial(
                    v.object({
                      additional_fields: v.partial(
                        v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
                      ),
                    }),
                  ),
                ]),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    services: [
                      {
                        id: 'PD1234',
                        name: 'Web API',
                        type: 'business_service',
                        status: 'impacted',
                        additional_fields: {
                          highest_impacting_priority: { id: 'PQOMK4S', order: 128 },
                        },
                      },
                      {
                        id: 'PF9KMXH',
                        name: 'Analytics Backend',
                        type: 'business_service',
                        status: 'not_impacted',
                        additional_fields: { highest_impacting_priority: null },
                      },
                    ],
                    additional_fields: { total_impacted_count: 1 },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
        '429': TooManyRequestsResponse,
      },
    }),
    validator('param', v.object({ url_slug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
        }),
      ),
    ),
    validator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
