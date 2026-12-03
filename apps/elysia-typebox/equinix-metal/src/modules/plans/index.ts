import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PlanSchema,
  PlanListSchema,
  PlanAvailableInInnerSchema,
  PlanAvailableInInnerPriceSchema,
  PlanAvailableInMetrosInnerSchema,
  PlanDeploymentTypesInnerSchema,
  PlanSpecsSchema,
  PlanSpecsCpusInnerSchema,
  PlanSpecsDrivesInnerSchema,
  PlanSpecsDrivesInnerCategorySchema,
  PlanSpecsFeaturesSchema,
  PlanSpecsMemorySchema,
  PlanSpecsNicsInnerSchema,
  PlanTypeSchema,
} from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({
    Error: ErrorSchema,
    Plan: PlanSchema,
    PlanList: PlanListSchema,
    PlanAvailableInInner: PlanAvailableInInnerSchema,
    PlanAvailableInInnerPrice: PlanAvailableInInnerPriceSchema,
    PlanAvailableInMetrosInner: PlanAvailableInMetrosInnerSchema,
    PlanDeploymentTypesInner: PlanDeploymentTypesInnerSchema,
    PlanSpecs: PlanSpecsSchema,
    PlanSpecsCpusInner: PlanSpecsCpusInnerSchema,
    PlanSpecsDrivesInner: PlanSpecsDrivesInnerSchema,
    PlanSpecsDrivesInnerCategory: PlanSpecsDrivesInnerCategorySchema,
    PlanSpecsFeatures: PlanSpecsFeaturesSchema,
    PlanSpecsMemory: PlanSpecsMemorySchema,
    PlanSpecsNicsInner: PlanSpecsNicsInnerSchema,
    PlanType: PlanTypeSchema,
  })
  .get('/plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlansModel.findPlansQuery,
    response: { 200: 'PlanList', 401: 'Error' },
    detail: {
      tags: ['Plans'],
      summary: 'Retrieve all plans',
      description: 'Provides a listing of available plans to provision your device on.',
      operationId: 'findPlans',
    },
  })
