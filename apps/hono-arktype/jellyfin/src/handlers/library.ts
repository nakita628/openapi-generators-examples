import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddVirtualFolderDtoSchema,
  CollectionTypeOptionsSchema,
  MediaPathDtoSchema,
  MediaUpdateInfoDtoSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
} from '../components'

export const libraryHandler = new Hono()
  .post(
    '/Library/Media/Updated',
    sValidator('json', MediaUpdateInfoDtoSchema.describe('Media Update Info Dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    sValidator(
      'query',
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    sValidator('query', type({ 'tmdbId?': 'string', 'imdbId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    sValidator('query', type({ 'tmdbId?': 'string', 'imdbId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .post('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post('/Library/Series/Added', sValidator('query', type({ 'tvdbId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/Library/Series/Updated', sValidator('query', type({ 'tvdbId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/Library/VirtualFolders', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      type({
        'name?': type('string').and(/^(?:\S(?:.*\S)?)$/),
        'collectionType?': CollectionTypeOptionsSchema,
        'paths?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', AddVirtualFolderDtoSchema.describe('Add virtual folder dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/LibraryOptions',
    sValidator('json', UpdateLibraryOptionsDtoSchema.describe('Update library options dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Name',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'newName?': 'string',
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      type({
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', MediaPathDtoSchema.describe('Media Path dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'path?': 'string',
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    sValidator('json', UpdateMediaPathRequestDtoSchema.describe('Update library options dto.')),
    (c) => { throw new Error('Not implemented') },
  )
