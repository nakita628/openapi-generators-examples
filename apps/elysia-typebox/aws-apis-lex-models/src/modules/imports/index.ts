import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  GetImportResponseSchema,
  ImportStatusSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  MergeStrategySchema,
  NameSchema,
  NotFoundExceptionSchema,
  ResourceTypeSchema,
  StartImportResponseSchema,
  StringSchema,
  StringListSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
} from '../../components/schemas'
import { ImportsModel } from './model'

export const imports = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    GetImportResponse: GetImportResponseSchema,
    ImportStatus: ImportStatusSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MergeStrategy: MergeStrategySchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    StartImportResponse: StartImportResponseSchema,
    String: StringSchema,
    StringList: StringListSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
  })
  .get('/imports/:importId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ImportsModel.GetImportParams,
    headers: ImportsModel.GetImportHeaders,
    response: {
      200: 'GetImportResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about an import job started with the <code>StartImport</code> operation.',
      operationId: 'GetImport',
    },
  })
  .post('/imports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportsModel.StartImportHeaders,
    body: ImportsModel.StartImportBody,
    response: {
      201: 'StartImportResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Starts a job to import a resource to Amazon Lex.',
      operationId: 'StartImport',
    },
  })
