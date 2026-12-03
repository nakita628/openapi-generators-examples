import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BooleanSchema,
  ListOfSdkConfigurationPropertySchema,
  ListOfSdkTypeSchema,
  NotFoundExceptionSchema,
  SdkConfigurationPropertySchema,
  SdkTypeSchema,
  SdkTypesSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { SdktypesModel } from './model'

export const sdktypes = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    ListOfSdkConfigurationProperty: ListOfSdkConfigurationPropertySchema,
    ListOfSdkType: ListOfSdkTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    SdkConfigurationProperty: SdkConfigurationPropertySchema,
    SdkType: SdkTypeSchema,
    SdkTypes: SdkTypesSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/sdktypes/:sdktype_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SdktypesModel.GetSdkTypeParams,
    headers: SdktypesModel.GetSdkTypeHeaders,
    response: {
      200: 'SdkType',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets an SDK type.', operationId: 'GetSdkType' },
  })
  .get('/sdktypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SdktypesModel.GetSdkTypesQuery,
    headers: SdktypesModel.GetSdkTypesHeaders,
    response: {
      200: 'SdkTypes',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Gets SDK types', operationId: 'GetSdkTypes' },
  })
