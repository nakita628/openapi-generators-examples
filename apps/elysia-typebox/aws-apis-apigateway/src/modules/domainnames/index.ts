import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  BasePathMappingSchema,
  BasePathMappingsSchema,
  ConflictExceptionSchema,
  DomainNameSchema,
  DomainNameStatusSchema,
  DomainNamesSchema,
  EndpointConfigurationSchema,
  EndpointTypeSchema,
  LimitExceededExceptionSchema,
  ListOfBasePathMappingSchema,
  ListOfDomainNameSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  MapOfStringToStringSchema,
  MutualTlsAuthenticationSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  SecurityPolicySchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DomainnamesModel } from './model'

export const domainnames = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BasePathMapping: BasePathMappingSchema,
    BasePathMappings: BasePathMappingsSchema,
    ConflictException: ConflictExceptionSchema,
    DomainName: DomainNameSchema,
    DomainNameStatus: DomainNameStatusSchema,
    DomainNames: DomainNamesSchema,
    EndpointConfiguration: EndpointConfigurationSchema,
    EndpointType: EndpointTypeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfBasePathMapping: ListOfBasePathMappingSchema,
    ListOfDomainName: ListOfDomainNameSchema,
    ListOfEndpointType: ListOfEndpointTypeSchema,
    ListOfString: ListOfStringSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    MutualTlsAuthentication: MutualTlsAuthenticationSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    SecurityPolicy: SecurityPolicySchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/domainnames/:domain_name/basepathmappings', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.GetBasePathMappingsParams,
    query: DomainnamesModel.GetBasePathMappingsQuery,
    headers: DomainnamesModel.GetBasePathMappingsHeaders,
    response: {
      200: 'BasePathMappings',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Represents a collection of BasePathMapping resources.',
      operationId: 'GetBasePathMappings',
    },
  })
  .post('/domainnames/:domain_name/basepathmappings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.CreateBasePathMappingParams,
    headers: DomainnamesModel.CreateBasePathMappingHeaders,
    body: DomainnamesModel.CreateBasePathMappingBody,
    response: {
      201: 'BasePathMapping',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new BasePathMapping resource.',
      operationId: 'CreateBasePathMapping',
    },
  })
  .get('/domainnames', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DomainnamesModel.GetDomainNamesQuery,
    headers: DomainnamesModel.GetDomainNamesHeaders,
    response: {
      200: 'DomainNames',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Represents a collection of DomainName resources.',
      operationId: 'GetDomainNames',
    },
  })
  .post('/domainnames', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DomainnamesModel.CreateDomainNameHeaders,
    body: DomainnamesModel.CreateDomainNameBody,
    response: {
      201: 'DomainName',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Creates a new domain name.',
      operationId: 'CreateDomainName',
    },
  })
  .get('/domainnames/:domain_name/basepathmappings/:base_path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.GetBasePathMappingParams,
    headers: DomainnamesModel.GetBasePathMappingHeaders,
    response: {
      200: 'BasePathMapping',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Describe a BasePathMapping resource.',
      operationId: 'GetBasePathMapping',
    },
  })
  .delete('/domainnames/:domain_name/basepathmappings/:base_path', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.DeleteBasePathMappingParams,
    headers: DomainnamesModel.DeleteBasePathMappingHeaders,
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
      description: 'Deletes the BasePathMapping resource.',
      operationId: 'DeleteBasePathMapping',
    },
  })
  .patch(
    '/domainnames/:domain_name/basepathmappings/:base_path',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: DomainnamesModel.UpdateBasePathMappingParams,
      headers: DomainnamesModel.UpdateBasePathMappingHeaders,
      body: DomainnamesModel.UpdateBasePathMappingBody,
      response: {
        200: 'BasePathMapping',
        480: 'BadRequestException',
        481: 'ConflictException',
        482: 'LimitExceededException',
        483: 'NotFoundException',
        484: 'UnauthorizedException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description: 'Changes information about the BasePathMapping resource.',
        operationId: 'UpdateBasePathMapping',
      },
    },
  )
  .get('/domainnames/:domain_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.GetDomainNameParams,
    headers: DomainnamesModel.GetDomainNameHeaders,
    response: {
      200: 'DomainName',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Represents a domain name that is contained in a simpler, more intuitive URL that can be called.',
      operationId: 'GetDomainName',
    },
  })
  .delete('/domainnames/:domain_name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.DeleteDomainNameParams,
    headers: DomainnamesModel.DeleteDomainNameHeaders,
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
      description: 'Deletes the DomainName resource.',
      operationId: 'DeleteDomainName',
    },
  })
  .patch('/domainnames/:domain_name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DomainnamesModel.UpdateDomainNameParams,
    headers: DomainnamesModel.UpdateDomainNameHeaders,
    body: DomainnamesModel.UpdateDomainNameBody,
    response: {
      200: 'DomainName',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about the DomainName resource.',
      operationId: 'UpdateDomainName',
    },
  })
