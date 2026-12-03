import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BranchNameSchema,
  CreateTimeSchema,
  DeleteWebhookResultSchema,
  DependentServiceFailureExceptionSchema,
  DescriptionSchema,
  GetWebhookResultSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UpdateTimeSchema,
  UpdateWebhookResultSchema,
  WebhookSchema,
  WebhookArnSchema,
  WebhookIdSchema,
  WebhookUrlSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BranchName: BranchNameSchema,
    CreateTime: CreateTimeSchema,
    DeleteWebhookResult: DeleteWebhookResultSchema,
    DependentServiceFailureException: DependentServiceFailureExceptionSchema,
    Description: DescriptionSchema,
    GetWebhookResult: GetWebhookResultSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateTime: UpdateTimeSchema,
    UpdateWebhookResult: UpdateWebhookResultSchema,
    Webhook: WebhookSchema,
    WebhookArn: WebhookArnSchema,
    WebhookId: WebhookIdSchema,
    WebhookUrl: WebhookUrlSchema,
  })
  .get('/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.GetWebhookParams,
    headers: WebhooksModel.GetWebhookHeaders,
    response: {
      200: 'GetWebhookResult',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: ' Returns the webhook information that corresponds to a specified webhook ID. ',
      operationId: 'GetWebhook',
    },
  })
  .post('/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.UpdateWebhookParams,
    headers: WebhooksModel.UpdateWebhookHeaders,
    body: WebhooksModel.UpdateWebhookBody,
    response: {
      200: 'UpdateWebhookResult',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'NotFoundException',
      483: 'InternalFailureException',
      484: 'DependentServiceFailureException',
    },
    detail: { tags: [], description: ' Updates a webhook. ', operationId: 'UpdateWebhook' },
  })
  .delete('/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.DeleteWebhookParams,
    headers: WebhooksModel.DeleteWebhookHeaders,
    response: {
      200: 'DeleteWebhookResult',
      480: 'BadRequestException',
      481: 'UnauthorizedException',
      482: 'InternalFailureException',
      483: 'NotFoundException',
      484: 'LimitExceededException',
    },
    detail: { tags: [], description: ' Deletes a webhook. ', operationId: 'DeleteWebhook' },
  })
