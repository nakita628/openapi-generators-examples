import { Elysia } from 'elysia'
import {
  CreateHumanTaskUiRequestSchema,
  CreateHumanTaskUiResponseSchema,
  HumanTaskUiArnSchema,
  HumanTaskUiNameSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TemplateContentSchema,
  UiTemplateSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatehumantaskuiModel } from './model'

export const xAmzTargetSagemakerCreatehumantaskui = new Elysia()
  .model({
    CreateHumanTaskUiRequest: CreateHumanTaskUiRequestSchema,
    CreateHumanTaskUiResponse: CreateHumanTaskUiResponseSchema,
    HumanTaskUiArn: HumanTaskUiArnSchema,
    HumanTaskUiName: HumanTaskUiNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TemplateContent: TemplateContentSchema,
    UiTemplate: UiTemplateSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateHumanTaskUi', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatehumantaskuiModel.CreateHumanTaskUiHeaders,
    body: 'CreateHumanTaskUiRequest',
    response: {
      200: 'CreateHumanTaskUiResponse',
      480: 'ResourceLimitExceeded',
      481: 'ResourceInUse',
    },
    detail: {
      tags: [],
      description:
        'Defines the settings you will use for the human review workflow user interface. Reviewers will see a three-panel interface with an instruction area, the item to review, and an input area.',
      operationId: 'CreateHumanTaskUi',
    },
  })
