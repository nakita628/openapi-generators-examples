import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  GenericStringSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ListWorldTemplatesResponseSchema,
  PaginationTokenSchema,
  TemplateNameSchema,
  TemplateSummariesSchema,
  TemplateSummarySchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ListworldtemplatesModel } from './model'

export const listworldtemplates = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    GenericString: GenericStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ListWorldTemplatesResponse: ListWorldTemplatesResponseSchema,
    PaginationToken: PaginationTokenSchema,
    TemplateName: TemplateNameSchema,
    TemplateSummaries: TemplateSummariesSchema,
    TemplateSummary: TemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/listWorldTemplates', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListworldtemplatesModel.ListWorldTemplatesQuery,
    headers: ListworldtemplatesModel.ListWorldTemplatesHeaders,
    body: ListworldtemplatesModel.ListWorldTemplatesBody,
    response: {
      200: 'ListWorldTemplatesResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: { tags: [], description: 'Lists world templates.', operationId: 'ListWorldTemplates' },
  })
