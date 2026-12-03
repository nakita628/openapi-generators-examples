import { Elysia } from 'elysia'
import {
  HumanTaskUiArnSchema,
  RenderUiTemplateRequestSchema,
  RenderUiTemplateResponseSchema,
  RenderableTaskSchema,
  RenderingErrorSchema,
  RenderingErrorListSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  StringSchema,
  TaskInputSchema,
  TemplateContentSchema,
  UiTemplateSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerRenderuitemplateModel } from './model'

export const xAmzTargetSagemakerRenderuitemplate = new Elysia()
  .model({
    HumanTaskUiArn: HumanTaskUiArnSchema,
    RenderUiTemplateRequest: RenderUiTemplateRequestSchema,
    RenderUiTemplateResponse: RenderUiTemplateResponseSchema,
    RenderableTask: RenderableTaskSchema,
    RenderingError: RenderingErrorSchema,
    RenderingErrorList: RenderingErrorListSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    String: StringSchema,
    TaskInput: TaskInputSchema,
    TemplateContent: TemplateContentSchema,
    UiTemplate: UiTemplateSchema,
  })
  .post('/#X-Amz-Target=SageMaker.RenderUiTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerRenderuitemplateModel.RenderUiTemplateHeaders,
    body: 'RenderUiTemplateRequest',
    response: { 200: 'RenderUiTemplateResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: "Renders the UI template so that you can preview the worker's experience. ",
      operationId: 'RenderUiTemplate',
    },
  })
