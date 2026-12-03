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
import { PredictModel } from './model'

export const predict = new Elysia()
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
  .get('/predict', ({ query }) => { throw new Error('Not implemented') }, {
    query: PredictModel.TransformInput4Query,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformInput4' },
  })
  .post('/predict', ({ body }) => { throw new Error('Not implemented') }, {
    body: PredictModel.TransformInput3Body,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformInput3' },
  })
