import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ToolSchema) } },
        },
        '404': {
          description: 'The tool can not be found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ includeVersions: z.stringbool().default(true).exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(ToolVersionSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ToolVersionSchema) } },
        },
        '404': {
          description: 'The tool can not be found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', z.object({ id: z.string(), version_id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(ToolSchema)) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        toolClass: z.string().exactOptional(),
        descriptorType: DescriptorTypeSchema.exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).min(1),
          )
          .exactOptional(),
        registry: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        name: z.string().exactOptional(),
        toolname: z.string().exactOptional(),
        description: z.string().exactOptional(),
        author: z.string().exactOptional(),
        checker: z.stringbool().exactOptional(),
        includeVersions: z.stringbool().default(true).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1000)
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(FileWrapperSchema) },
            'text/plain': { schema: resolver(z.string()) },
          },
        },
        '404': {
          description: 'The tool descriptor can not be found.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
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
            'application/json': { schema: resolver(FileWrapperSchema) },
            'text/plain': { schema: resolver(z.string()) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: z.string(),
        relative_path: z.string().regex(/.+/),
      }),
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
            'application/json': { schema: resolver(z.array(FileWrapperSchema)) },
            'text/plain': { schema: resolver(z.array(FileWrapperSchema)) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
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
            'application/json': { schema: resolver(z.array(ToolFileSchema)) },
            'application/zip': { schema: resolver(z.file()) },
          },
        },
        '404': {
          description: 'The tool can not be output in the specified type.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator(
      'param',
      z.object({ id: z.string(), type: DescriptorTypeSchema, version_id: z.string() }),
    ),
    validator('query', z.object({ format: z.literal('zip').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(FileWrapperSchema)) } },
        },
        '404': {
          description: 'There are no container specifications for this tool.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ BEARER: [] }],
    }),
    validator('param', z.object({ id: z.string(), version_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
