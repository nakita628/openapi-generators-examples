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
import { TransformInputModel } from './model'

export const transformInput = new Elysia()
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
  .get('/transform-input', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransformInputModel.TransformInput2Query,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformInput2' },
  })
  .post('/transform-input', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransformInputModel.TransformInputBody,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformInput' },
  })
