import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.array(MediaUpdateInfoDtoSchema).meta({ description: 'A list of updated media paths.' }),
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
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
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
      z.object({
        tmdbId: z.string().nullable().meta({ description: 'The tmdbId.' }).exactOptional(),
        imdbId: z.string().nullable().meta({ description: 'The imdbId.' }).exactOptional(),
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/json; profile="CamelCase"': { schema: resolver(z.array(z.string())) },
            'application/json; profile="PascalCase"': { schema: resolver(z.array(z.string())) },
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
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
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
      z.object({
        tvdbId: z.string().nullable().meta({ description: 'The tvdbId.' }).exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(VirtualFolderInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(VirtualFolderInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(VirtualFolderInfoSchema)),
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
      z.object({
        refreshLibrary: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to refresh the library.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the library.' })
          .exactOptional(),
      }),
    ),
    validator('json', MediaPathInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
