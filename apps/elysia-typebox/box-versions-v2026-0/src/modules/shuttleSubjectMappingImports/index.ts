import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleSubjectMappingImportCreateRequestSchema,
} from '../../components/schemas'
import { ShuttleSubjectMappingImportsModel } from './model'

export const shuttleSubjectMappingImports = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleSubjectMappingImportCreateRequest: ShuttleSubjectMappingImportCreateRequestSchema,
  })
  .post('/shuttle_subject_mapping_imports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleSubjectMappingImportsModel.postShuttleSubjectMappingImportsV20260Headers,
    body: 'ShuttleSubjectMappingImportCreateRequest',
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
      summary: 'Create shuttle subject mapping import',
      description:
        "Accepts a spreadsheet of subject (user and group) mappings, already stored\nin Box, and replaces the job's subject mappings.\nA file that is not a subject-mapping workbook, or that exceeds the size or\nrow limits (10 MiB Box download limit; 50,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every subject mapping on the job. When\nall rows are valid the workbook is deployed in full. When any row is\ninvalid the job ends with no subject mappings and `mapping_state` becomes\n`subjects_import_rejected` until the next import or the next manual\nsubject-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `subject_import`,\nmessages of the form `Row N: …`, at most 500 entries plus one overflow\nentry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_subjects`. Only one import may be in flight per job. The job\nmust map subjects (`account_mapping` enabled) and its source scan must be\nfinished; otherwise the request returns `409`.\n\nExpected workbook format (API clients cannot download the UI template):\nsheets `Users` and/or `Groups` (a sheet named `Subjects` is also accepted).\nColumns are `Source User <Key>`, `Target User <Key>`, `Skip` on `Users`,\nand `Source Group <Key>`, `Target Group <Key>`, `Skip` on `Groups`, where\n`<Key>` is the primary identifier for that role and system:\n- Users: `Email` for most systems; `ID` for `SharePoint` (2007/2010/2013);\n  `Name` for Windows (`windows_union`, stored as the user id).\n- Groups: `Name` for most systems; `Email` for Google Drive admin groups.\nSource rows for a template can be taken from\n`GET /shuttle_discovered_subjects`.",
      operationId: 'post_shuttle_subject_mapping_imports_v2026.0',
    },
  })
