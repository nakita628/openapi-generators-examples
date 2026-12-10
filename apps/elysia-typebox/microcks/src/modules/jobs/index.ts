import { Elysia, t } from 'elysia'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    Counter: CounterSchema,
    ImportJob: ImportJobSchema,
    Metadata: MetadataSchema,
    SecretRef: SecretRefSchema,
    ServiceRef: ServiceRefSchema,
  })
  .get('/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.GetImportJobsQuery,
    response: { 200: JobsModel.GetImportJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'Get ImportJobs',
      description: 'Retrieve a list of ImportJobs',
      operationId: 'GetImportJobs',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .post('/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportJob',
    response: { 201: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Create ImportJob',
      description: 'Create a new ImportJob',
      operationId: 'CreateImportJob',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobsByIdParams,
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Get ImportJob',
      description: 'Retrieve an ImportJob using its identifier',
      operationId: 'getJobsById',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .post('/jobs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.postJobsByIdParams,
    body: 'ImportJob',
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Update ImportJob',
      description: 'Update an ImportJob',
      operationId: 'postJobsById',
    },
  })
  .delete('/jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.DeleteImportJobParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'Delete ImportJob',
      description: 'Delete an ImportJob',
      operationId: 'DeleteImportJob',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
  .put('/jobs/:id/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.ActivateImportJobParams,
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Activate an ImportJob',
      description: 'Make an ImportJob active, so that it is executed',
      operationId: 'ActivateImportJob',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .put('/jobs/:id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.StartImportJobParams,
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Start an ImportJob',
      description: 'Starting an ImportJob forces it to immediatly import mock definitions',
      operationId: 'StartImportJob',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .put('/jobs/:id/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.StopImportJobParams,
    response: { 200: 'ImportJob' },
    detail: {
      tags: ['job'],
      summary: 'Stop an ImportJob',
      description:
        "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
      operationId: 'StopImportJob',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/jobs/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Counter' },
    detail: {
      tags: ['job'],
      summary: 'Get the ImportJobs counter',
      operationId: 'GetImportJobCounter',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
