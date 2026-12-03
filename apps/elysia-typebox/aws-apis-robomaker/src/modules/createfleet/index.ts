import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateFleetResponseSchema,
  CreatedAtSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CreatefleetModel } from './model'

export const createfleet = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateFleetResponse: CreateFleetResponseSchema,
    CreatedAt: CreatedAtSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/createFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatefleetModel.CreateFleetHeaders,
    body: CreatefleetModel.CreateFleetBody,
    response: {
      200: 'CreateFleetResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a fleet, a logical group of robots running the same robot application.</p> <important> <p>This API is no longer supported and will throw an error if used.</p> </important>',
      operationId: 'CreateFleet',
    },
  })
