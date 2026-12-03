import { Elysia, t } from 'elysia'
import {
  ApiStageSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  DoubleSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  ListOfApiStageSchema,
  ListOfLongSchema,
  ListOfUsageSchema,
  ListOfUsagePlanSchema,
  ListOfUsagePlanKeySchema,
  LongSchema,
  MapOfApiStageThrottleSettingsSchema,
  MapOfKeyUsagesSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  QuotaPeriodTypeSchema,
  QuotaSettingsSchema,
  StringSchema,
  ThrottleSettingsSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
  UsageSchema,
  UsagePlanSchema,
  UsagePlanKeySchema,
  UsagePlanKeysSchema,
  UsagePlansSchema,
} from '../../components/schemas'
import { UsageplansModel } from './model'

export const usageplans = new Elysia()
  .model({
    ApiStage: ApiStageSchema,
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Double: DoubleSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfApiStage: ListOfApiStageSchema,
    ListOfLong: ListOfLongSchema,
    ListOfUsage: ListOfUsageSchema,
    ListOfUsagePlan: ListOfUsagePlanSchema,
    ListOfUsagePlanKey: ListOfUsagePlanKeySchema,
    Long: LongSchema,
    MapOfApiStageThrottleSettings: MapOfApiStageThrottleSettingsSchema,
    MapOfKeyUsages: MapOfKeyUsagesSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    QuotaPeriodType: QuotaPeriodTypeSchema,
    QuotaSettings: QuotaSettingsSchema,
    String: StringSchema,
    ThrottleSettings: ThrottleSettingsSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    Usage: UsageSchema,
    UsagePlan: UsagePlanSchema,
    UsagePlanKey: UsagePlanKeySchema,
    UsagePlanKeys: UsagePlanKeysSchema,
    UsagePlans: UsagePlansSchema,
  })
  .get('/usageplans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UsageplansModel.GetUsagePlansQuery,
    headers: UsageplansModel.GetUsagePlansHeaders,
    response: {
      200: 'UsagePlans',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: "Gets all the usage plans of the caller's account.",
      operationId: 'GetUsagePlans',
    },
  })
  .post('/usageplans', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsageplansModel.CreateUsagePlanHeaders,
    body: UsageplansModel.CreateUsagePlanBody,
    response: {
      201: 'UsagePlan',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. ',
      operationId: 'CreateUsagePlan',
    },
  })
  .get('/usageplans/:usageplanId/keys', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.GetUsagePlanKeysParams,
    query: UsageplansModel.GetUsagePlanKeysQuery,
    headers: UsageplansModel.GetUsagePlanKeysHeaders,
    response: {
      200: 'UsagePlanKeys',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Gets all the usage plan keys representing the API keys added to a specified usage plan.',
      operationId: 'GetUsagePlanKeys',
    },
  })
  .post('/usageplans/:usageplanId/keys', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.CreateUsagePlanKeyParams,
    headers: UsageplansModel.CreateUsagePlanKeyHeaders,
    body: UsageplansModel.CreateUsagePlanKeyBody,
    response: {
      201: 'UsagePlanKey',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a usage plan key for adding an existing API key to a usage plan.',
      operationId: 'CreateUsagePlanKey',
    },
  })
  .get('/usageplans/:usageplanId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.GetUsagePlanParams,
    headers: UsageplansModel.GetUsagePlanHeaders,
    response: {
      200: 'UsagePlan',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a usage plan of a given plan identifier.',
      operationId: 'GetUsagePlan',
    },
  })
  .delete('/usageplans/:usageplanId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.DeleteUsagePlanParams,
    headers: UsageplansModel.DeleteUsagePlanHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes a usage plan of a given plan Id.',
      operationId: 'DeleteUsagePlan',
    },
  })
  .patch('/usageplans/:usageplanId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.UpdateUsagePlanParams,
    headers: UsageplansModel.UpdateUsagePlanHeaders,
    body: UsageplansModel.UpdateUsagePlanBody,
    response: {
      200: 'UsagePlan',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates a usage plan of a given plan Id.',
      operationId: 'UpdateUsagePlan',
    },
  })
  .get('/usageplans/:usageplanId/keys/:keyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.GetUsagePlanKeyParams,
    headers: UsageplansModel.GetUsagePlanKeyHeaders,
    response: {
      200: 'UsagePlanKey',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets a usage plan key of a given key identifier.',
      operationId: 'GetUsagePlanKey',
    },
  })
  .delete('/usageplans/:usageplanId/keys/:keyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.DeleteUsagePlanKeyParams,
    headers: UsageplansModel.DeleteUsagePlanKeyHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a usage plan key and remove the underlying API key from the associated usage plan.',
      operationId: 'DeleteUsagePlanKey',
    },
  })
  .get('/usageplans/:usageplanId/usage#startDate&endDate', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.GetUsageParams,
    query: UsageplansModel.GetUsageQuery,
    headers: UsageplansModel.GetUsageHeaders,
    response: {
      200: 'Usage',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets the usage data of a usage plan in a specified time interval.',
      operationId: 'GetUsage',
    },
  })
  .patch('/usageplans/:usageplanId/keys/:keyId/usage', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UsageplansModel.UpdateUsageParams,
    headers: UsageplansModel.UpdateUsageHeaders,
    body: UsageplansModel.UpdateUsageBody,
    response: {
      200: 'Usage',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
      operationId: 'UpdateUsage',
    },
  })
