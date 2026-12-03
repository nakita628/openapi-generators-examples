import { Elysia } from 'elysia'
import {
  ErrorSchema,
  InvoiceSchema,
  LineItemSchema,
  PlanSchema,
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
  ProjectIdNameSchema,
} from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({
    Error: ErrorSchema,
    Invoice: InvoiceSchema,
    LineItem: LineItemSchema,
    Plan: PlanSchema,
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
    ProjectIdName: ProjectIdNameSchema,
  })
  .get('/invoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceByIdParams,
    response: { 200: 'Invoice', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Invoices'],
      summary: 'Retrieve an invoice',
      description: 'Returns the invoice identified by the provided id',
      operationId: 'getInvoiceById',
    },
  })
