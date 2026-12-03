import { Elysia } from 'elysia'
import {
  BenefitSchema,
  BenefitObjectSchema,
  BenefitsSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
} from '../../components/schemas'
import { BenefitsModel } from './model'

export const benefits = new Elysia()
  .model({
    Benefit: BenefitSchema,
    BenefitObject: BenefitObjectSchema,
    Benefits: BenefitsSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
  })
  .get('/Benefits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BenefitsModel.getBenefitsQuery,
    headers: BenefitsModel.getBenefitsHeaders,
    response: { 200: 'Benefits' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves employee benefits',
      operationId: 'getBenefits',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Benefits', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BenefitsModel.createBenefitHeaders,
    body: 'Benefit',
    response: { 200: 'BenefitObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates a new employee benefit',
      operationId: 'createBenefit',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/Benefits/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BenefitsModel.getBenefitParams,
    headers: BenefitsModel.getBenefitHeaders,
    response: { 200: 'BenefitObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific benefit by using a unique benefit ID',
      operationId: 'getBenefit',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
