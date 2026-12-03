import { Elysia } from 'elysia'
import {
  BenefitSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  SuperannuationObjectSchema,
  SuperannuationsSchema,
} from '../../components/schemas'
import { SuperannuationsModel } from './model'

export const superannuations = new Elysia()
  .model({
    Benefit: BenefitSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    SuperannuationObject: SuperannuationObjectSchema,
    Superannuations: SuperannuationsSchema,
  })
  .get('/Superannuations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuperannuationsModel.getSuperannuationsQuery,
    headers: SuperannuationsModel.getSuperannuationsHeaders,
    response: { 200: 'Superannuations' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves superannuations',
      operationId: 'getSuperannuations',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Superannuations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuperannuationsModel.createSuperannuationHeaders,
    body: 'Benefit',
    response: { 200: 'SuperannuationObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new superannuation',
      operationId: 'createSuperannuation',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/Superannuations/:SuperannuationID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuperannuationsModel.getSuperannuationParams,
    headers: SuperannuationsModel.getSuperannuationHeaders,
    response: { 200: 'SuperannuationObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific superannuation using a unique superannuation ID',
      operationId: 'getSuperannuation',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
