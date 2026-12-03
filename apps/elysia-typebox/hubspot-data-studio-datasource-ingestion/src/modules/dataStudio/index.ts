import { Elysia, t } from 'elysia'
import {
  BodyPartSchema,
  ContentDispositionSchema,
  DataSourceGetResponseSchema,
  DataSourceUpdateResponseSchema,
  FileColumnSchema,
  FormDataBodyPartSchema,
  FormDataContentDispositionSchema,
  MediaTypeSchema,
  MultiPartSchema,
  ParameterizedHeaderSchema,
} from '../../components/schemas'
import { DataStudioModel } from './model'

export const dataStudio = new Elysia()
  .model({
    BodyPart: BodyPartSchema,
    ContentDisposition: ContentDispositionSchema,
    DataSourceGetResponse: DataSourceGetResponseSchema,
    DataSourceUpdateResponse: DataSourceUpdateResponseSchema,
    FileColumn: FileColumnSchema,
    FormDataBodyPart: FormDataBodyPartSchema,
    FormDataContentDisposition: FormDataContentDispositionSchema,
    MediaType: MediaTypeSchema,
    MultiPart: MultiPartSchema,
    ParameterizedHeader: ParameterizedHeaderSchema,
  })
  .post('/data-studio/data-source/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: DataStudioModel.postDataStudioDataSource202609DataStudioDataSource202609Body,
    response: { default: t.Void() },
    detail: {
      tags: ['Advanced'],
      operationId: 'post-/data-studio/data-source/2026-09_/data-studio/data-source/2026-09',
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    },
  })
  .get('/data-studio/data-source/2026-09/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DataStudioModel.getDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams,
    response: { 200: 'DataSourceGetResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      operationId:
        'get-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      security: [
        { oauth2: ['data_integration.data_source.file.read'] },
        { private_apps: ['data_integration.data_source.file.read'] },
      ],
    },
  })
  .put('/data-studio/data-source/2026-09/:datasourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      DataStudioModel.putDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams,
    body: DataStudioModel.putDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdBody,
    response: { 200: 'DataSourceUpdateResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      operationId:
        'put-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    },
  })
  .delete('/data-studio/data-source/2026-09/:datasourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DataStudioModel.deleteDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Basic'],
      operationId:
        'delete-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    },
  })
