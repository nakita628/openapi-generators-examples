import { Hono } from 'hono'
import {
  postApiRnbPubNotificationsHandler,
  getApiRnbPvtArchiveBenefitsCalculatorConfigurationHandler,
  postApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationHandler,
  getApiRnbPvtArchiveCouponCouponCodeHandler,
  postApiRnbPvtArchiveCouponCouponCodeHandler,
  getApiRnbPvtArchiveTaxesCalculatorConfigurationHandler,
  getApiRnbPvtBenefitsCalculatorconfigurationHandler,
  postApiRnbPvtCalculatorconfigurationHandler,
  getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationHandler,
  getApiRnbPvtCampaignConfigurationHandler,
  postApiRnbPvtCampaignConfigurationHandler,
  getApiRnbPvtCampaignConfigurationCampaignIdHandler,
  getApiRnbPvtCouponHandler,
  postApiRnbPvtCouponHandler,
  postApiRnbPvtCouponIndexHandler,
  getApiRnbPvtCouponUsageCouponCodeHandler,
  getApiRnbPvtCouponCouponCodeHandler,
  postApiRnbPvtCouponsHandler,
  postApiRnbPvtImportCalculatorConfigurationHandler,
  putApiRnbPvtImportCalculatorConfigurationPromotionIdHandler,
  postApiRnbPvtMultipleCouponsHandler,
  getApiRnbPvtTaxesCalculatorconfigurationHandler,
  postApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationHandler,
  postApiRnbPvtUnarchiveCouponCouponCodeHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    postApiRnbPubNotificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    getApiRnbPvtArchiveBenefitsCalculatorConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    postApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    getApiRnbPvtArchiveCouponCouponCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    postApiRnbPvtArchiveCouponCouponCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/archive/taxes/calculatorConfiguration',
    getApiRnbPvtArchiveTaxesCalculatorConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/benefits/calculatorconfiguration',
    getApiRnbPvtBenefitsCalculatorconfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/calculatorconfiguration',
    postApiRnbPvtCalculatorconfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/calculatorconfiguration/:idCalculatorConfiguration',
    getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration',
    getApiRnbPvtCampaignConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/campaignConfiguration',
    postApiRnbPvtCampaignConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration/:campaignId',
    getApiRnbPvtCampaignConfigurationCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/coupon',
    getApiRnbPvtCouponHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/coupon',
    postApiRnbPvtCouponHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/coupon/',
    postApiRnbPvtCouponIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/coupon/usage/:couponCode',
    getApiRnbPvtCouponUsageCouponCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/coupon/:couponCode',
    getApiRnbPvtCouponCouponCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/coupons',
    postApiRnbPvtCouponsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/import/calculatorConfiguration',
    postApiRnbPvtImportCalculatorConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/rnb/pvt/import/calculatorConfiguration/:promotionId',
    putApiRnbPvtImportCalculatorConfigurationPromotionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/multiple-coupons',
    postApiRnbPvtMultipleCouponsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rnb/pvt/taxes/calculatorconfiguration',
    getApiRnbPvtTaxesCalculatorconfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    postApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/rnb/pvt/unarchive/coupon/:couponCode',
    postApiRnbPvtUnarchiveCouponCouponCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
