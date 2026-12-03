import { Elysia } from 'elysia'
import {
  ErrorSchema,
  LocationUpdateContentSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { LocationModel } from './model'

export const location = new Elysia()
  .model({
    Error: ErrorSchema,
    LocationUpdateContent: LocationUpdateContentSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/location', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LocationUpdateContent',
    response: { 200: 'OperationStatus', 404: 'Error' },
    detail: {
      tags: ['User'],
      summary:
        "Log user's current location. This data is used in our Intelligent Project Manager for various data analysis, including project prioritization for vendors and account validation.",
      operationId: 'logLocation',
    },
  })
