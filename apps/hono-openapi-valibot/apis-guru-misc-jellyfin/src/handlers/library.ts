import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AddVirtualFolderDtoSchema,
  BaseItemDtoQueryResultSchema,
  MediaPathDtoSchema,
  MediaPathInfoSchema,
  MediaUpdateInfoDtoSchema,
  ProblemDetailsSchema,
  UpdateLibraryOptionsDtoSchema,
  VirtualFolderInfoSchema,
} from '../components'

export const libraryHandler = new Hono()
  .post(
    '/Library/Media/Updated',
    describeRoute({
      operationId: 'PostUpdatedMedia',
      responses: {
        '204': { description: 'Report success.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that new movies have been added by an external source.',
      tags: ['Library'],
    }),
    validator(
      'json',
      v.pipe(v.array(MediaUpdateInfoDtoSchema), v.description('A list of updated media paths.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/MediaFolders',
    describeRoute({
      operationId: 'GetMediaFolders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Media folders returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all user media folders.',
      tags: ['Library'],
    }),
    validator(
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
    describeRoute({
      operationId: 'PostAddedMovies',
      responses: {
        '204': { description: 'Report success.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that new movies have been added by an external source.',
      tags: ['Library'],
    }),
    validator(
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
    describeRoute({
      operationId: 'PostUpdatedMovies',
      responses: {
        '204': { description: 'Report success.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that new movies have been added by an external source.',
      tags: ['Library'],
    }),
    validator(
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
  .get(
    '/Library/PhysicalPaths',
    describeRoute({
      operationId: 'GetPhysicalPaths',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/json; profile="CamelCase"': { schema: resolver(v.array(v.string())) },
            'application/json; profile="PascalCase"': { schema: resolver(v.array(v.string())) },
          },
          description: 'Physical paths returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of physical paths from virtual folders.',
      tags: ['Library'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/Refresh',
    describeRoute({
      operationId: 'RefreshLibrary',
      responses: {
        '204': { description: 'Library scan started.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Starts a library scan.',
      tags: ['Library'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Added',
    describeRoute({
      operationId: 'PostAddedSeries',
      responses: {
        '204': { description: 'Report success.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      tags: ['Library'],
    }),
    validator(
      'query',
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/Series/Updated',
    describeRoute({
      operationId: 'PostUpdatedSeries',
      responses: {
        '204': { description: 'Report success.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      tags: ['Library'],
    }),
    validator(
      'query',
      v.partial(v.object({ tvdbId: v.pipe(v.nullable(v.string()), v.description('The tvdbId.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/VirtualFolders',
    describeRoute({
      operationId: 'GetVirtualFolders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(VirtualFolderInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(VirtualFolderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(VirtualFolderInfoSchema)),
            },
          },
          description: 'Virtual folders retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all virtual folders.',
      tags: ['LibraryStructure'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders',
    describeRoute({
      operationId: 'AddVirtualFolder',
      responses: {
        '204': { description: 'Folder added.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds a virtual folder.',
      tags: ['LibraryStructure'],
    }),
    validator(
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
    validator('json', AddVirtualFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders',
    describeRoute({
      operationId: 'RemoveVirtualFolder',
      responses: {
        '204': { description: 'Folder removed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes a virtual folder.',
      tags: ['LibraryStructure'],
    }),
    validator(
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
    describeRoute({
      operationId: 'UpdateLibraryOptions',
      responses: {
        '204': { description: 'Library updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update library options.',
      tags: ['LibraryStructure'],
    }),
    validator('json', UpdateLibraryOptionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Library/VirtualFolders/Name',
    describeRoute({
      operationId: 'RenameVirtualFolder',
      responses: {
        '204': { description: 'Folder renamed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: "Library doesn't exist.",
        },
        '409': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Library already exists.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Renames a virtual folder.',
      tags: ['LibraryStructure'],
    }),
    validator(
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
    describeRoute({
      operationId: 'AddMediaPath',
      responses: {
        '204': { description: 'Media path added.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Add a media path to a library.',
      tags: ['LibraryStructure'],
    }),
    validator(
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
    validator('json', MediaPathDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Library/VirtualFolders/Paths',
    describeRoute({
      operationId: 'RemoveMediaPath',
      responses: {
        '204': { description: 'Media path removed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Remove a media path.',
      tags: ['LibraryStructure'],
    }),
    validator(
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
    describeRoute({
      operationId: 'UpdateMediaPath',
      responses: {
        '204': { description: 'Media path updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a media path.',
      tags: ['LibraryStructure'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.nullable(v.string()), v.description('The name of the library.')),
        }),
      ),
    ),
    validator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
