import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Array(MediaUpdateInfoDtoSchema).annotate({
          description: 'A list of updated media paths.',
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(BaseItemDtoQueryResultSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description: 'Optional. Filter by folders that are marked hidden, or not.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tmdbId.' }),
          ),
          imdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The imdbId.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tmdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tmdbId.' }),
          ),
          imdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The imdbId.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tvdbId.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tvdbId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The tvdbId.' }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VirtualFolderInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VirtualFolderInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VirtualFolderInfoSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the virtual folder.',
            }),
          ),
          collectionType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The type of the collection.' }),
          ),
          paths: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              ),
            ).annotate({ description: 'The paths of the virtual folder.' }),
          ),
          refreshLibrary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Whether to refresh the library.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddVirtualFolderDtoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the folder.' }),
          ),
          refreshLibrary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Whether to refresh the library.' }),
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
    validator('json', Schema.toStandardSchemaV1(UpdateLibraryOptionsDtoSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: "Library doesn't exist.",
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the virtual folder.',
            }),
          ),
          newName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The new name.' }),
          ),
          refreshLibrary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Whether to refresh the library.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshLibrary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Whether to refresh the library.' }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MediaPathDtoSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the library.' }),
          ),
          path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The path to remove.' }),
          ),
          refreshLibrary: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'Whether to refresh the library.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the library.' }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MediaPathInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
