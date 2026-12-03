import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, ShuttleSubjectMappingImportCreateRequestSchema } from '../components'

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

export const shuttleSubjectMappingImportsHandler = new Hono().post(
  '/shuttle_subject_mapping_imports',
  describeRoute({
    operationId: 'post_shuttle_subject_mapping_imports_v2026.0',
    summary: 'Create shuttle subject mapping import',
    description:
      "Accepts a spreadsheet of subject (user and group) mappings, already stored\nin Box, and replaces the job's subject mappings.\nA file that is not a subject-mapping workbook, or that exceeds the size or\nrow limits (10 MiB Box download limit; 50,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every subject mapping on the job. When\nall rows are valid the workbook is deployed in full. When any row is\ninvalid the job ends with no subject mappings and `mapping_state` becomes\n`subjects_import_rejected` until the next import or the next manual\nsubject-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `subject_import`,\nmessages of the form `Row N: …`, at most 500 entries plus one overflow\nentry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_subjects`. Only one import may be in flight per job. The job\nmust map subjects (`account_mapping` enabled) and its source scan must be\nfinished; otherwise the request returns `409`.\n\nExpected workbook format (API clients cannot download the UI template):\nsheets `Users` and/or `Groups` (a sheet named `Subjects` is also accepted).\nColumns are `Source User <Key>`, `Target User <Key>`, `Skip` on `Users`,\nand `Source Group <Key>`, `Target Group <Key>`, `Skip` on `Groups`, where\n`<Key>` is the primary identifier for that role and system:\n- Users: `Email` for most systems; `ID` for `SharePoint` (2007/2010/2013);\n  `Name` for Windows (`windows_union`, stored as the user id).\n- Groups: `Name` for most systems; `Email` for Google Drive admin groups.\nSource rows for a template can be taken from\n`GET /shuttle_discovered_subjects`.",
    responses: {
      '202': {
        description:
          'The import was accepted. Validation and deployment continue\nasynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until\n`mapping_state` is no longer `importing_subjects`. A rejected import\nends with `mapping_state` `subjects_import_rejected` and an empty\nsubject-mapping list; a successful import moves on to a later\nmapping-preparation state such as `mapping_complete` or `ready`.',
      },
      '400': {
        description:
          "Returned when the request body is malformed or fails request validation,\nor when the referenced file cannot be accepted as a subject-mapping\nworkbook (for example it is not a spreadsheet, has none of the `Users`,\n`Groups`, or `Subjects` sheets, or exceeds the size or row limits).\nNothing is stored and the job's subject mappings are unchanged.\nRow-level mapping errors are not returned here; after a `202` they\nfinish asynchronously as `subjects_import_rejected` and appear on\n`GET /shuttle_mapping_errors`.",
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '403': {
        description:
          'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned when the shuttle job is not found, or the referenced file does\nnot exist or cannot be read by the authenticated user.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '409': {
        description:
          'Returned when an import is already in progress for the shuttle job, the\njob does not map subjects, or the source scan has not finished (or is\nout of date relative to the current path mappings).',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description:
          'Returned when the user has sent too many requests in a given amount of\ntime.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shuttle'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
  validator('json', toStandardSchemaV1(ShuttleSubjectMappingImportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
