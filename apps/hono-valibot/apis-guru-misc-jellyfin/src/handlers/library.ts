import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.pipe(v.array(MediaUpdateInfoDtoSchema), v.description('A list of updated media paths.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    sValidator(
      'query',
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by folders that are marked hidden, or not.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Added',
    sValidator(
      'query',
      v.partial(
        v.object({
          tmdbId: v.pipe(v.nullable(v.string()), v.description('The tmdbId.')),
          imdbId: v.pipe(v.nullable(v.string()), v.description('The imdbId.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Movies/Updated',
    sValidator(
      'query',
      v.partial(
        v.object({
          tmdbId: v.pipe(v.nullable(v.string()), v.description('The tmdbId.')),
          imdbId: v.pipe(v.nullable(v.string()), v.description('The imdbId.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/PhysicalPaths', (c) => { throw new Error('Not implemented') })
  .get('/Library/Refresh', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/Series/Added',
    sValidator(
      'query',
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    sValidator(
      'query',
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Library/VirtualFolders', (c) => { throw new Error('Not implemented') })
  .post(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
        ),
        collectionType: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The type of the collection.')),
        ),
        paths: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('The paths of the virtual folder.'),
          ),
        ),
        refreshLibrary: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      }),
    ),
    sValidator('json', AddVirtualFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the folder.'))),
        refreshLibrary: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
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
      v.object({
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the virtual folder.')),
        ),
        newName: v.optional(v.pipe(v.nullable(v.string()), v.description('The new name.'))),
        refreshLibrary: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      v.object({
        refreshLibrary: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      }),
    ),
    sValidator('json', MediaPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    sValidator(
      'query',
      v.object({
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the library.'))),
        path: v.optional(v.pipe(v.nullable(v.string()), v.description('The path to remove.'))),
        refreshLibrary: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Whether to refresh the library.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Paths/Update',
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.nullable(v.string()), v.description('The name of the library.')),
        }),
      ),
    ),
    sValidator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
