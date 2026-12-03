import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ConnectorAuthenticationExceptionSchema,
  ConnectorEntitySchema,
  ConnectorEntityListSchema,
  ConnectorEntityMapSchema,
  ConnectorServerExceptionSchema,
  InternalServerExceptionSchema,
  LabelSchema,
  ListConnectorEntitiesResponseSchema,
  NameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListConnectorEntitiesModel } from './model'

export const listConnectorEntities = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConnectorAuthenticationException: ConnectorAuthenticationExceptionSchema,
    ConnectorEntity: ConnectorEntitySchema,
    ConnectorEntityList: ConnectorEntityListSchema,
    ConnectorEntityMap: ConnectorEntityMapSchema,
    ConnectorServerException: ConnectorServerExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    Label: LabelSchema,
    ListConnectorEntitiesResponse: ListConnectorEntitiesResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/list-connector-entities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ListConnectorEntitiesModel.ListConnectorEntitiesHeaders,
    body: ListConnectorEntitiesModel.ListConnectorEntitiesBody,
    response: {
      200: 'ListConnectorEntitiesResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'ConnectorAuthenticationException',
      483: 'ConnectorServerException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        ' Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for <i>Account</i> and <i>Opportunity</i> entities, or query ServiceNow for the <i>Incident</i> entity. ',
      operationId: 'ListConnectorEntities',
    },
  })
