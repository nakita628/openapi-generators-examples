import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    sValidator(
      'query',
      z.object({
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by folders that are marked hidden, or not.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    sValidator(
      'query',
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    sValidator(
      'query',
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .get('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/Series/Added',
    sValidator(
      'query',
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    sValidator(
      'query',
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
    ),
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
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        collectionType: z
          .string()
          .nullable()
          .meta({ description: 'The type of the collection.' })
          .exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The paths of the virtual folder.' }),
          )
          .exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    ),
    sValidator('json', AddVirtualFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the folder.' })
          .exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the virtual folder.' })
          .exactOptional(),
        newName: z.string().nullable().meta({ description: 'The new name.' }).exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      z.object({
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    ),
    sValidator('json', MediaPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
        path: z.string().nullable().meta({ description: 'The path to remove.' }).exactOptional(),
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
      }),
    ),
    sValidator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
