import { Elysia } from 'elysia'
import {
  AnyValueSchema,
  DefaultDataSchema,
  MetaSchema,
  MetricSchema,
  MetricTypeSchema,
  SeldonMessageSchema,
  SeldonMessageListSchema,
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
import { AggregateModel } from './model'

export const aggregate = new Elysia()
  .model({
    AnyValue: AnyValueSchema,
    DefaultData: DefaultDataSchema,
    Meta: MetaSchema,
    Metric: MetricSchema,
    MetricType: MetricTypeSchema,
    SeldonMessage: SeldonMessageSchema,
    SeldonMessageList: SeldonMessageListSchema,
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
  .get('/aggregate', ({ query }) => { throw new Error('Not implemented') }, {
    query: AggregateModel.AggregateQuery,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'Aggregate' },
  })
  .post('/aggregate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AggregateModel.Aggregate2Body,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'Aggregate2' },
  })
