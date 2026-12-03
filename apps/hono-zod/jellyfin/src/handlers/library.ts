import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('json', MediaUpdateInfoDtoSchema.meta({ description: 'Media Update Info Dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    sValidator('query', z.object({ isHidden: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    sValidator(
      'query',
      z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    sValidator(
      'query',
      z.object({ tmdbId: z.string().exactOptional(), imdbId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .post('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/Series/Added',
    sValidator('query', z.object({ tvdbId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    sValidator('query', z.object({ tvdbId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/VirtualFolders', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .regex(/^(?:\S(?:.*\S)?)$/)
          .exactOptional(),
        collectionType: CollectionTypeOptionsSchema.exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', AddVirtualFolderDtoSchema.meta({ description: 'Add virtual folder dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/LibraryOptions',
    sValidator(
      'json',
      UpdateLibraryOptionsDtoSchema.meta({ description: 'Update library options dto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Name',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        newName: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      z.object({ refreshLibrary: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator('json', MediaPathDtoSchema.meta({ description: 'Media Path dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        refreshLibrary: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    sValidator(
      'json',
      UpdateMediaPathRequestDtoSchema.meta({ description: 'Update library options dto.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
