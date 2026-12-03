import { Elysia } from 'elysia'
import {
  ChecksumSchema,
  DescriptorTypeSchema,
  DescriptorTypeVersionSchema,
  ErrorSchema,
  FileWrapperSchema,
  ImageDataSchema,
  ImageTypeSchema,
  ToolSchema,
  ToolClassSchema,
  ToolFileSchema,
  ToolVersionSchema,
} from '../../components/schemas'
import { ToolsModel } from './model'

export const tools = new Elysia()
  .model({
    Checksum: ChecksumSchema,
    DescriptorType: DescriptorTypeSchema,
    DescriptorTypeVersion: DescriptorTypeVersionSchema,
    Error: ErrorSchema,
    FileWrapper: FileWrapperSchema,
    ImageData: ImageDataSchema,
    ImageType: ImageTypeSchema,
    Tool: ToolSchema,
    ToolClass: ToolClassSchema,
    ToolFile: ToolFileSchema,
    ToolVersion: ToolVersionSchema,
  })
  .get('/tools/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdGetParams,
    query: ToolsModel.toolsIdGetQuery,
    response: { 200: 'Tool', 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'List one specific tool, acts as an anchor for self references',
      description:
        'This endpoint returns one specific tool (which has ToolVersions nested inside it).',
      operationId: 'toolsIdGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsGetParams,
    query: ToolsModel.toolsIdVersionsGetQuery,
    response: { 200: ToolsModel.toolsIdVersionsGetResponse200 },
    detail: {
      tags: ['GA4GH'],
      summary: 'List versions of a tool',
      description:
        'Returns all versions of the specified tool. Results may be paginated using the offset and limit query parameters.',
      operationId: 'toolsIdVersionsGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdGetParams,
    response: { 200: 'ToolVersion', 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'List one specific tool version, acts as an anchor for self references',
      description: 'This endpoint returns one specific tool version.',
      operationId: 'toolsIdVersionsVersionIdGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools', ({ query }) => { throw new Error('Not implemented') }, {
    query: ToolsModel.toolsGetQuery,
    response: { 200: ToolsModel.toolsGetResponse200 },
    detail: {
      tags: ['GA4GH'],
      summary: 'List all tools',
      description:
        'This endpoint returns all tools available or a filtered subset using metadata query parameters.\n',
      operationId: 'toolsGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id/:type/descriptor', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdTypeDescriptorGetParams,
    response: { 200: 'FileWrapper', 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'Get the tool descriptor for the specified tool',
      description:
        'Returns the descriptor for the specified tool (examples include CWL, WDL, Nextflow, Galaxy, or Snakemake documents).',
      operationId: 'toolsIdVersionsVersionIdTypeDescriptorGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id/:type/descriptor/:relative_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdTypeDescriptorRelativePathGetParams,
    response: { 200: 'FileWrapper', 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'Get additional tool descriptor files relative to the main file',
      description:
        'Descriptors can often include imports that refer to additional descriptors. This returns additional descriptors for the specified tool in the same or other directories that can be reached as a relative path. This endpoint can be useful for workflow engine implementations like cwltool to programmatically download all the descriptors for a tool and run it. This can optionally include other files described with FileWrappers such as test parameters and containerfiles.',
      operationId: 'toolsIdVersionsVersionIdTypeDescriptorRelativePathGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id/:type/tests', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdTypeTestsGetParams,
    response: { 200: ToolsModel.toolsIdVersionsVersionIdTypeTestsGetResponse200, 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'Get a list of test JSONs',
      description:
        'Get a list of test JSONs (these allow you to execute the tool successfully) suitable for use with this descriptor type.',
      operationId: 'toolsIdVersionsVersionIdTypeTestsGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id/:type/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdTypeFilesGetParams,
    query: ToolsModel.toolsIdVersionsVersionIdTypeFilesGetQuery,
    response: { 200: ToolsModel.toolsIdVersionsVersionIdTypeFilesGetResponse200, 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'Get a list of objects that contain the relative path and file type',
      description:
        'Get a list of objects that contain the relative path and file type. The descriptors are intended for use with the /tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path} endpoint. Returns a zip file of all files when format=zip is specified.',
      operationId: 'toolsIdVersionsVersionIdTypeFilesGet',
      security: [{ BEARER: [] }],
    },
  })
  .get('/tools/:id/versions/:version_id/containerfile', ({ params }) => { throw new Error('Not implemented') }, {
    params: ToolsModel.toolsIdVersionsVersionIdContainerfileGetParams,
    response: { 200: ToolsModel.toolsIdVersionsVersionIdContainerfileGetResponse200, 404: 'Error' },
    detail: {
      tags: ['GA4GH'],
      summary: 'Get the container specification(s) for the specified image.',
      description:
        'Returns the container specifications(s) for the specified image. For example, a CWL CommandlineTool can be associated with one specification for a container, a CWL Workflow can be associated with multiple specifications for containers.',
      operationId: 'toolsIdVersionsVersionIdContainerfileGet',
      security: [{ BEARER: [] }],
    },
  })
