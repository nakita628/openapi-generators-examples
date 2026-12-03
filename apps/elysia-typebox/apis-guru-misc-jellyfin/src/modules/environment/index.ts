import { Elysia, t } from 'elysia'
import {
  DefaultDirectoryBrowserInfoDtoSchema,
  FileSystemEntryInfoSchema,
  FileSystemEntryTypeSchema,
  ProblemDetailsSchema,
  ValidatePathDtoSchema,
} from '../../components/schemas'
import { EnvironmentModel } from './model'

export const environment = new Elysia()
  .model({
    DefaultDirectoryBrowserInfoDto: DefaultDirectoryBrowserInfoDtoSchema,
    FileSystemEntryInfo: FileSystemEntryInfoSchema,
    FileSystemEntryType: FileSystemEntryTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
    ValidatePathDto: ValidatePathDtoSchema,
  })
  .get('/Environment/DefaultDirectoryBrowser', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DefaultDirectoryBrowserInfoDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Environment'],
      summary: 'Get Default directory browser.',
      operationId: 'GetDefaultDirectoryBrowser',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Environment/DirectoryContents', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvironmentModel.GetDirectoryContentsQuery,
    response: {
      200: EnvironmentModel.GetDirectoryContentsResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Environment'],
      summary: 'Gets the contents of a given directory in the file system.',
      operationId: 'GetDirectoryContents',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Environment/Drives', () => { throw new Error('Not implemented') }, {
    response: { 200: EnvironmentModel.GetDrivesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Environment'],
      summary: "Gets available drives from the server's file system.",
      operationId: 'GetDrives',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Environment/NetworkShares', () => { throw new Error('Not implemented') }, {
    response: { 200: EnvironmentModel.GetNetworkSharesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Environment'],
      summary: 'Gets network paths.',
      operationId: 'GetNetworkShares',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Environment/ParentPath', ({ query }) => { throw new Error('Not implemented') }, {
    query: EnvironmentModel.GetParentPathQuery,
    response: { 200: EnvironmentModel.GetParentPathResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Environment'],
      summary: 'Gets the parent path of a given path.',
      operationId: 'GetParentPath',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Environment/ValidatePath', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidatePathDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Environment'],
      summary: 'Validates path.',
      operationId: 'ValidatePath',
      security: [{ CustomAuthentication: [] }],
    },
  })
