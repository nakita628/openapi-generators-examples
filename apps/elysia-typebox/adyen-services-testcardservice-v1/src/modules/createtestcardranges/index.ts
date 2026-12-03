import { Elysia } from 'elysia'
import {
  AvsAddressSchema,
  CreateTestCardRangesRequestSchema,
  CreateTestCardRangesResultSchema,
  ServiceErrorSchema,
  TestCardRangeSchema,
  TestCardRangeCreationResultSchema,
} from '../../components/schemas'
import { CreatetestcardrangesModel } from './model'

export const createtestcardranges = new Elysia()
  .model({
    AvsAddress: AvsAddressSchema,
    CreateTestCardRangesRequest: CreateTestCardRangesRequestSchema,
    CreateTestCardRangesResult: CreateTestCardRangesResultSchema,
    ServiceError: ServiceErrorSchema,
    TestCardRange: TestCardRangeSchema,
    TestCardRangeCreationResult: TestCardRangeCreationResultSchema,
  })
  .post('/createTestCardRanges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTestCardRangesRequest',
    response: {
      200: 'CreateTestCardRangesResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Creates one or more test card ranges.',
      description: 'Creates one or more test card ranges.',
      operationId: 'post-createTestCardRanges',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
