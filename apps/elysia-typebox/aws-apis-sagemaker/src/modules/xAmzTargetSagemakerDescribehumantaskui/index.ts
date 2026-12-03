import { Elysia } from 'elysia'
import {
  DescribeHumanTaskUiRequestSchema,
  DescribeHumanTaskUiResponseSchema,
  HumanTaskUiArnSchema,
  HumanTaskUiNameSchema,
  HumanTaskUiStatusSchema,
  ResourceNotFoundSchema,
  TemplateContentSha256Schema,
  TemplateUrlSchema,
  TimestampSchema,
  UiTemplateInfoSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribehumantaskuiModel } from './model'

export const xAmzTargetSagemakerDescribehumantaskui = new Elysia()
  .model({
    DescribeHumanTaskUiRequest: DescribeHumanTaskUiRequestSchema,
    DescribeHumanTaskUiResponse: DescribeHumanTaskUiResponseSchema,
    HumanTaskUiArn: HumanTaskUiArnSchema,
    HumanTaskUiName: HumanTaskUiNameSchema,
    HumanTaskUiStatus: HumanTaskUiStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TemplateContentSha256: TemplateContentSha256Schema,
    TemplateUrl: TemplateUrlSchema,
    Timestamp: TimestampSchema,
    UiTemplateInfo: UiTemplateInfoSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeHumanTaskUi', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribehumantaskuiModel.DescribeHumanTaskUiHeaders,
    body: 'DescribeHumanTaskUiRequest',
    response: { 200: 'DescribeHumanTaskUiResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Returns information about the requested human task user interface (worker task template).',
      operationId: 'DescribeHumanTaskUi',
    },
  })
