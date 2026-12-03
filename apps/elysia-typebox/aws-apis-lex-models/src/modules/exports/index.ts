import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ExportStatusSchema,
  ExportTypeSchema,
  GetExportResponseSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  NotFoundExceptionSchema,
  NumericalVersionSchema,
  ResourceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ExportStatus: ExportStatusSchema,
    ExportType: ExportTypeSchema,
    GetExportResponse: GetExportResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    NumericalVersion: NumericalVersionSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
  })
  .get('/exports/#name&version&resourceType&exportType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ExportsModel.GetExportQuery,
    headers: ExportsModel.GetExportHeaders,
    response: {
      200: 'GetExportResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Exports the contents of a Amazon Lex resource in a specified format. ',
      operationId: 'GetExport',
    },
  })
