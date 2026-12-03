import { Elysia } from 'elysia'
import {
  GoogleCloudPaymentsResellerSubscriptionV1AmountSchema,
  GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
  GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
  GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
  GoogleCloudPaymentsResellerSubscriptionV1LocationSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ProductSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema,
  GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema,
  GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
  GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
  GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
  GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema,
  GoogleTypeLocalizedTextSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudPaymentsResellerSubscriptionV1Amount:
      GoogleCloudPaymentsResellerSubscriptionV1AmountSchema,
    GoogleCloudPaymentsResellerSubscriptionV1Duration:
      GoogleCloudPaymentsResellerSubscriptionV1DurationSchema,
    GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest:
      GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequestSchema,
    GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse:
      GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponseSchema,
    GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayload:
      GoogleCloudPaymentsResellerSubscriptionV1GoogleOnePayloadSchema,
    GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse:
      GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponseSchema,
    GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse:
      GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponseSchema,
    GoogleCloudPaymentsResellerSubscriptionV1Location:
      GoogleCloudPaymentsResellerSubscriptionV1LocationSchema,
    GoogleCloudPaymentsResellerSubscriptionV1Product:
      GoogleCloudPaymentsResellerSubscriptionV1ProductSchema,
    GoogleCloudPaymentsResellerSubscriptionV1ProductPayload:
      GoogleCloudPaymentsResellerSubscriptionV1ProductPayloadSchema,
    GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfig:
      GoogleCloudPaymentsResellerSubscriptionV1ProductPriceConfigSchema,
    GoogleCloudPaymentsResellerSubscriptionV1Promotion:
      GoogleCloudPaymentsResellerSubscriptionV1PromotionSchema,
    GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetails:
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsSchema,
    GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpec:
      GoogleCloudPaymentsResellerSubscriptionV1PromotionIntroductoryPricingDetailsIntroductoryPricingSpecSchema,
    GoogleCloudPaymentsResellerSubscriptionV1ServicePeriod:
      GoogleCloudPaymentsResellerSubscriptionV1ServicePeriodSchema,
    GoogleCloudPaymentsResellerSubscriptionV1Subscription:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionSchema,
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionCancellationDetailsSchema,
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItem:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemSchema,
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionLineItemOneTimeRecurrenceDetailsSchema,
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpec:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionPromotionSpecSchema,
    GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetails:
      GoogleCloudPaymentsResellerSubscriptionV1SubscriptionUpgradeDowngradeDetailsSchema,
    GoogleCloudPaymentsResellerSubscriptionV1YoutubePayload:
      GoogleCloudPaymentsResellerSubscriptionV1YoutubePayloadSchema,
    GoogleTypeLocalizedText: GoogleTypeLocalizedTextSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersSubscriptionsGetParams,
    query: V1Model.paymentsresellersubscriptionPartnersSubscriptionsGetQuery,
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription' },
    detail: {
      tags: ['partners'],
      description:
        'Used by partners to get a subscription by id. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.get',
    },
  })
  .get('/v1/:parent/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersProductsListParams,
    query: V1Model.paymentsresellersubscriptionPartnersProductsListQuery,
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1ListProductsResponse' },
    detail: {
      tags: ['partners'],
      description:
        'To retrieve the products that can be resold by the partner. It should be autenticated with a service account.',
      operationId: 'paymentsresellersubscription.partners.products.list',
    },
  })
  .get('/v1/:parent/promotions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersPromotionsListParams,
    query: V1Model.paymentsresellersubscriptionPartnersPromotionsListQuery,
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1ListPromotionsResponse' },
    detail: {
      tags: ['partners'],
      description:
        'To retrieve the promotions, such as free trial, that can be used by the partner. It should be autenticated with a service account.',
      operationId: 'paymentsresellersubscription.partners.promotions.list',
    },
  })
  .post('/v1/:parent/promotions:findEligible', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersPromotionsFindEligibleParams,
    query: V1Model.paymentsresellersubscriptionPartnersPromotionsFindEligibleQuery,
    body: 'GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsRequest',
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1FindEligiblePromotionsResponse' },
    detail: {
      tags: ['partners'],
      description:
        'To find eligible promotions for the current user. The API requires user authorization via OAuth. The user is inferred from the authenticated OAuth credential.',
      operationId: 'paymentsresellersubscription.partners.promotions.findEligible',
    },
  })
  .post('/v1/:parent/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersSubscriptionsCreateParams,
    query: V1Model.paymentsresellersubscriptionPartnersSubscriptionsCreateQuery,
    body: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription',
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription' },
    detail: {
      tags: ['partners'],
      description:
        'Used by partners to create a subscription for their customers. The created subscription is associated with the end user inferred from the end user credentials. This API must be authorized by the end user using OAuth.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.create',
    },
  })
  .post('/v1/:parent/subscriptions:provision', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.paymentsresellersubscriptionPartnersSubscriptionsProvisionParams,
    query: V1Model.paymentsresellersubscriptionPartnersSubscriptionsProvisionQuery,
    body: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription',
    response: { 200: 'GoogleCloudPaymentsResellerSubscriptionV1Subscription' },
    detail: {
      tags: ['partners'],
      description:
        'Used by partners to provision a subscription for their customers. This creates a subscription without associating it with the end user account. EntitleSubscription must be called separately using OAuth in order for the end user account to be associated with the subscription. It should be called directly by the partner using service accounts.',
      operationId: 'paymentsresellersubscription.partners.subscriptions.provision',
    },
  })
