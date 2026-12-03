import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, FilesSchema, QuerySchema } from '../../components/schemas'

export const UtilsModel = {
  sortParams: t.Object({ collection: t.String() }),
  sortBody: t.Object({
    item: t.Optional(t.Number({ description: 'Primary key of item to move' })),
    to: t.Optional(
      t.Number({ description: 'Primary key of item where to move the current item to' }),
    ),
  }),
  importBatchQuery: t.Object({
    mode: t.Optional(t.UnionEnum(['add', 'merge'], { default: 'add' })),
    dryRun: t.Optional(t.Boolean()),
    dangerouslyAllowDelete: t.Optional(t.Boolean()),
  }),
  importBatchBody: t.Form({
    file: t.Optional(
      t.File({
        description: 'A JSON file containing an array of `{ collection, items }` objects.',
      }),
    ),
  }),
  importBatchResponse200: t.Object({
    data: t.Optional(
      t.Object({
        applied: t.Optional(
          t.Boolean({ description: 'Whether the changes were committed. `false` for a dry run.' }),
        ),
        mode: t.Optional(t.UnionEnum(['add', 'merge'], { default: undefined })),
        collections: t.Optional(
          t.Record(
            t.String(),
            t.Object({
              existing: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Primary keys of pre-existing records that were matched and updated.',
                }),
              ),
              new: t.Optional(
                t.Array(t.String(), { description: 'Primary keys of newly created records.' }),
              ),
              deleted: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                }),
              ),
              mapped: t.Optional(
                t.Object(
                  {},
                  {
                    description:
                      'Provided primary key -> new primary key, for records whose key was remapped.',
                  },
                ),
              ),
            }),
            { description: 'Per-collection summary of the changes made.' },
          ),
        ),
      }),
    ),
  }),
  importBatchResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  importBatchResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  importBatchResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  importBatchResponse422: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  importModuleParams: t.Object({ collection: t.String() }),
  importModuleQuery: t.Object({ background: t.Optional(t.Boolean()) }),
  importModuleBody: t.Form({ file: t.Optional(t.File()) }),
  exportModuleParams: t.Object({ collection: t.String() }),
  exportModuleBody: t.Object({
    format: t.UnionEnum(['csv', 'csv_utf8', 'xml', 'json', 'yaml'], {
      description: 'What file format to save the export to.',
      default: undefined,
    }),
    query: QuerySchema,
    file: t.Optional(FilesSchema),
  }),
  randomQuery: t.Object({ length: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  randomResponse200: t.Object({ data: t.Optional(t.String({ example: '1>M3+4oh.S' })) }),
} as const

export type UtilsModel = { [k in keyof typeof UtilsModel]: UnwrapSchema<(typeof UtilsModel)[k]> }
