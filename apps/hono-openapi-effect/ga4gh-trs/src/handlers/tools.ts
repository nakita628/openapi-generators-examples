import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ErrorSchema,
} from '../components'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    describeRoute({
      summary: 'List one specific tool, acts as an anchor for self references',
      operationId: 'toolsIdGet',
      description:
        'This endpoint returns one specific tool (which has ToolVersions nested inside it).',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'A tool.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ToolSchema)) },
          },
        },
        '404': {
          description: 'The tool can not be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeVersions: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions',
    describeRoute({
      summary: 'List versions of a tool',
      operationId: 'toolsIdVersionsGet',
      description:
        'Returns all versions of the specified tool. Results may be paginated using the offset and limit query parameters.',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'An array of tool versions.',
          headers: {
            next_page: {
              description:
                'A URL that can be used to reach the next page based on the current offset and page record limit.',
              schema: { type: 'string' },
            },
            last_page: {
              description:
                'A URL that can be used to reach the last page based on the current page record limit.',
              schema: { type: 'string' },
            },
            self_link: {
              description: 'A URL that can be used to return to the current page later.',
              schema: { type: 'string' },
            },
            current_offset: {
              description: 'The current start index of the paging used for this result.',
              schema: { type: 'string' },
            },
            current_limit: {
              description: 'The current page record limit used for this result.',
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ToolVersionSchema))),
            },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id',
    describeRoute({
      summary: 'List one specific tool version, acts as an anchor for self references',
      operationId: 'toolsIdVersionsVersionIdGet',
      description: 'This endpoint returns one specific tool version.',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'A tool version.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ToolVersionSchema)) },
          },
        },
        '404': {
          description: 'The tool can not be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, version_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools',
    describeRoute({
      summary: 'List all tools',
      operationId: 'toolsGet',
      description:
        'This endpoint returns all tools available or a filtered subset using metadata query parameters.\n',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'An array of Tools that match the filter.',
          headers: {
            next_page: {
              description:
                'A URL that can be used to reach the next page based on the current offset and page record limit.',
              schema: { type: 'string' },
            },
            last_page: {
              description:
                'A URL that can be used to reach the last page based on the current page record limit.',
              schema: { type: 'string' },
            },
            self_link: {
              description: 'A URL that can be used to return to the current page later.',
              schema: { type: 'string' },
            },
            current_offset: {
              description: 'The current start index of the paging used for this result.',
              schema: { type: 'string' },
            },
            current_limit: {
              description: 'The current page record limit used for this result.',
              schema: { type: 'integer' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ToolSchema))),
            },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          toolClass: Schema.optionalKey(Schema.String),
          descriptorType: Schema.optionalKey(DescriptorTypeSchema),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
            ),
          ),
          registry: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          toolname: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          checker: Schema.optionalKey(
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
          includeVersions: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    describeRoute({
      summary: 'Get the tool descriptor for the specified tool',
      operationId: 'toolsIdVersionsVersionIdTypeDescriptorGet',
      description:
        'Returns the descriptor for the specified tool (examples include CWL, WDL, Nextflow, Galaxy, or Snakemake documents).',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'The tool descriptor.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileWrapperSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '404': {
          description: 'The tool descriptor can not be found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    describeRoute({
      summary: 'Get additional tool descriptor files relative to the main file',
      operationId: 'toolsIdVersionsVersionIdTypeDescriptorRelativePathGet',
      description:
        'Descriptors can often include imports that refer to additional descriptors. This returns additional descriptors for the specified tool in the same or other directories that can be reached as a relative path. This endpoint can be useful for workflow engine implementations like cwltool to programmatically download all the descriptors for a tool and run it. This can optionally include other files described with FileWrappers such as test parameters and containerfiles.',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'The tool descriptor.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FileWrapperSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
          relative_path: Schema.String.check(Schema.isPattern(/.+/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    describeRoute({
      summary: 'Get a list of test JSONs',
      operationId: 'toolsIdVersionsVersionIdTypeTestsGet',
      description:
        'Get a list of test JSONs (these allow you to execute the tool successfully) suitable for use with this descriptor type.',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'The tool test JSON response.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileWrapperSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileWrapperSchema))),
            },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    describeRoute({
      summary: 'Get a list of objects that contain the relative path and file type',
      description:
        'Get a list of objects that contain the relative path and file type. The descriptors are intended for use with the /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path} endpoint. Returns a zip file of all files when format=zip is specified.',
      operationId: 'toolsIdVersionsVersionIdTypeFilesGet',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'The array of File JSON responses.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ToolFileSchema))),
            },
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, type: DescriptorTypeSchema, version_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literal('zip')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    describeRoute({
      summary: 'Get the container specification(s) for the specified image.',
      operationId: 'toolsIdVersionsVersionIdContainerfileGet',
      description:
        'Returns the container specifications(s) for the specified image. For example, a CWL CommandlineTool can be associated with one specification for a container, a CWL Workflow can be associated with multiple specifications for containers.',
      tags: ['GA4GH'],
      responses: {
        '200': {
          description: 'The tool payload.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FileWrapperSchema))),
            },
          },
        },
        '404': {
          description: 'There are no container specifications for this tool.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, version_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
