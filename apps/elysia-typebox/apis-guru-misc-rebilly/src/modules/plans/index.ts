import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CommonPlanSchema,
  CurrencyCodeSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  DueTimeShiftInstructionSchema,
  ErrorSchema,
  InvalidErrorSchema,
  InvoiceTimeShiftSchema,
  IssueTimeShiftInstructionSchema,
  LinkSchema,
  PlanSchema,
  PlanBillingTimingSchema,
  PlanPeriodSchema,
  PlanPriceFormulaSchema,
  ProblemSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimePluralUnitSchema,
  TimeUnitSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { PlansModel } from './model'

export const plans = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CommonPlan: CommonPlanSchema,
    CurrencyCode: CurrencyCodeSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    DueTimeShiftInstruction: DueTimeShiftInstructionSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    InvoiceTimeShift: InvoiceTimeShiftSchema,
    IssueTimeShiftInstruction: IssueTimeShiftInstructionSchema,
    Link: LinkSchema,
    Plan: PlanSchema,
    PlanBillingTiming: PlanBillingTimingSchema,
    PlanPeriod: PlanPeriodSchema,
    PlanPriceFormula: PlanPriceFormulaSchema,
    Problem: ProblemSchema,
    ResourceCustomFields: ResourceCustomFieldsSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    TimePluralUnit: TimePluralUnitSchema,
    TimeUnit: TimeUnitSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PlansModel.GetPlanCollectionQuery,
    headers: PlansModel.GetPlanCollectionHeaders,
    response: { 200: PlansModel.GetPlanCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Plans'],
      summary: 'Retrieve a list of plans',
      description: 'Retrieve a list of plans.\n',
      operationId: 'GetPlanCollection',
    },
  })
  .post('/plans', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PlansModel.PostPlanHeaders,
    body: 'Plan',
    response: { 201: 'Plan', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Plans'],
      summary: 'Create a plan',
      description: 'Create a plan.\n',
      operationId: 'PostPlan',
    },
  })
  .get('/plans/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PlansModel.GetPlanParams,
    headers: PlansModel.GetPlanHeaders,
    response: { 200: 'Plan', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Plans'],
      summary: 'Retrieve a plan',
      description: 'Retrieve a plan with specified identifier string.\n',
      operationId: 'GetPlan',
    },
  })
  .put('/plans/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PlansModel.PutPlanParams,
    headers: PlansModel.PutPlanHeaders,
    body: 'Plan',
    response: {
      200: 'Plan',
      201: 'Plan',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Plans'],
      summary: 'Create or update a Plan with predefined ID',
      description: 'Create or update a Plan with predefined identifier string.\n',
      operationId: 'PutPlan',
    },
  })
  .delete('/plans/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PlansModel.DeletePlanParams,
    headers: PlansModel.DeletePlanHeaders,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Plans'],
      summary: 'Delete a Plan',
      description: 'Delete a Plan with predefined identifier string.\n',
      operationId: 'DeletePlan',
    },
  })
