import { Elysia } from 'elysia'
import {
  AnalystDataSchema,
  AnalystDataAuthorsSchema,
  AnalystNoteSchema,
  AnalystNoteLanguageSchema,
  AnalystNoteNoteSchema,
  AnalystNoteOpinionSchema,
  AnalystObjectTypeSchema,
  AnalystOpinionSchema,
  AnalystRelationshipSchema,
  ApiErrorSchema,
  DistributionLevelIdSchema,
  IsLockedSchema,
  MinimalAnalystDataSchema,
  MinimalAnalystDataEmptySchema,
  NotFoundApiErrorSchema,
  OrganisationNameSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { AnalystdataModel } from './model'

export const analystdata = new Elysia()
  .model({
    AnalystData: AnalystDataSchema,
    AnalystDataAuthors: AnalystDataAuthorsSchema,
    AnalystNote: AnalystNoteSchema,
    AnalystNoteLanguage: AnalystNoteLanguageSchema,
    AnalystNoteNote: AnalystNoteNoteSchema,
    AnalystNoteOpinion: AnalystNoteOpinionSchema,
    AnalystObjectType: AnalystObjectTypeSchema,
    AnalystOpinion: AnalystOpinionSchema,
    AnalystRelationship: AnalystRelationshipSchema,
    ApiError: ApiErrorSchema,
    DistributionLevelId: DistributionLevelIdSchema,
    IsLocked: IsLockedSchema,
    MinimalAnalystData: MinimalAnalystDataSchema,
    MinimalAnalystDataEmpty: MinimalAnalystDataEmptySchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    OrganisationName: OrganisationNameSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .post(
    '/analystData/add/:analystType/:analystObjectUUID/:analystObjectType',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: AnalystdataModel.addAnalystDataParams,
      body: AnalystdataModel.addAnalystDataBody,
      response: {
        200: AnalystdataModel.addAnalystDataResponse200,
        403: 'UnauthorizedApiError',
        default: 'ApiError',
      },
      detail: {
        tags: ['Analyst Data'],
        summary: 'Add analyst data',
        operationId: 'addAnalystData',
      },
    },
  )
  .post('/analystData/edit/:analystType/:analystDataID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnalystdataModel.editAnalystDataParams,
    body: AnalystdataModel.editAnalystDataBody,
    response: {
      200: AnalystdataModel.editAnalystDataResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Analyst Data'],
      summary: 'Edit analyst data',
      operationId: 'editAnalystData',
    },
  })
  .delete('/analystData/delete/:analystType/:analystDataID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalystdataModel.deleteAnalystDataParams,
    response: {
      200: AnalystdataModel.deleteAnalystDataResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Analyst Data'],
      summary: 'Delete Analyst data',
      operationId: 'deleteAnalystData',
    },
  })
  .get('/analystData/index/:analystType', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalystdataModel.indexAnalystDataParams,
    response: {
      200: AnalystdataModel.indexAnalystDataResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Analyst Data'],
      summary: 'List Analyst data',
      operationId: 'indexAnalystData',
    },
  })
  .get('/analystData/view/:analystType/:analystDataID', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalystdataModel.getAnalystDataByIdParams,
    response: {
      200: AnalystdataModel.getAnalystDataByIdResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Analyst Data'],
      summary: 'Get Analyst Data by ID',
      operationId: 'getAnalystDataById',
    },
  })
  .post('/analystData/indexMinimal', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnalystdataModel.indexMinimalAnalystDataBody,
    response: {
      200: AnalystdataModel.indexMinimalAnalystDataResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Analyst Data'],
      summary: 'List minimal Analyst data',
      operationId: 'indexMinimalAnalystData',
    },
  })
