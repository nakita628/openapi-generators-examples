import { Elysia, t } from 'elysia'
import {
  GetPromotionsSchema,
  GetTaxesSchema,
  UsagenotificationRequestSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    GetPromotions: GetPromotionsSchema,
    GetTaxes: GetTaxesSchema,
    UsagenotificationRequest: UsagenotificationRequestSchema,
  })
  .post('/api/rnb/pub/notifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.UsagenotificationHeaders,
    body: 'UsagenotificationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Usage notification',
      description: 'Usage notification',
      operationId: 'Usagenotification',
    },
  })
  .get('/api/rnb/pvt/archive/benefits/calculatorConfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetArchivedPromotionsHeaders,
    response: { 200: ApiModel.GetArchivedPromotionsResponse200 },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'List Archived Promotions',
      description: 'Lists all archived promotions.',
      operationId: 'GetArchivedPromotions',
    },
  })
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ArchivePromotionParams,
      headers: ApiModel.ArchivePromotionHeaders,
      response: { 204: t.Void() },
      detail: {
        tags: ['Promotions and Taxes'],
        summary: 'Archive Promotion or Tax',
        description: 'Archives a Promotion or Tax by its ID.',
        operationId: 'ArchivePromotion',
      },
    },
  )
  .get('/api/rnb/pvt/archive/coupon/:couponCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetarchivedbycouponcodeParams,
    headers: ApiModel.GetarchivedbycouponcodeHeaders,
    response: { 200: ApiModel.GetarchivedbycouponcodeResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Get archived coupon by coupon code',
      description: 'Retrieves a specific archived coupon by its coupon code.',
      operationId: 'Getarchivedbycouponcode',
    },
  })
  .post('/api/rnb/pvt/archive/coupon/:couponCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ArchivebycouponcodeParams,
    headers: ApiModel.ArchivebycouponcodeHeaders,
    response: { 200: ApiModel.ArchivebycouponcodeResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Archive coupon by coupon code',
      description: 'Archives a specifc coupon by its coupon code.',
      operationId: 'Archivebycouponcode',
    },
  })
  .get('/api/rnb/pvt/archive/taxes/calculatorConfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetArchivedTaxesHeaders,
    response: { 200: ApiModel.GetArchivedTaxesResponse200 },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'List Archived Taxes',
      description: 'Lists all archived taxes.',
      operationId: 'GetArchivedTaxes',
    },
  })
  .get('/api/rnb/pvt/benefits/calculatorconfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetAllBenefitsHeaders,
    response: { 200: ApiModel.GetAllBenefitsResponse200 },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'Get All Promotions',
      description:
        "Retrieves all promotions from an account. \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Promotions onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/promotions-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about the Promotions and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetAllBenefits',
    },
  })
  .post('/api/rnb/pvt/calculatorconfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateOrUpdateCalculatorConfigurationHeaders,
    body: ApiModel.CreateOrUpdateCalculatorConfigurationBody,
    response: { 200: ApiModel.CreateOrUpdateCalculatorConfigurationResponse200 },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'Create or Update Promotion or Tax',
      description:
        'Creates or updates a specific Promotion by its Promotion ID or a specific Tax by its Tax ID.',
      operationId: 'CreateOrUpdateCalculatorConfiguration',
    },
  })
  .get(
    '/api/rnb/pvt/calculatorconfiguration/:idCalculatorConfiguration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.GetCalculatorConfigurationByIdParams,
      headers: ApiModel.GetCalculatorConfigurationByIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Promotions and Taxes'],
        summary: 'Get Promotion or Tax by ID',
        description:
          'Retrieves a specific promotion by its Promotion ID or a specific tax by its Tax ID.',
        operationId: 'GetCalculatorConfigurationById',
      },
    },
  )
  .get('/api/rnb/pvt/campaignConfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetcampaignaudiencesHeaders,
    response: { 200: ApiModel.GetcampaignaudiencesResponse200 },
    detail: {
      tags: ['Campaign Audiences'],
      summary: 'Get all campaign audiences',
      description:
        'Retrieves a list of all campaign audiences and their respective configurations.',
      operationId: 'Getcampaignaudiences',
    },
  })
  .post('/api/rnb/pvt/campaignConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.SetcampaignconfigurationHeaders,
    body: ApiModel.SetcampaignconfigurationBody,
    response: { 200: ApiModel.SetcampaignconfigurationResponse200 },
    detail: {
      tags: ['Campaign Audiences'],
      summary: 'Create campaign audience',
      description: 'Creates a new campaign audience.',
      operationId: 'Setcampaignconfiguration',
    },
  })
  .get('/api/rnb/pvt/campaignConfiguration/:campaignId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetcampaignconfigurationParams,
    headers: ApiModel.GetcampaignconfigurationHeaders,
    response: { 200: ApiModel.GetcampaignconfigurationResponse200 },
    detail: {
      tags: ['Campaign Audiences'],
      summary: 'Get campaign audience configuration',
      description:
        'Retrieves a specific campaign audience configuration by its ID. This API uses the campaign ID, not the campaign name.',
      operationId: 'Getcampaignconfiguration',
    },
  })
  .get('/api/rnb/pvt/coupon', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetallHeaders,
    response: { 200: ApiModel.GetallResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Get all coupons',
      description:
        "\r\n> Check the new [Promotions onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/promotions-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Promotions and is organized by focusing on the developer's journey.\r\n\r\n Retrieves all coupons from an account.",
      operationId: 'Getall',
    },
  })
  .post('/api/rnb/pvt/coupon', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.UpdateHeaders,
    body: ApiModel.UpdateBody,
    response: { 200: ApiModel.UpdateResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Update coupon',
      description: 'Updates information of a specific coupon.',
      operationId: 'Update',
    },
  })
  .post('/api/rnb/pvt/coupon', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiRnbPvtCouponHeaders,
    body: ApiModel.postApiRnbPvtCouponBody,
    response: { 201: ApiModel.postApiRnbPvtCouponResponse201 },
    detail: {
      tags: ['Coupons'],
      summary: 'Create coupon',
      description: 'Creates a single new coupon.',
      operationId: 'postApiRnbPvtCoupon',
    },
  })
  .get('/api/rnb/pvt/coupon/usage/:couponCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetusageParams,
    headers: ApiModel.GetusageHeaders,
    response: { 200: ApiModel.GetusageResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Get coupon usage',
      description: 'Retrieves information about the coupon usage.',
      operationId: 'Getusage',
    },
  })
  .get('/api/rnb/pvt/coupon/:couponCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.GetbycouponcodeParams,
    headers: ApiModel.GetbycouponcodeHeaders,
    response: { 200: ApiModel.GetbycouponcodeResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Get coupon by coupon code',
      description: 'Retrieves a specific coupon by its coupon code.',
      operationId: 'Getbycouponcode',
    },
  })
  .post('/api/rnb/pvt/coupons', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MassiveGenerationQuery,
    headers: ApiModel.MassiveGenerationHeaders,
    body: ApiModel.MassiveGenerationBody,
    response: { 200: ApiModel.MassiveGenerationResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Coupon Massive Generation',
      description: 'Generates a massive amount of coupons',
      operationId: 'MassiveGeneration',
    },
  })
  .post('/api/rnb/pvt/import/calculatorConfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiRnbPvtImportCalculatorConfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'Create Multiple SKU Promotion',
      description:
        'Creates a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect. \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      operationId: 'postApiRnbPvtImportCalculatorConfiguration',
    },
  })
  .put('/api/rnb/pvt/import/calculatorConfiguration/:promotionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiRnbPvtImportCalculatorConfigurationByPromotionIdParams,
    headers: ApiModel.putApiRnbPvtImportCalculatorConfigurationByPromotionIdHeaders,
    response: { 202: t.Void() },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'Update Multiple SKU Promotion',
      description:
        'Updates information from a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect.  \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      operationId: 'putApiRnbPvtImportCalculatorConfigurationByPromotionId',
    },
  })
  .post('/api/rnb/pvt/multiple-coupons', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiRnbPvtMultipleCouponsHeaders,
    body: ApiModel.postApiRnbPvtMultipleCouponsBody,
    response: { 200: ApiModel.postApiRnbPvtMultipleCouponsResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Create multiple coupons',
      description:
        'Creates multiple coupons with different coupon codes. This endpoint has a throttling of 60 requests per minute.',
      operationId: 'postApiRnbPvtMultipleCoupons',
    },
  })
  .get('/api/rnb/pvt/taxes/calculatorconfiguration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.GetAllTaxesHeaders,
    response: { 200: ApiModel.GetAllTaxesResponse200 },
    detail: {
      tags: ['Promotions and Taxes'],
      summary: 'Get All Taxes',
      description: 'Retrieves all taxes from an account.',
      operationId: 'GetAllTaxes',
    },
  })
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.UnarchivePromotionParams,
      headers: ApiModel.UnarchivePromotionHeaders,
      response: { 204: t.Void() },
      detail: {
        tags: ['Promotions and Taxes'],
        summary: 'Unarchive Promotion or Tax',
        description: 'Unarchives a Promotion or Tax by its ID.',
        operationId: 'UnarchivePromotion',
      },
    },
  )
  .post('/api/rnb/pvt/unarchive/coupon/:couponCode', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UnarchivebycouponcodeParams,
    headers: ApiModel.UnarchivebycouponcodeHeaders,
    response: { 200: ApiModel.UnarchivebycouponcodeResponse200 },
    detail: {
      tags: ['Coupons'],
      summary: 'Unarchive coupon by coupon code',
      description: 'Unarchives a specifc coupon by its coupon code.',
      operationId: 'Unarchivebycouponcode',
    },
  })
