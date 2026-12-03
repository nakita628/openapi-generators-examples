import { Hono } from 'hono'
import {
  postLibraryMediaUpdatedHandler,
  getLibraryMediaFoldersHandler,
  postLibraryMoviesAddedHandler,
  postLibraryMoviesUpdatedHandler,
  getLibraryPhysicalPathsHandler,
  getLibraryRefreshHandler,
  postLibrarySeriesAddedHandler,
  postLibrarySeriesUpdatedHandler,
  getLibraryVirtualFoldersHandler,
  postLibraryVirtualFoldersHandler,
  deleteLibraryVirtualFoldersHandler,
  postLibraryVirtualFoldersLibraryOptionsHandler,
  postLibraryVirtualFoldersNameHandler,
  postLibraryVirtualFoldersPathsHandler,
  deleteLibraryVirtualFoldersPathsHandler,
  postLibraryVirtualFoldersPathsUpdateHandler,
} from '../routes'

export const libraryHandler = new Hono()
  .post(
    '/Library/Media/Updated',
    postLibraryMediaUpdatedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Library/MediaFolders',
    getLibraryMediaFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/Movies/Added',
    postLibraryMoviesAddedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/Movies/Updated',
    postLibraryMoviesUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Library/PhysicalPaths',
    getLibraryPhysicalPathsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Library/Refresh',
    getLibraryRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/Series/Added',
    postLibrarySeriesAddedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/Series/Updated',
    postLibrarySeriesUpdatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Library/VirtualFolders',
    getLibraryVirtualFoldersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/VirtualFolders',
    postLibraryVirtualFoldersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Library/VirtualFolders',
    deleteLibraryVirtualFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/VirtualFolders/LibraryOptions',
    postLibraryVirtualFoldersLibraryOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/VirtualFolders/Name',
    postLibraryVirtualFoldersNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/VirtualFolders/Paths',
    postLibraryVirtualFoldersPathsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    deleteLibraryVirtualFoldersPathsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    postLibraryVirtualFoldersPathsUpdateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
