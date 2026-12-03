import { Elysia, t } from 'elysia'
import {
  CreateLibraryDtoSchema,
  LibraryResponseDtoSchema,
  LibraryStatsResponseDtoSchema,
  UpdateLibraryDtoSchema,
  ValidateLibraryDtoSchema,
  ValidateLibraryImportPathResponseDtoSchema,
  ValidateLibraryResponseDtoSchema,
} from '../../components/schemas'
import { LibrariesModel } from './model'

export const libraries = new Elysia()
  .model({
    CreateLibraryDto: CreateLibraryDtoSchema,
    LibraryResponseDto: LibraryResponseDtoSchema,
    LibraryStatsResponseDto: LibraryStatsResponseDtoSchema,
    UpdateLibraryDto: UpdateLibraryDtoSchema,
    ValidateLibraryDto: ValidateLibraryDtoSchema,
    ValidateLibraryImportPathResponseDto: ValidateLibraryImportPathResponseDtoSchema,
    ValidateLibraryResponseDto: ValidateLibraryResponseDtoSchema,
  })
  .get('/libraries', () => { throw new Error('Not implemented') }, {
    response: { 200: LibrariesModel.getAllLibrariesResponse200 },
    detail: {
      tags: ['Libraries'],
      summary: 'Retrieve libraries',
      description: 'Retrieve a list of external libraries.',
      operationId: 'getAllLibraries',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/libraries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateLibraryDto',
    response: { 201: 'LibraryResponseDto' },
    detail: {
      tags: ['Libraries'],
      summary: 'Create a library',
      description: 'Create a new external library.',
      operationId: 'createLibrary',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/libraries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.getLibraryParams,
    response: { 200: 'LibraryResponseDto' },
    detail: {
      tags: ['Libraries'],
      summary: 'Retrieve a library',
      description: 'Retrieve an external library by its ID.',
      operationId: 'getLibrary',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/libraries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.updateLibraryParams,
    body: 'UpdateLibraryDto',
    response: { 200: 'LibraryResponseDto' },
    detail: {
      tags: ['Libraries'],
      summary: 'Update a library',
      description: 'Update an existing external library.',
      operationId: 'updateLibrary',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/libraries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.deleteLibraryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Delete a library',
      description: 'Delete an external library by its ID.',
      operationId: 'deleteLibrary',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/libraries/:id/scan', ({ params }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.scanLibraryParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Libraries'],
      summary: 'Scan a library',
      description: 'Queue a scan for the external library to find and import new assets.',
      operationId: 'scanLibrary',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/libraries/:id/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.getLibraryStatisticsParams,
    response: { 200: 'LibraryStatsResponseDto' },
    detail: {
      tags: ['Libraries'],
      summary: 'Retrieve library statistics',
      description:
        'Retrieve statistics for a specific external library, including number of videos, images, and storage usage.',
      operationId: 'getLibraryStatistics',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/libraries/:id/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LibrariesModel.validateParams,
    body: 'ValidateLibraryDto',
    response: { 200: 'ValidateLibraryResponseDto' },
    detail: {
      tags: ['Libraries'],
      summary: 'Validate library settings',
      description: 'Validate the settings of an external library.',
      operationId: 'validate',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
