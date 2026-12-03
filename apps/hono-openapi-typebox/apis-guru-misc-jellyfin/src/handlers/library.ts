import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Array(MediaUpdateInfoDtoSchema, { description: 'A list of updated media paths.' }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          isHidden: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(
        Type.Object({
          tmdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The tmdbId.' }), Type.Null()]),
          ),
          imdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The imdbId.' }), Type.Null()]),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          tmdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The tmdbId.' }), Type.Null()]),
          ),
          imdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The imdbId.' }), Type.Null()]),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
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
      toStandardSchemaV1(
        Type.Object({
          tvdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The tvdbId.' }), Type.Null()]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          tvdbId: Type.Optional(
            Type.Union([Type.String({ description: 'The tvdbId.' }), Type.Null()]),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualFolderInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualFolderInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualFolderInfoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The name of the virtual folder.' }),
              Type.Null(),
            ]),
          ),
          collectionType: Type.Optional(
            Type.Union([Type.String({ description: 'The type of the collection.' }), Type.Null()]),
          ),
          paths: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: 'The paths of the virtual folder.' }),
              Type.Null(),
            ]),
          ),
          refreshLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddVirtualFolderDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of the folder.' }), Type.Null()]),
          ),
          refreshLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
    validator('json', toStandardSchemaV1(UpdateLibraryOptionsDtoSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: "Library doesn't exist.",
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The name of the virtual folder.' }),
              Type.Null(),
            ]),
          ),
          newName: Type.Optional(
            Type.Union([Type.String({ description: 'The new name.' }), Type.Null()]),
          ),
          refreshLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          refreshLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MediaPathDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of the library.' }), Type.Null()]),
          ),
          path: Type.Optional(
            Type.Union([Type.String({ description: 'The path to remove.' }), Type.Null()]),
          ),
          refreshLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of the library.' }), Type.Null()]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MediaPathInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
