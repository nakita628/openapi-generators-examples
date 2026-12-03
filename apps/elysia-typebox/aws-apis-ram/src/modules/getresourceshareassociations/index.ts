import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetResourceShareAssociationsResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceShareAssociationSchema,
  ResourceShareAssociationListSchema,
  ResourceShareAssociationStatusSchema,
  ResourceShareAssociationTypeSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { GetresourceshareassociationsModel } from './model'

export const getresourceshareassociations = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetResourceShareAssociationsResponse: GetResourceShareAssociationsResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceShareAssociation: ResourceShareAssociationSchema,
    ResourceShareAssociationList: ResourceShareAssociationListSchema,
    ResourceShareAssociationStatus: ResourceShareAssociationStatusSchema,
    ResourceShareAssociationType: ResourceShareAssociationTypeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/getresourceshareassociations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetresourceshareassociationsModel.GetResourceShareAssociationsQuery,
    headers: GetresourceshareassociationsModel.GetResourceShareAssociationsHeaders,
    body: GetresourceshareassociationsModel.GetResourceShareAssociationsBody,
    response: {
      200: 'GetResourceShareAssociationsResponse',
      480: 'UnknownResourceException',
      481: 'MalformedArnException',
      482: 'InvalidNextTokenException',
      483: 'InvalidParameterException',
      484: 'OperationNotPermittedException',
      485: 'ServerInternalException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the lists of resources and principals that associated for resource shares that you own.',
      operationId: 'GetResourceShareAssociations',
    },
  })
