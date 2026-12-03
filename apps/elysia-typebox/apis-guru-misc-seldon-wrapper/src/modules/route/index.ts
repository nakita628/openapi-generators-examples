import { Elysia } from 'elysia'
import {
  AnyValueSchema,
  DefaultDataSchema,
  MetaSchema,
  MetricSchema,
  MetricTypeSchema,
  SeldonMessageSchema,
  StatusSchema,
  StatusStatusFlagSchema,
  TensorSchema,
  TensorShapeProtoDimSchema,
  TensorflowDataTypeSchema,
  TensorflowResourceHandleProtoSchema,
  TensorflowTensorProtoSchema,
  TensorflowTensorShapeProtoSchema,
  TensorflowVariantTensorDataProtoSchema,
} from '../../components/schemas'
import { RouteModel } from './model'

export const route = new Elysia()
  .model({
    AnyValue: AnyValueSchema,
    DefaultData: DefaultDataSchema,
    Meta: MetaSchema,
    Metric: MetricSchema,
    MetricType: MetricTypeSchema,
    SeldonMessage: SeldonMessageSchema,
    Status: StatusSchema,
    StatusStatusFlag: StatusStatusFlagSchema,
    Tensor: TensorSchema,
    TensorShapeProtoDim: TensorShapeProtoDimSchema,
    TensorflowDataType: TensorflowDataTypeSchema,
    TensorflowResourceHandleProto: TensorflowResourceHandleProtoSchema,
    TensorflowTensorProto: TensorflowTensorProtoSchema,
    TensorflowTensorShapeProto: TensorflowTensorShapeProtoSchema,
    TensorflowVariantTensorDataProto: TensorflowVariantTensorDataProtoSchema,
  })
  .get('/route', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteModel.Route2Query,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'Route2' },
  })
  .post('/route', ({ body }) => { throw new Error('Not implemented') }, {
    body: RouteModel.RouteBody,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'Route' },
  })
