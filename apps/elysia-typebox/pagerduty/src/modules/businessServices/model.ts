import { t, type UnwrapSchema } from 'elysia'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../../components/schemas'

export const BusinessServicesModel = {
  listBusinessServicesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  listBusinessServicesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listBusinessServicesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ business_services: t.Array(BusinessServiceSchema) }),
  ]),
  listBusinessServicesResponse400: t.Unknown(),
  listBusinessServicesResponse401: t.Unknown(),
  listBusinessServicesResponse403: t.Unknown(),
  createBusinessServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createBusinessServiceBody: t.Object({
    business_service: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ description: 'The name of the Business Service.' })),
          description: t.Optional(
            t.String({ description: 'The description of the Business Service.' }),
          ),
          point_of_contact: t.Optional(
            t.String({ description: 'The owner of the Business Service.' }),
          ),
          team: t.Optional(
            t.Object(
              { id: t.Optional(t.String({ description: 'The Team ID' })) },
              {
                title: 'Team',
                description: 'Reference to the team that owns the Business Service.',
              },
            ),
          ),
        },
        { description: 'The Business Service to be created' },
      ),
    ),
  }),
  createBusinessServiceResponse200: t.Object({ business_service: BusinessServiceSchema }),
  createBusinessServiceResponse400: t.Unknown(),
  createBusinessServiceResponse401: t.Unknown(),
  createBusinessServiceResponse403: t.Unknown(),
  createBusinessServiceResponse404: t.Unknown(),
  getBusinessServiceParams: t.Object({ id: t.String() }),
  getBusinessServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getBusinessServiceResponse200: t.Object({ business_service: BusinessServiceSchema }),
  getBusinessServiceResponse400: t.Unknown(),
  getBusinessServiceResponse401: t.Unknown(),
  getBusinessServiceResponse403: t.Unknown(),
  getBusinessServiceResponse404: t.Unknown(),
  updateBusinessServiceParams: t.Object({ id: t.String() }),
  updateBusinessServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateBusinessServiceBody: t.Object({
    business_service: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ description: 'The name of the Business Service.' })),
          description: t.Optional(
            t.String({ description: 'The description of the Business Service.' }),
          ),
          point_of_contact: t.Optional(
            t.String({ description: 'The owner of the Business Service.' }),
          ),
          team: t.Optional(
            t.Object(
              { id: t.Optional(t.String({ description: 'The team ID' })) },
              {
                title: 'Team',
                description: 'Reference to the team that owns the Business Service.',
              },
            ),
          ),
        },
        { description: 'The Business Service to be created' },
      ),
    ),
  }),
  updateBusinessServiceResponse200: t.Object({ business_service: BusinessServiceSchema }),
  updateBusinessServiceResponse400: t.Unknown(),
  updateBusinessServiceResponse403: t.Unknown(),
  updateBusinessServiceResponse404: t.Unknown(),
  deleteBusinessServiceParams: t.Object({ id: t.String() }),
  deleteBusinessServiceHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteBusinessServiceResponse401: t.Unknown(),
  deleteBusinessServiceResponse403: t.Unknown(),
  deleteBusinessServiceResponse404: t.Unknown(),
  createBusinessServiceAccountSubscriptionParams: t.Object({ id: t.String() }),
  createBusinessServiceAccountSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  createBusinessServiceAccountSubscriptionResponse200: t.Object({
    account_is_subscribed: t.Boolean(),
  }),
  createBusinessServiceAccountSubscriptionResponse401: t.Unknown(),
  createBusinessServiceAccountSubscriptionResponse403: t.Unknown(),
  createBusinessServiceAccountSubscriptionResponse404: t.Unknown(),
  createBusinessServiceAccountSubscriptionResponse422: t.Unknown(),
  removeBusinessServiceAccountSubscriptionParams: t.Object({ id: t.String() }),
  removeBusinessServiceAccountSubscriptionHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  removeBusinessServiceAccountSubscriptionResponse401: t.Unknown(),
  removeBusinessServiceAccountSubscriptionResponse403: t.Unknown(),
  removeBusinessServiceAccountSubscriptionResponse404: t.Unknown(),
  removeBusinessServiceAccountSubscriptionResponse422: t.Unknown(),
  getBusinessServiceSubscribersParams: t.Object({ id: t.String() }),
  getBusinessServiceSubscribersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getBusinessServiceSubscribersResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ subscribers: t.Optional(t.Array(NotificationSubscriberSchema)) }),
    t.Object({
      account_id: t.Optional(
        t.String({ description: 'The ID of the account belonging to the subscriber entity' }),
      ),
    }),
  ]),
  getBusinessServiceSubscribersResponse400: t.Unknown(),
  getBusinessServiceSubscribersResponse401: t.Unknown(),
  getBusinessServiceSubscribersResponse403: t.Unknown(),
  getBusinessServiceSubscribersResponse422: t.Unknown(),
  getBusinessServiceSubscribersResponse429: t.Unknown(),
  createBusinessServiceNotificationSubscribersParams: t.Object({ id: t.String() }),
  createBusinessServiceNotificationSubscribersHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  createBusinessServiceNotificationSubscribersBody: t.Object({
    subscribers: t.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
  }),
  createBusinessServiceNotificationSubscribersResponse200: t.Object({
    subscriptions: t.Optional(t.Array(NotificationSubscriptionWithContextSchema)),
  }),
  createBusinessServiceNotificationSubscribersResponse400: t.Unknown(),
  createBusinessServiceNotificationSubscribersResponse401: t.Unknown(),
  createBusinessServiceNotificationSubscribersResponse403: t.Unknown(),
  createBusinessServiceNotificationSubscribersResponse422: t.Unknown(),
  getBusinessServiceSupportingServiceImpactsParams: t.Object({ id: t.String() }),
  getBusinessServiceSupportingServiceImpactsQuery: t.Object({
    'additional_fields[]': t.Optional(
      t.UnionEnum(['services.highest_impacting_priority', 'total_impacted_count'], {
        default: undefined,
      }),
    ),
    'ids[]': t.Optional(t.String()),
  }),
  getBusinessServiceSupportingServiceImpactsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getBusinessServiceSupportingServiceImpactsResponse200: t.Intersect([
    LiveListResponseSchema,
    t.Object({ services: t.Optional(t.Array(ImpactSchema)) }),
    t.Object({
      additional_fields: t.Optional(
        t.Object({ total_impacted_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ]),
  getBusinessServiceSupportingServiceImpactsResponse400: t.Unknown(),
  getBusinessServiceSupportingServiceImpactsResponse401: t.Unknown(),
  getBusinessServiceSupportingServiceImpactsResponse403: t.Unknown(),
  getBusinessServiceSupportingServiceImpactsResponse422: t.Unknown(),
  getBusinessServiceSupportingServiceImpactsResponse429: t.Unknown(),
  removeBusinessServiceNotificationSubscriberParams: t.Object({ id: t.String() }),
  removeBusinessServiceNotificationSubscriberHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  removeBusinessServiceNotificationSubscriberBody: t.Object({
    subscribers: t.Array(NotificationSubscriberSchema, { minItems: 1, uniqueItems: true }),
  }),
  removeBusinessServiceNotificationSubscriberResponse200: t.Object({
    deleted_count: t.Number(),
    unauthorized_count: t.Number(),
    non_existent_count: t.Number(),
  }),
  removeBusinessServiceNotificationSubscriberResponse401: t.Unknown(),
  removeBusinessServiceNotificationSubscriberResponse403: t.Unknown(),
  removeBusinessServiceNotificationSubscriberResponse404: t.Unknown(),
  removeBusinessServiceNotificationSubscriberResponse422: t.Unknown(),
  getBusinessServiceTopLevelImpactorsQuery: t.Object({ 'ids[]': t.Optional(t.String()) }),
  getBusinessServiceTopLevelImpactorsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getBusinessServiceTopLevelImpactorsResponse200: t.Intersect([
    LiveListResponseSchema,
    t.Object({ impactors: t.Optional(t.Array(ImpactorSchema)) }),
  ]),
  getBusinessServiceTopLevelImpactorsResponse400: t.Unknown(),
  getBusinessServiceTopLevelImpactorsResponse401: t.Unknown(),
  getBusinessServiceTopLevelImpactorsResponse403: t.Unknown(),
  getBusinessServiceTopLevelImpactorsResponse422: t.Unknown(),
  getBusinessServiceTopLevelImpactorsResponse429: t.Unknown(),
  getBusinessServiceImpactsQuery: t.Object({
    'additional_fields[]': t.Optional(
      t.UnionEnum(['services.highest_impacting_priority', 'total_impacted_count'], {
        default: undefined,
      }),
    ),
    'ids[]': t.Optional(t.String()),
  }),
  getBusinessServiceImpactsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getBusinessServiceImpactsResponse200: t.Intersect([
    LiveListResponseSchema,
    t.Object({ services: t.Optional(t.Array(ImpactSchema)) }),
    t.Object({
      additional_fields: t.Optional(
        t.Object({ total_impacted_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
      ),
    }),
  ]),
  getBusinessServiceImpactsResponse400: t.Unknown(),
  getBusinessServiceImpactsResponse401: t.Unknown(),
  getBusinessServiceImpactsResponse403: t.Unknown(),
  getBusinessServiceImpactsResponse422: t.Unknown(),
  getBusinessServiceImpactsResponse429: t.Unknown(),
  getBusinessServicePriorityThresholdsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  getBusinessServicePriorityThresholdsResponse200: t.Object({
    global_threshold: t.Optional(
      t.Union([
        t.Object({
          id: t.Optional(t.String()),
          order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        t.Null(),
      ]),
    ),
  }),
  getBusinessServicePriorityThresholdsResponse400: t.Unknown(),
  getBusinessServicePriorityThresholdsResponse401: t.Unknown(),
  getBusinessServicePriorityThresholdsResponse403: t.Unknown(),
  getBusinessServicePriorityThresholdsResponse422: t.Unknown(),
  getBusinessServicePriorityThresholdsResponse429: t.Unknown(),
  putBusinessServicePriorityThresholdsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  putBusinessServicePriorityThresholdsBody: t.Object(
    { global_threshold: t.Object({ id: t.String({ minLength: 1 }), order: t.Number() }) },
    { description: '' },
  ),
  putBusinessServicePriorityThresholdsResponse200: t.Object(
    { global_threshold: t.Object({ id: t.String(), order: t.Number() }) },
    { description: '' },
  ),
  putBusinessServicePriorityThresholdsResponse400: t.Unknown(),
  putBusinessServicePriorityThresholdsResponse401: t.Unknown(),
  putBusinessServicePriorityThresholdsResponse403: t.Unknown(),
  putBusinessServicePriorityThresholdsResponse422: t.Unknown(),
  putBusinessServicePriorityThresholdsResponse429: t.Unknown(),
  deleteBusinessServicePriorityThresholdsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
  }),
  deleteBusinessServicePriorityThresholdsResponse401: t.Unknown(),
  deleteBusinessServicePriorityThresholdsResponse403: t.Unknown(),
  deleteBusinessServicePriorityThresholdsResponse429: t.Unknown(),
} as const

export type BusinessServicesModel = {
  [k in keyof typeof BusinessServicesModel]: UnwrapSchema<(typeof BusinessServicesModel)[k]>
}
