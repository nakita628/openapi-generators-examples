import { Elysia, t } from 'elysia'
import {
  BulkMappingJobSchema,
  BulkMappingJobResultSchema,
  FigiResultSchema,
  MappingJobSchema,
  MappingJobResultSchema,
  MappingJobResultFigiListSchema,
  MappingJobResultFigiNotFoundSchema,
  NullableDateIntervalSchema,
  NullableNumberIntervalSchema,
} from '../../components/schemas'
import { MappingModel } from './model'

export const mapping = new Elysia()
  .model({
    BulkMappingJob: BulkMappingJobSchema,
    BulkMappingJobResult: BulkMappingJobResultSchema,
    FigiResult: FigiResultSchema,
    MappingJob: MappingJobSchema,
    MappingJobResult: MappingJobResultSchema,
    MappingJobResultFigiList: MappingJobResultFigiListSchema,
    MappingJobResultFigiNotFound: MappingJobResultFigiNotFoundSchema,
    NullableDateInterval: NullableDateIntervalSchema,
    NullableNumberInterval: NullableNumberIntervalSchema,
  })
  .post('/mapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkMappingJob',
    response: {
      200: 'BulkMappingJobResult',
      400: t.Void(),
      401: t.Void(),
      406: t.Void(),
      413: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Allows mapping from third-party identifiers to FIGIs.',
      operationId: 'postMapping',
    },
  })
  .get('/mapping/values/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: MappingModel.getMappingValuesByKeyParams,
    response: { 200: MappingModel.getMappingValuesByKeyResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      description: 'Get values for enum-like fields.',
      operationId: 'getMappingValuesByKey',
    },
  })
