import { Elysia } from 'elysia'
import {
  EmployerSchema,
  ErrorModelSchema,
  LinkSchema,
  LinkCollectionSchema,
} from '../../components/schemas'
import { EmployersModel } from './model'

export const employers = new Elysia()
  .model({
    Employer: EmployerSchema,
    ErrorModel: ErrorModelSchema,
    Link: LinkSchema,
    LinkCollection: LinkCollectionSchema,
  })
  .get('/Employers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EmployersModel.GetEmployersHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets all employers',
      description: 'Gets links to all employers contained under the authorised application scope',
      operationId: 'GetEmployers',
    },
  })
  .post('/Employers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmployersModel.PostEmployerHeaders,
    body: 'Employer',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Create a new Employer',
      description: 'Create a new employer object',
      operationId: 'PostEmployer',
    },
  })
  .get('/Employers/Summary', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EmployersModel.GetEmployerSummariesHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get employer summaries.',
      description: 'Get links to all employer summaries.',
      operationId: 'GetEmployerSummaries',
    },
  })
  .get('/Employers/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployersModel.GetEmployersWithTagParams,
    headers: EmployersModel.GetEmployersWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Employer'],
      summary: 'Get employers with tag',
      description: 'Gets the employers with the tag',
      operationId: 'GetEmployersWithTag',
    },
  })
  .get('/Employers/Tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EmployersModel.GetAllEmployerTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Employer'],
      summary: 'Get all employer tags',
      description: 'Gets all the employer tags',
      operationId: 'GetAllEmployerTags',
    },
  })
  .get('/Employers/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployersModel.GetEmployersByEffectiveDateParams,
    headers: EmployersModel.GetEmployersByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets all employers at the specified effective date',
      description:
        'Gets links to all employers contained under the authorised application scope for the specified effective date.',
      operationId: 'GetEmployersByEffectiveDate',
    },
  })
  .get('/Employers/:EffectiveDate/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployersModel.GetEmployerSummariesByEffectiveDateParams,
    headers: EmployersModel.GetEmployerSummariesByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get employer summaries at a given effective date.',
      description: 'Get links to all employer summaries on specified effective date.',
      operationId: 'GetEmployerSummariesByEffectiveDate',
    },
  })
