import { Elysia } from 'elysia'
import {
  AccountSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DoubleSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  ListOfStringSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  StringSchema,
  ThrottleSettingsSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Double: DoubleSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfString: ListOfStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    String: StringSchema,
    ThrottleSettings: ThrottleSettingsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/account', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.GetAccountHeaders,
    response: {
      200: 'Account',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the current Account resource.',
      operationId: 'GetAccount',
    },
  })
  .patch('/account', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.UpdateAccountHeaders,
    body: AccountModel.UpdateAccountBody,
    response: {
      200: 'Account',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about the current Account resource.',
      operationId: 'UpdateAccount',
    },
  })
