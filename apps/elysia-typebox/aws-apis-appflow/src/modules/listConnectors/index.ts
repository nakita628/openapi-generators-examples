import { Elysia } from 'elysia'
import {
  ApplicationTypeSchema,
  ConnectorDescriptionSchema,
  ConnectorDetailSchema,
  ConnectorLabelSchema,
  ConnectorListSchema,
  ConnectorModeSchema,
  ConnectorModeListSchema,
  ConnectorNameSchema,
  ConnectorOwnerSchema,
  ConnectorProvisioningTypeSchema,
  ConnectorTypeSchema,
  ConnectorVersionSchema,
  DateSchema,
  InternalServerExceptionSchema,
  ListConnectorsResponseSchema,
  NextTokenSchema,
  RegisteredBySchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListConnectorsModel } from './model'

export const listConnectors = new Elysia()
  .model({
    ApplicationType: ApplicationTypeSchema,
    ConnectorDescription: ConnectorDescriptionSchema,
    ConnectorDetail: ConnectorDetailSchema,
    ConnectorLabel: ConnectorLabelSchema,
    ConnectorList: ConnectorListSchema,
    ConnectorMode: ConnectorModeSchema,
    ConnectorModeList: ConnectorModeListSchema,
    ConnectorName: ConnectorNameSchema,
    ConnectorOwner: ConnectorOwnerSchema,
    ConnectorProvisioningType: ConnectorProvisioningTypeSchema,
    ConnectorType: ConnectorTypeSchema,
    ConnectorVersion: ConnectorVersionSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListConnectorsResponse: ListConnectorsResponseSchema,
    NextToken: NextTokenSchema,
    RegisteredBy: RegisteredBySchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/list-connectors', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListConnectorsModel.ListConnectorsQuery,
    headers: ListConnectorsModel.ListConnectorsHeaders,
    body: ListConnectorsModel.ListConnectorsBody,
    response: {
      200: 'ListConnectorsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. ',
      operationId: 'ListConnectors',
    },
  })
