import { Elysia, t } from 'elysia'
import {
  AppPkgSubscriptionTypeSchema,
  AppPkgFilterSchema,
  AppPkgSubscriptionSchema,
  AppPkgSubscriptionInfoSchema,
  AppPkgSubscriptionInfoIdSchema,
  AppPkgSubscriptionInfoLinksSchema,
  AppPkgSubscriptionLinkListSchema,
  AppPkgSubscriptionLinkListLinksSchema,
  CallbackUriSchema,
  HrefSchema,
  LinkTypeSchema,
  ProblemDetailsSchema,
  SubscriptionsAppPkgSubscriptionSchema,
  SubsctiptionTypeAppPkgSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    AppPkgSubscriptionType: AppPkgSubscriptionTypeSchema,
    AppPkgFilter: AppPkgFilterSchema,
    AppPkgSubscription: AppPkgSubscriptionSchema,
    AppPkgSubscriptionInfo: AppPkgSubscriptionInfoSchema,
    AppPkgSubscriptionInfoId: AppPkgSubscriptionInfoIdSchema,
    AppPkgSubscriptionInfoLinks: AppPkgSubscriptionInfoLinksSchema,
    AppPkgSubscriptionLinkList: AppPkgSubscriptionLinkListSchema,
    AppPkgSubscriptionLinkListLinks: AppPkgSubscriptionLinkListLinksSchema,
    CallbackUri: CallbackUriSchema,
    Href: HrefSchema,
    LinkType: LinkTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
    SubscriptionsAppPkgSubscription: SubscriptionsAppPkgSubscriptionSchema,
    SubsctiptionTypeAppPkg: SubsctiptionTypeAppPkgSchema,
  })
  .get('/subscriptions', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AppPkgSubscriptionLinkList',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary:
        'used to retrieve the information of subscriptions to individual application package resource in MEO',
      description:
        'used to retrieve the information of subscriptions to individual application package resource in MEO package',
      operationId: 'subscriptionsGET',
    },
  })
  .post('/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppPkgSubscription',
    response: {
      201: 'AppPkgSubscriptionInfo',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary: 'Subscribe to notifications about on-boarding an application package',
      description: 'Subscribe to notifications about on-boarding an application package',
      operationId: 'subscriptionsPOST',
      callbacks: {
        notification: {
          '{$request.body#/subscription.href}': {
            post: {
              description:
                ' The notification is triggered when a new application package is onboarded',
              operationId: 'notificationPOST',
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/AppPkgNotification' },
                  },
                },
                description: 'Subscription notification',
                required: true,
              },
              responses: { '204': { $ref: '#/components/responses/204' } },
              summary: 'Callback POST used to send a notification',
            },
          },
        },
      },
    },
  })
  .get('/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.individualSubscriptionGETParams,
    response: {
      200: 'AppPkgSubscriptionInfo',
      400: 'ProblemDetails',
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      406: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary:
        'Used to represent an individual subscription to notifications about application package changes.',
      description:
        'Used to represent an individual subscription to notifications about application package changes.',
      operationId: 'individualSubscriptionGET',
    },
  })
  .delete('/subscriptions/:subscriptionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.individualSubscriptionDELETEParams,
    response: {
      204: t.Void(),
      401: 'ProblemDetails',
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      429: 'ProblemDetails',
    },
    detail: {
      tags: ['app-pkgm'],
      summary:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      description:
        'Deletes the individual subscription to notifications about application package changes in MEO.',
      operationId: 'individualSubscriptionDELETE',
    },
  })
