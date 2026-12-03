import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnsSchema,
  BatchDeleteWorldsResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { BatchdeleteworldsModel } from './model'

export const batchdeleteworlds = new Elysia()
  .model({
    Arn: ArnSchema,
    Arns: ArnsSchema,
    BatchDeleteWorldsResponse: BatchDeleteWorldsResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/batchDeleteWorlds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchdeleteworldsModel.BatchDeleteWorldsHeaders,
    body: BatchdeleteworldsModel.BatchDeleteWorldsBody,
    response: {
      200: 'BatchDeleteWorldsResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes one or more worlds in a batch operation.',
      operationId: 'BatchDeleteWorlds',
    },
  })
