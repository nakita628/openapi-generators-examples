import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ErrorSchema,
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ToolSchema)) } },
        },
        '404': {
          description: 'The tool can not be found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeVersions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
              schema: resolver(toStandardSchemaV1(Type.Array(ToolVersionSchema))),
            },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ToolVersionSchema)) },
          },
        },
        '404': {
          description: 'The tool can not be found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), version_id: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ToolSchema))) },
          },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          alias: Type.Optional(Type.String()),
          toolClass: Type.Optional(Type.String()),
          descriptorType: Type.Optional(DescriptorTypeSchema),
          tags: Type.Optional(Type.Array(Type.String(), { minItems: 1 })),
          registry: Type.Optional(Type.String()),
          organization: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          toolname: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          author: Type.Optional(Type.String()),
          checker: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          includeVersions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          offset: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FileWrapperSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'The tool descriptor can not be found.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: DescriptorTypeWithPlainSchema,
          version_id: Type.String(),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FileWrapperSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: DescriptorTypeWithPlainSchema,
          version_id: Type.String(),
          relative_path: Type.String({ pattern: '.+' }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FileWrapperSchema))),
            },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(FileWrapperSchema))) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: DescriptorTypeWithPlainSchema,
          version_id: Type.String(),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ToolFileSchema))),
            },
            'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String(), type: DescriptorTypeSchema, version_id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ format: Type.Optional(Type.Literal('zip')) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FileWrapperSchema))),
            },
          },
        },
        '404': {
          description: 'There are no container specifications for this tool.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), version_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
