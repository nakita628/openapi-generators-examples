import { Elysia } from 'elysia'
import {
  AccountSchema,
  PlanSchema,
  AccountAutoCollectionSchema,
  AccountBalanceSchema,
  AccountNextBillingAtSchema,
  AccountStatusSchema,
  BillingPeriodSchema,
  BillingPeriodUnitSchema,
  CurrencyCodeSchema,
  DescSchema,
  FreeTargetQuantitySchema,
  HasUsedTrialSchema,
  IdSchema,
  NameSchema,
  PlanAllowedScanProfilesSchema,
  PlanChargeModelSchema,
  PlanIsTrialSchema,
  PlanTargetQuantitySchema,
  PoolSizeSchema,
  PriceSchema,
  TrialEndSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    Plan: PlanSchema,
    AccountAutoCollection: AccountAutoCollectionSchema,
    AccountBalance: AccountBalanceSchema,
    AccountNextBillingAt: AccountNextBillingAtSchema,
    AccountStatus: AccountStatusSchema,
    BillingPeriod: BillingPeriodSchema,
    BillingPeriodUnit: BillingPeriodUnitSchema,
    CurrencyCode: CurrencyCodeSchema,
    Desc: DescSchema,
    FreeTargetQuantity: FreeTargetQuantitySchema,
    HasUsedTrial: HasUsedTrialSchema,
    Id: IdSchema,
    Name: NameSchema,
    PlanAllowedScanProfiles: PlanAllowedScanProfilesSchema,
    PlanChargeModel: PlanChargeModelSchema,
    PlanIsTrial: PlanIsTrialSchema,
    PlanTargetQuantity: PlanTargetQuantitySchema,
    PoolSize: PoolSizeSchema,
    Price: PriceSchema,
    TrialEnd: TrialEndSchema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 401: AccountModel.getAccountResponse401 },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve account information',
      operationId: 'getAccount',
    },
  })
