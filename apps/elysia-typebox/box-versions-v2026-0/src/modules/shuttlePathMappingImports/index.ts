import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttlePathMappingImportCreateRequestSchema,
} from '../../components/schemas'
import { ShuttlePathMappingImportsModel } from './model'

export const shuttlePathMappingImports = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttlePathMappingImportCreateRequest: ShuttlePathMappingImportCreateRequestSchema,
  })
  .post('/shuttle_path_mapping_imports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttlePathMappingImportsModel.postShuttlePathMappingImportsV20260Headers,
    body: 'ShuttlePathMappingImportCreateRequest',
    response: {
      202: t.Void(),
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle path mapping import',
      description:
        "Accepts a spreadsheet of path mappings, already stored in Box, and replaces\nthe job's path mappings.\nA file that is not a mapping workbook, or that exceeds the size or row\nlimits (10 MiB Box download limit; 100,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every path mapping on the job. When all\nrows are valid the workbook is deployed in full. When any row is invalid\nthe job ends with no path mappings and `mapping_state` becomes\n`paths_import_rejected` until the next import or the next manual\npath-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `path_import`, messages\nof the form `Row N: …`, at most 500 entries plus one overflow entry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_paths`. Only one import may be in flight per job.",
      operationId: 'post_shuttle_path_mapping_imports_v2026.0',
    },
  })
