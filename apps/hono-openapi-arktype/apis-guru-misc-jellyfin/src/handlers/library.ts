import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type(MediaUpdateInfoDtoSchema).array().describe('A list of updated media paths.'),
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
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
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
      type({
        'tmdbId?': type('string | null').describe('The tmdbId.'),
        'imdbId?': type('string | null').describe('The imdbId.'),
      }),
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/json; profile="CamelCase"': { schema: resolver(type('string[]')) },
            'application/json; profile="PascalCase"': { schema: resolver(type('string[]')) },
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
    validator('query', type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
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
    validator('query', type({ 'tvdbId?': type('string | null').describe('The tvdbId.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Library/VirtualFolders',
    describeRoute({
      operationId: 'GetVirtualFolders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(VirtualFolderInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(VirtualFolderInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(VirtualFolderInfoSchema).array()),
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
      type({
        'refreshLibrary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to refresh the library.'),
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
      type({ 'name?': type('string | null').describe('The name of the library.') }),
    ),
    validator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
