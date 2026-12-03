import { Elysia, t } from 'elysia'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../../components/schemas'
import { BusinessServicesModel } from './model'

export const businessServices = new Elysia()
  .model({
    BusinessService: BusinessServiceSchema,
    Impact: ImpactSchema,
    Impactor: ImpactorSchema,
    LiveListResponse: LiveListResponseSchema,
    NotificationSubscriber: NotificationSubscriberSchema,
    NotificationSubscriptionWithContext: NotificationSubscriptionWithContextSchema,
    Pagination: PaginationSchema,
  })
  .get('/business_services', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BusinessServicesModel.listBusinessServicesQuery,
    headers: BusinessServicesModel.listBusinessServicesHeaders,
    response: {
      200: BusinessServicesModel.listBusinessServicesResponse200,
      400: BusinessServicesModel.listBusinessServicesResponse400,
      401: BusinessServicesModel.listBusinessServicesResponse401,
      403: BusinessServicesModel.listBusinessServicesResponse403,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'List Business Services',
      description:
        'List existing Business Services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'listBusinessServices',
    },
  })
  .post('/business_services', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BusinessServicesModel.createBusinessServiceHeaders,
    body: BusinessServicesModel.createBusinessServiceBody,
    response: {
      200: BusinessServicesModel.createBusinessServiceResponse200,
      400: BusinessServicesModel.createBusinessServiceResponse400,
      401: BusinessServicesModel.createBusinessServiceResponse401,
      403: BusinessServicesModel.createBusinessServiceResponse403,
      404: BusinessServicesModel.createBusinessServiceResponse404,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Create a Business Service',
      description:
        'Create a new Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nThere is a limit of 5,000 business services per account. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'createBusinessService',
    },
  })
  .get('/business_services/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.getBusinessServiceParams,
    headers: BusinessServicesModel.getBusinessServiceHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServiceResponse200,
      400: BusinessServicesModel.getBusinessServiceResponse400,
      401: BusinessServicesModel.getBusinessServiceResponse401,
      403: BusinessServicesModel.getBusinessServiceResponse403,
      404: BusinessServicesModel.getBusinessServiceResponse404,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Get a Business Service',
      description:
        'Get details about an existing Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessService',
    },
  })
  .put('/business_services/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.updateBusinessServiceParams,
    headers: BusinessServicesModel.updateBusinessServiceHeaders,
    body: BusinessServicesModel.updateBusinessServiceBody,
    response: {
      200: BusinessServicesModel.updateBusinessServiceResponse200,
      400: BusinessServicesModel.updateBusinessServiceResponse400,
      403: BusinessServicesModel.updateBusinessServiceResponse403,
      404: BusinessServicesModel.updateBusinessServiceResponse404,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Update a Business Service',
      description:
        'Update an existing Business Service. NOTE that this endpoint also accepts the PATCH verb.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
      operationId: 'updateBusinessService',
    },
  })
  .delete('/business_services/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.deleteBusinessServiceParams,
    headers: BusinessServicesModel.deleteBusinessServiceHeaders,
    response: {
      204: t.Void(),
      401: BusinessServicesModel.deleteBusinessServiceResponse401,
      403: BusinessServicesModel.deleteBusinessServiceResponse403,
      404: BusinessServicesModel.deleteBusinessServiceResponse404,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Delete a Business Service',
      description:
        "Delete an existing Business Service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n",
      operationId: 'deleteBusinessService',
    },
  })
  .post('/business_services/:id/account_subscription', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.createBusinessServiceAccountSubscriptionParams,
    headers: BusinessServicesModel.createBusinessServiceAccountSubscriptionHeaders,
    response: {
      200: BusinessServicesModel.createBusinessServiceAccountSubscriptionResponse200,
      401: BusinessServicesModel.createBusinessServiceAccountSubscriptionResponse401,
      403: BusinessServicesModel.createBusinessServiceAccountSubscriptionResponse403,
      404: BusinessServicesModel.createBusinessServiceAccountSubscriptionResponse404,
      422: BusinessServicesModel.createBusinessServiceAccountSubscriptionResponse422,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Create Business Service Account Subscription',
      description:
        'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'createBusinessServiceAccountSubscription',
    },
  })
  .delete('/business_services/:id/account_subscription', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.removeBusinessServiceAccountSubscriptionParams,
    headers: BusinessServicesModel.removeBusinessServiceAccountSubscriptionHeaders,
    response: {
      204: t.Void(),
      401: BusinessServicesModel.removeBusinessServiceAccountSubscriptionResponse401,
      403: BusinessServicesModel.removeBusinessServiceAccountSubscriptionResponse403,
      404: BusinessServicesModel.removeBusinessServiceAccountSubscriptionResponse404,
      422: BusinessServicesModel.removeBusinessServiceAccountSubscriptionResponse422,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Delete Business Service Account Subscription',
      description:
        'Unsubscribe your Account from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'removeBusinessServiceAccountSubscription',
    },
  })
  .get('/business_services/:id/subscribers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.getBusinessServiceSubscribersParams,
    headers: BusinessServicesModel.getBusinessServiceSubscribersHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServiceSubscribersResponse200,
      400: BusinessServicesModel.getBusinessServiceSubscribersResponse400,
      401: BusinessServicesModel.getBusinessServiceSubscribersResponse401,
      403: BusinessServicesModel.getBusinessServiceSubscribersResponse403,
      422: BusinessServicesModel.getBusinessServiceSubscribersResponse422,
      429: BusinessServicesModel.getBusinessServiceSubscribersResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'List Business Service Subscribers',
      description:
        'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
      operationId: 'getBusinessServiceSubscribers',
    },
  })
  .post('/business_services/:id/subscribers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.createBusinessServiceNotificationSubscribersParams,
    headers: BusinessServicesModel.createBusinessServiceNotificationSubscribersHeaders,
    body: BusinessServicesModel.createBusinessServiceNotificationSubscribersBody,
    response: {
      200: BusinessServicesModel.createBusinessServiceNotificationSubscribersResponse200,
      400: BusinessServicesModel.createBusinessServiceNotificationSubscribersResponse400,
      401: BusinessServicesModel.createBusinessServiceNotificationSubscribersResponse401,
      403: BusinessServicesModel.createBusinessServiceNotificationSubscribersResponse403,
      422: BusinessServicesModel.createBusinessServiceNotificationSubscribersResponse422,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Create Business Service Subscribers',
      description:
        'Subscribe the given entities to the given Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'createBusinessServiceNotificationSubscribers',
    },
  })
  .get('/business_services/:id/supporting_services/impacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsParams,
    query: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsQuery,
    headers: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse200,
      400: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse400,
      401: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse401,
      403: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse403,
      422: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse422,
      429: BusinessServicesModel.getBusinessServiceSupportingServiceImpactsResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary:
        'List the supporting Business Services for the given Business Service Id, sorted by impacted status.',
      description:
        'Retrieve of Business Services that support the given Business Service sorted by highest Impact with `status` included.\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessServiceSupportingServiceImpacts',
    },
  })
  .post('/business_services/:id/unsubscribe', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BusinessServicesModel.removeBusinessServiceNotificationSubscriberParams,
    headers: BusinessServicesModel.removeBusinessServiceNotificationSubscriberHeaders,
    body: BusinessServicesModel.removeBusinessServiceNotificationSubscriberBody,
    response: {
      200: BusinessServicesModel.removeBusinessServiceNotificationSubscriberResponse200,
      401: BusinessServicesModel.removeBusinessServiceNotificationSubscriberResponse401,
      403: BusinessServicesModel.removeBusinessServiceNotificationSubscriberResponse403,
      404: BusinessServicesModel.removeBusinessServiceNotificationSubscriberResponse404,
      422: BusinessServicesModel.removeBusinessServiceNotificationSubscriberResponse422,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Remove Business Service Subscribers',
      description:
        'Unsubscribes the matching Subscribers from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
      operationId: 'removeBusinessServiceNotificationSubscriber',
    },
  })
  .get('/business_services/impactors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BusinessServicesModel.getBusinessServiceTopLevelImpactorsQuery,
    headers: BusinessServicesModel.getBusinessServiceTopLevelImpactorsHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse200,
      400: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse400,
      401: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse401,
      403: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse403,
      422: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse422,
      429: BusinessServicesModel.getBusinessServiceTopLevelImpactorsResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'List Impactors affecting Business Services',
      description:
        'Retrieve a list of Impactors for the top-level Business Services on the account. Impactors are currently limited to Incidents.\n\nThis endpoint does not return an exhaustive list of Impactors but rather provides access to the highest priority Impactors for the Business Services in question up to the limit of 200.\n\nTo get Impactors for a specific set of Business Services, use the `ids[]` parameter.\n\nThe returned Impactors are sorted first by priority and secondarily by their creation date.\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessServiceTopLevelImpactors',
    },
  })
  .get('/business_services/impacts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BusinessServicesModel.getBusinessServiceImpactsQuery,
    headers: BusinessServicesModel.getBusinessServiceImpactsHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServiceImpactsResponse200,
      400: BusinessServicesModel.getBusinessServiceImpactsResponse400,
      401: BusinessServicesModel.getBusinessServiceImpactsResponse401,
      403: BusinessServicesModel.getBusinessServiceImpactsResponse403,
      422: BusinessServicesModel.getBusinessServiceImpactsResponse422,
      429: BusinessServicesModel.getBusinessServiceImpactsResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'List Business Services sorted by impacted status',
      description:
        'Retrieve a list top-level Business Services sorted by highest Impact with `status` included.\nWhen called without the `ids[]` parameter, this endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter.\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessServiceImpacts',
    },
  })
  .get('/business_services/priority_thresholds', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BusinessServicesModel.getBusinessServicePriorityThresholdsHeaders,
    response: {
      200: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse200,
      400: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse400,
      401: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse401,
      403: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse403,
      422: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse422,
      429: BusinessServicesModel.getBusinessServicePriorityThresholdsResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary:
        'Get the global priority threshold for a Business Service to be considered impacted by an Incident',
      description:
        'Retrieves the priority threshold information for an account.  Currently, there is a `global_threshold` that can be set for the account.  Incidents that have a priority meeting or exceeding this threshold will be considered impacting on any Business Service that depends on the Service to which the Incident belongs.\nScoped OAuth requires: `services.read`\n',
      operationId: 'getBusinessServicePriorityThresholds',
    },
  })
  .put('/business_services/priority_thresholds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BusinessServicesModel.putBusinessServicePriorityThresholdsHeaders,
    body: BusinessServicesModel.putBusinessServicePriorityThresholdsBody,
    response: {
      200: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse200,
      400: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse400,
      401: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse401,
      403: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse403,
      422: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse422,
      429: BusinessServicesModel.putBusinessServicePriorityThresholdsResponse429,
      500: t.Void(),
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Set the Account-level priority threshold for Business Service impact.',
      description:
        'Set the Account-level priority threshold for Business Service.\nScoped OAuth requires: `services.write`\n',
      operationId: 'putBusinessServicePriorityThresholds',
    },
  })
  .delete('/business_services/priority_thresholds', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BusinessServicesModel.deleteBusinessServicePriorityThresholdsHeaders,
    response: {
      204: t.Void(),
      401: BusinessServicesModel.deleteBusinessServicePriorityThresholdsResponse401,
      403: BusinessServicesModel.deleteBusinessServicePriorityThresholdsResponse403,
      429: BusinessServicesModel.deleteBusinessServicePriorityThresholdsResponse429,
    },
    detail: {
      tags: ['Business Services'],
      summary: 'Deletes the account-level priority threshold for Business Service impact',
      description:
        'Clears the Priority Threshold for the account.  If the priority threshold is cleared, any Incident with a Priority set will be able to impact Business Services.\nScoped OAuth requires: `services.write`\n',
      operationId: 'deleteBusinessServicePriorityThresholds',
    },
  })
