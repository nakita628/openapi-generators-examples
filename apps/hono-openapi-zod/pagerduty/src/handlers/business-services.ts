import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  PaginationSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const businessServicesHandler = new Hono()
  .get(
    '/business_services',
    describeRoute({
      tags: ['Business Services'],
      operationId: 'listBusinessServices',
      description:
        'List existing Business Services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'List Business Services',
      responses: {
        '200': {
          description: 'A paginated array of services.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  PaginationSchema,
                  z.object({ business_services: z.array(BusinessServiceSchema) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    business_services: [
                      {
                        type: 'business_service',
                        self: 'https://api.pagerduty.com/business_services/P3U7V58',
                        html_url: null,
                        point_of_contact: 'PagerDuty Admin',
                        name: 'stand-alone node',
                        team: null,
                        id: 'P3U7V58',
                        description: 'Very important business function',
                        summary: 'stand-alone node',
                      },
                      {
                        type: 'business_service',
                        self: 'https://api.pagerduty.com/business_services/P1L1YEE',
                        html_url: null,
                        point_of_contact: 'PagerDuty Admin',
                        name: 'Cross-tier business service',
                        id: 'P1L1YEE',
                        summary: 'Cross-tier business service',
                        team: {
                          id: 'PQ9K7I8',
                          type: 'team_reference',
                          self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                        },
                      },
                    ],
                    limit: 100,
                    offset: 0,
                    total: null,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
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
    '/business_services',
    describeRoute({
      tags: ['Business Services'],
      operationId: 'createBusinessService',
      description:
        'Create a new Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nThere is a limit of 5,000 business services per account. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Create a Business Service',
      responses: {
        '200': {
          description: 'The Business Service that was created.',
          content: {
            'application/json': {
              schema: resolver(z.object({ business_service: BusinessServiceSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    business_service: {
                      id: 'P1L1YEE',
                      type: 'business_service',
                      self: 'https://api.pagerduty.com/business_services/P1L1YEE',
                      html_url: null,
                      point_of_contact: 'PagerDuty Admin',
                      name: 'Self-serve mobile checkout',
                      description: 'Checkout service for our mobile clients.',
                      summary: 'Self-serve mobile checkout',
                      team: {
                        id: 'P3ZQXDF',
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                      },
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
        '404': NotFoundResponse,
      },
    }),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The Team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id',
    describeRoute({
      tags: ['Business Services'],
      operationId: 'getBusinessService',
      description:
        'Get details about an existing Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      summary: 'Get a Business Service',
      responses: {
        '200': {
          description: 'The service business requested.',
          content: {
            'application/json': {
              schema: resolver(z.object({ business_service: BusinessServiceSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    business_service: {
                      id: 'P1L1YEE',
                      type: 'business_service',
                      self: 'https://api.pagerduty.com/business_services/P1L1YEE',
                      html_url: null,
                      name: 'Cross-tier business service',
                      description: 'Business service affected by multiple teams',
                      point_of_contact: 'PagerDuty Admin',
                      summary: 'Cross-tier business services',
                      team: {
                        id: 'PQ9K7I8',
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/PQ9K7I8',
                      },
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
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/:id',
    describeRoute({
      tags: ['Business Services'],
      operationId: 'updateBusinessService',
      description:
        'Update an existing Business Service. NOTE that this endpoint also accepts the PATCH verb.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      summary: 'Update a Business Service',
      responses: {
        '200': {
          description: 'The Business Service that was updated.',
          content: {
            'application/json': {
              schema: resolver(z.object({ business_service: BusinessServiceSchema })),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    business_service: {
                      id: 'P1L1YEE',
                      type: 'business_service',
                      self: 'https://api.pagerduty.com/business_services/P1L1YEE',
                      html_url: null,
                      point_of_contact: 'PagerDuty Admin',
                      name: 'Self-serve mobile checkout',
                      description: 'Checkout service for our mobile clients.',
                      summary: 'Self-serve mobile checkout',
                      team: {
                        id: 'P3ZQXDF',
                        type: 'team_reference',
                        self: 'https://api.pagerduty.com/teams/P3ZQXDF',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        business_service: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the Business Service.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the Business Service.' })
              .exactOptional(),
            point_of_contact: z
              .string()
              .meta({ description: 'The owner of the Business Service.' })
              .exactOptional(),
            team: z
              .object({ id: z.string().meta({ description: 'The team ID' }).exactOptional() })
              .meta({ description: 'Reference to the team that owns the Business Service.' })
              .exactOptional(),
          })
          .meta({ description: 'The Business Service to be created' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id',
    describeRoute({
      tags: ['Business Services'],
      operationId: 'deleteBusinessService',
      description:
        "Delete an existing Business Service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n",
      summary: 'Delete a Business Service',
      responses: {
        '204': { description: 'The Business Service was deleted successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
    '/business_services/:id/account_subscription',
    describeRoute({
      summary: 'Create Business Service Account Subscription',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ account_is_subscribed: z.boolean() })),
              examples: {
                response: { summary: 'Response Example', value: { account_is_subscribed: true } },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      operationId: 'createBusinessServiceAccountSubscription',
      description:
        'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id/account_subscription',
    describeRoute({
      summary: 'Delete Business Service Account Subscription',
      tags: ['Business Services'],
      operationId: 'removeBusinessServiceAccountSubscription',
      responses: {
        '204': { description: 'The account was unsubscribed successfully.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      description:
        'Unsubscribe your Account from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/subscribers',
    describeRoute({
      summary: 'List Business Service Subscribers',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    PaginationSchema,
                    z.object({
                      subscribers: z.array(NotificationSubscriberSchema).exactOptional(),
                    }),
                  ),
                  z.object({
                    account_id: z
                      .string()
                      .meta({
                        description: 'The ID of the account belonging to the subscriber entity',
                      })
                      .exactOptional(),
                  }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    offset: 0,
                    subscribers: [
                      { subscriber_id: 'PD1234', subscriber_type: 'user' },
                      { subscriber_id: 'PD1234', subscriber_type: 'team' },
                    ],
                    account_id: 'PD1234',
                    total: 2,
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
      operationId: 'getBusinessServiceSubscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/subscribers',
    describeRoute({
      summary: 'Create Business Service Subscribers',
      tags: ['Business Services'],
      operationId: 'createBusinessServiceNotificationSubscribers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    subscriptions: [
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'user',
                        result: 'success',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1234',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'duplicate',
                      },
                      {
                        account_id: 'PD1234',
                        subscribable_id: 'PD1235',
                        subscribable_type: 'business_service',
                        subscriber_id: 'PD1234',
                        subscriber_type: 'team',
                        result: 'unauthorized',
                      },
                    ],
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
      },
      description:
        'Subscribe the given entities to the given Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    validator(
      'json',
      z.object({
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/supporting_services/impacts',
    describeRoute({
      summary:
        'List the supporting Business Services for the given Business Service Id, sorted by impacted status.',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    LiveListResponseSchema,
                    z.object({ services: z.array(ImpactSchema).exactOptional() }),
                  ),
                  z.object({
                    additional_fields: z
                      .object({ total_impacted_count: z.int().exactOptional() })
                      .exactOptional(),
                  }),
                ),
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
      operationId: 'getBusinessServiceSupportingServiceImpacts',
      description:
        'Retrieve of Business Services that support the given Business Service sorted by highest Impact with `status` included.\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\nScoped OAuth requires: `services.read`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/unsubscribe',
    describeRoute({
      summary: 'Remove Business Service Subscribers',
      tags: ['Business Services'],
      operationId: 'removeBusinessServiceNotificationSubscriber',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  deleted_count: z.number(),
                  unauthorized_count: z.number(),
                  non_existent_count: z.number(),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { deleted_count: 1, unauthorized_count: 1, non_existent_count: 0 },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      description:
        'Unsubscribes the matching Subscribers from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    validator(
      'json',
      z.object({
        subscribers: z
          .array(NotificationSubscriberSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impactors',
    describeRoute({
      summary: 'List Impactors affecting Business Services',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  LiveListResponseSchema,
                  z.object({ impactors: z.array(ImpactorSchema).exactOptional() }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    impactors: [
                      { id: 'PD1234', type: 'incident' },
                      { id: 'PF9KMXH', type: 'incident' },
                    ],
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
      operationId: 'getBusinessServiceTopLevelImpactors',
      description:
        'Retrieve a list of Impactors for the top-level Business Services on the account. Impactors are currently limited to Incidents.\n\nThis endpoint does not return an exhaustive list of Impactors but rather provides access to the highest priority Impactors for the Business Services in question up to the limit of 200.\n\nTo get Impactors for a specific set of Business Services, use the `ids[]` parameter.\n\nThe returned Impactors are sorted first by priority and secondarily by their creation date.\nScoped OAuth requires: `services.read`\n',
    }),
    validator('query', z.object({ 'ids[]': z.string().exactOptional() })),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impacts',
    describeRoute({
      summary: 'List Business Services sorted by impacted status',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    LiveListResponseSchema,
                    z.object({ services: z.array(ImpactSchema).exactOptional() }),
                  ),
                  z.object({
                    additional_fields: z
                      .object({ total_impacted_count: z.int().exactOptional() })
                      .exactOptional(),
                  }),
                ),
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
      operationId: 'getBusinessServiceImpacts',
      description:
        'Retrieve a list top-level Business Services sorted by highest Impact with `status` included.\nWhen called without the `ids[]` parameter, this endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter.\nScoped OAuth requires: `services.read`\n',
    }),
    validator(
      'query',
      z.object({
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
        'ids[]': z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/priority_thresholds',
    describeRoute({
      summary:
        'Get the global priority threshold for a Business Service to be considered impacted by an Incident',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  global_threshold: z
                    .object({ id: z.string().exactOptional(), order: z.int().exactOptional() })
                    .nullable()
                    .exactOptional(),
                }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    limit: 100,
                    more: false,
                    global_threshold: null,
                    type: 'object',
                    properties: { id: 'string', order: 'integer' },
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
      operationId: 'getBusinessServicePriorityThresholds',
      description:
        'Retrieves the priority threshold information for an account.  Currently, there is a `global_threshold` that can be set for the account.  Incidents that have a priority meeting or exceeding this threshold will be considered impacting on any Business Service that depends on the Service to which the Incident belongs.\nScoped OAuth requires: `services.read`\n',
    }),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/priority_thresholds',
    describeRoute({
      summary: 'Set the Account-level priority threshold for Business Service impact.',
      tags: ['Business Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ global_threshold: z.object({ id: z.string(), order: z.number() }) })
                  .meta({ description: '' }),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: { global_threshold: { id: 'PTLNKGF', order: 256 } },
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
        '500': { description: 'Internal Server Error' },
      },
      operationId: 'putBusinessServicePriorityThresholds',
      description:
        'Set the Account-level priority threshold for Business Service.\nScoped OAuth requires: `services.write`\n',
    }),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    validator(
      'json',
      z
        .object({ global_threshold: z.object({ id: z.string().min(1), order: z.number() }) })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/priority_thresholds',
    describeRoute({
      summary: 'Deletes the account-level priority threshold for Business Service impact',
      tags: ['Business Services'],
      responses: {
        '204': { description: 'The Priority Threshold for the account was successfully cleared.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      operationId: 'deleteBusinessServicePriorityThresholds',
      description:
        'Clears the Priority Threshold for the account.  If the priority threshold is cleared, any Incident with a Priority set will be able to impact Business Services.\nScoped OAuth requires: `services.write`\n',
    }),
    validator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
