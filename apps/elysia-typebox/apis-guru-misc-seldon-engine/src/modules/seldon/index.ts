import { Elysia } from 'elysia'
import {
  AnyValueSchema,
  DefaultDataSchema,
  FeedbackSchema,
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
import { SeldonModel } from './model'

export const seldon = new Elysia()
  .model({
    AnyValue: AnyValueSchema,
    DefaultData: DefaultDataSchema,
    Feedback: FeedbackSchema,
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
  .post('/seldon/:namespace/:deployment/api/v1.0/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeldonModel.SendFeedbackParams,
    body: 'Feedback',
    response: { 200: 'SeldonMessage' },
    detail: {
      tags: ['External Ambassador API'],
      operationId: 'SendFeedback',
      security: [{ HTTPBearer: [] }],
    },
  })
  .post('/seldon/:namespace/:deployment/api/v1.0/predictions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SeldonModel.PredictParams,
    body: 'SeldonMessage',
    response: { 200: 'SeldonMessage' },
    detail: {
      tags: ['External Ambassador API'],
      operationId: 'Predict',
      security: [{ HTTPBearer: [] }],
    },
  })
