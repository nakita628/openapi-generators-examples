import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddVirtualFolderDtoSchema,
  MediaPathDtoSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
} from '../components'

export const libraryHandler = new Hono()
  .post(
    '/Library/Media/Updated',
    sValidator(
      'json',
      type(MediaUpdateInfoDtoSchema).array().describe('A list of updated media paths.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    sValidator(
      'query',
      type({
        'isHidden?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by folders that are marked hidden, or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    sValidator(
      'query',
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    sValidator(
      'query',
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .get('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/Series/Added',
    sValidator('query', type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    sValidator('query', type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/VirtualFolders', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      type({
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'collectionType?': type('string | null').describe('The type of the collection.'),
        'paths?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The paths of the virtual folder.'),
        ),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
      }),
    ),
    sValidator('json', AddVirtualFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      type({
        'name?': type('string | null').describe('The name of the folder.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/LibraryOptions',
    sValidator('json', UpdateLibraryOptionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Name',
    sValidator(
      'query',
      type({
        'name?': type('string | null').describe('The name of the virtual folder.'),
        'newName?': type('string | null').describe('The new name.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      type({
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
      }),
    ),
    sValidator('json', MediaPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      type({
        'name?': type('string | null').describe('The name of the library.'),
        'path?': type('string | null').describe('The path to remove.'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    sValidator(
      'query',
      type({ 'name?': type('string | null').describe('The name of the library.') }),
    ),
    sValidator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
