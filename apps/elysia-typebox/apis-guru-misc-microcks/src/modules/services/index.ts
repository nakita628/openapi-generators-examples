import { Elysia, t } from 'elysia'
import {
  AbstractExchangeSchema,
  BindingSchema,
  CounterSchema,
  EventMessageSchema,
  ExchangeSchema,
  HeaderSchema,
  LabelsMapSchema,
  MessageArraySchema,
  MetadataSchema,
  OperationSchema,
  OperationOverrideDTOSchema,
  ParameterConstraintSchema,
  RequestSchema,
  RequestResponsePairSchema,
  ResponseSchema,
  ServiceSchema,
  ServiceViewSchema,
  StringArraySchema,
  UnidirectionalEventSchema,
} from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({
    AbstractExchange: AbstractExchangeSchema,
    Binding: BindingSchema,
    Counter: CounterSchema,
    EventMessage: EventMessageSchema,
    Exchange: ExchangeSchema,
    Header: HeaderSchema,
    LabelsMap: LabelsMapSchema,
    MessageArray: MessageArraySchema,
    Metadata: MetadataSchema,
    Operation: OperationSchema,
    OperationOverrideDTO: OperationOverrideDTOSchema,
    ParameterConstraint: ParameterConstraintSchema,
    Request: RequestSchema,
    RequestResponsePair: RequestResponsePairSchema,
    Response: ResponseSchema,
    Service: ServiceSchema,
    ServiceView: ServiceViewSchema,
    StringArray: StringArraySchema,
    UnidirectionalEvent: UnidirectionalEventSchema,
  })
  .get('/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.GetServicesQuery,
    response: { 200: 'Service' },
    detail: {
      tags: ['mock'],
      summary: 'Get Services and APIs',
      operationId: 'GetServices',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/services/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Counter' },
    detail: {
      tags: ['mock'],
      summary: 'Get the Services counter',
      operationId: 'GetServicesCounter',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/services/labels', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LabelsMap' },
    detail: {
      tags: ['mock'],
      summary: 'Get the already used labels for Services',
      operationId: 'GetServicesLabels',
      security: [{ 'jwt-bearer': ['admin'] }],
    },
  })
  .get('/services/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicesModel.SearchServicesQuery,
    response: { 200: ServicesModel.SearchServicesResponse200 },
    detail: {
      tags: ['mock'],
      summary: 'Search for Services and APIs',
      operationId: 'SearchServices',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .get('/services/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.GetServiceParams,
    query: ServicesModel.GetServiceQuery,
    response: { 200: ServicesModel.GetServiceResponse200 },
    detail: {
      tags: ['mock'],
      summary: 'Get Service',
      operationId: 'GetService',
      security: [{ 'jwt-bearer': ['user'] }],
    },
  })
  .delete('/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.DeleteServiceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mock'],
      summary: 'Delete Service',
      description: 'Delete a Service',
      operationId: 'DeleteService',
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
    },
  })
  .put('/services/:id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.UpdateServiceMetadataParams,
    body: 'Metadata',
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['mock'],
      summary: 'Update Service Metadata',
      operationId: 'UpdateServiceMetadata',
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
    },
  })
  .put('/services/:id/operation', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServicesModel.OverrideServiceOperationParams,
    query: ServicesModel.OverrideServiceOperationQuery,
    body: 'OperationOverrideDTO',
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['mock'],
      summary: 'Override Service Operation',
      operationId: 'OverrideServiceOperation',
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
    },
  })
