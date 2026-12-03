import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FileSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  ItemsSchema,
  MetadataQuerySchema,
  MetadataQueryResultsSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { MetadataQueriesModel } from './model'

export const metadataQueries = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Items: ItemsSchema,
    MetadataQuery: MetadataQuerySchema,
    MetadataQueryResults: MetadataQueryResultsSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .post('/metadata_queries/execute_read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MetadataQuery',
    response: {
      200: 'MetadataQueryResults',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Search'],
      summary: 'Query files/folders by metadata',
      description:
        'Create a search using SQL-like syntax to return items that match specific\nmetadata.\n\nBy default, this endpoint returns only the most basic info about the items for\nwhich the query matches. To get additional fields for each item, including any\nof the metadata, use the `fields` attribute in the query.',
      operationId: 'post_metadata_queries_execute_read',
    },
  })
