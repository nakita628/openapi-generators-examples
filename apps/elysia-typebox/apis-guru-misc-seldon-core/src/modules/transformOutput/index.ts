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
import { TransformOutputModel } from './model'

export const transformOutput = new Elysia()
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
  .get('/transform-output', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransformOutputModel.TransformOutput2Query,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformOutput2' },
  })
  .post('/transform-output', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransformOutputModel.TransformOutputBody,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'TransformOutput' },
  })
