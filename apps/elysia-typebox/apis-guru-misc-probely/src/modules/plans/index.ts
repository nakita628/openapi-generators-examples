import { Elysia } from 'elysia'
import {
  PlanSchema,
  BillingPeriodSchema,
  BillingPeriodUnitSchema,
  CurrencyCodeSchema,
  DescSchema,
  IdSchema,
  NameSchema,
  PlanAllowedScanProfilesSchema,
  PlanChargeModelSchema,
  PlanIsTrialSchema,
  PriceSchema,
} from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({
    Plan: PlanSchema,
    BillingPeriod: BillingPeriodSchema,
    BillingPeriodUnit: BillingPeriodUnitSchema,
    CurrencyCode: CurrencyCodeSchema,
    Desc: DescSchema,
    Id: IdSchema,
    Name: NameSchema,
    PlanAllowedScanProfiles: PlanAllowedScanProfilesSchema,
    PlanChargeModel: PlanChargeModelSchema,
    PlanIsTrial: PlanIsTrialSchema,
    Price: PriceSchema,
  })
  .get('/plans', () => { throw new Error('Not implemented') }, {
    response: { 200: PlansModel.getPlansResponse200 },
    detail: { tags: ['Plan'], summary: 'Subscription plans', operationId: 'getPlans' },
  })
