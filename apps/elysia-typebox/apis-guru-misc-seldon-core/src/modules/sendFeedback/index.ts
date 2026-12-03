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
import { SendFeedbackModel } from './model'

export const sendFeedback = new Elysia()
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
  .get('/send-feedback', ({ query }) => { throw new Error('Not implemented') }, {
    query: SendFeedbackModel.SendFeedback2Query,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'SendFeedback2' },
  })
  .post('/send-feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: SendFeedbackModel.SendFeedbackBody,
    response: { 200: 'SeldonMessage' },
    detail: { tags: ['Internal'], operationId: 'SendFeedback' },
  })
