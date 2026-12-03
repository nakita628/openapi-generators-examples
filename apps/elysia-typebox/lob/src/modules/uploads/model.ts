import { t, type UnwrapSchema } from 'elysia'
import { CountSchema, ExIdSchema, UplIdSchema, UploadSchema } from '../../components/schemas'

export const UploadsModel = {
  uploads_listQuery: t.Object({
    campaignId: t.Optional(
      t.String({
        pattern: '^cmp_[a-zA-Z0-9]+$',
        title: 'Campaign id',
        description: 'Unique identifier prefixed with `cmp_`.',
      }),
    ),
  }),
  uploads_listResponse200: t.Array(UploadSchema),
  upload_createResponse422: t.Object(
    {
      detail: t.Optional(
        t.Array(
          t.Object(
            {
              loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
                title: 'Location',
              }),
              msg: t.String({ title: 'Message' }),
              type: t.String({ title: 'Error Type' }),
            },
            { title: 'ValidationError' },
          ),
          { title: 'Detail' },
        ),
      ),
    },
    { title: 'HTTPValidationError' },
  ),
  upload_retrieveParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  upload_retrieveResponse422: t.Object(
    {
      detail: t.Optional(
        t.Array(
          t.Object(
            {
              loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
                title: 'Location',
              }),
              msg: t.String({ title: 'Message' }),
              type: t.String({ title: 'Error Type' }),
            },
            { title: 'ValidationError' },
          ),
          { title: 'Detail' },
        ),
      ),
    },
    { title: 'HTTPValidationError' },
  ),
  upload_deleteParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  upload_updateParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  upload_updateResponse422: t.Object(
    {
      detail: t.Optional(
        t.Array(
          t.Object(
            {
              loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
                title: 'Location',
              }),
              msg: t.String({ title: 'Message' }),
              type: t.String({ title: 'Error Type' }),
            },
            { title: 'ValidationError' },
          ),
          { title: 'Detail' },
        ),
      ),
    },
    { title: 'HTTPValidationError' },
  ),
  upload_fileParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  upload_fileBody: t.Form({ file: t.Optional(t.File()) }),
  upload_fileResponse422: t.Object(
    {
      detail: t.Optional(
        t.Array(
          t.Object(
            {
              loc: t.Array(t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
                title: 'Location',
              }),
              msg: t.String({ title: 'Message' }),
              type: t.String({ title: 'Error Type' }),
            },
            { title: 'ValidationError' },
          ),
          { title: 'Detail' },
        ),
      ),
    },
    { title: 'HTTPValidationError' },
  ),
  upload_export_createParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  upload_export_createBody: t.Object({
    type: t.Optional(t.UnionEnum(['all', 'failures', 'successes'], { default: undefined })),
  }),
  upload_export_createResponse4XX: t.Object(
    {
      code: t.UnionEnum([400, 404], {
        description: 'A conventional HTTP status code',
        default: undefined,
      }),
      message: t.String({
        description: 'A human-readable message with more details about the error',
      }),
      errors: t.Array(t.String(), {
        description: 'An array of pre-defined strings that identify an error',
      }),
    },
    {
      example: {
        code: 400,
        message: "Invalid body, check 'errors' property for more info.",
        errors: ['type must be a string'],
      },
    },
  ),
  report_retrieveParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
  }),
  report_retrieveQuery: t.Object({
    status: t.Optional(t.UnionEnum(['Validated', 'Failed', 'Processing'], { default: undefined })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 100 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  report_retrieveResponse200: t.Object({
    data: t.Array(
      t.Object({
        rowNumber: t.Optional(
          t.Number({
            title: 'Row Number',
            description: 'The row number of the csv file containing this data.',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['Validated', 'Failed', 'Processing'], {
            description: 'The processing status of line item.',
            default: undefined,
          }),
        ),
        errorMessage: t.Optional(
          t.Union([
            t.String({
              description:
                'The error message detailing the reason why processing the line item failed.',
            }),
            t.Null(),
          ]),
        ),
        mailpieceId: t.Optional(
          t.Union([
            t.String({
              description: 'The mailpiece id created from the line item when it was validated.',
            }),
            t.Null(),
          ]),
        ),
        originalData: t.Optional(
          t.Object(
            {},
            {
              description:
                'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
            },
          ),
        ),
      }),
    ),
    next_url: t.Optional(
      t.Union([t.String({ description: 'Url of next page of items in list.' }), t.Null()]),
    ),
    prev_url: t.Optional(
      t.Union([t.String({ description: 'Url of previous page of items in list.' }), t.Null()]),
    ),
    count: CountSchema,
    total_count: t.Integer({
      maximum: 9007199254740991,
      description:
        'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
    }),
  }),
  export_retrieveParams: t.Object({
    upl_id: t.String({
      pattern: '^upl_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `upl_`.',
    }),
    ex_id: t.String({
      pattern: '^ex_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `ex_`.',
    }),
  }),
  export_retrieveResponse200: t.Object({
    id: ExIdSchema,
    dateCreated: t.Date({
      description: 'A timestamp in ISO 8601 format of the date the export was created',
    }),
    dateModified: t.Date({
      description: 'A timestamp in ISO 8601 format of the date the export was last modified',
    }),
    deleted: t.Boolean({
      description: 'Returns as `true` if the resource has been successfully deleted.',
    }),
    s3Url: t.String({ description: 'The URL for the generated export file.' }),
    state: t.UnionEnum(['in_progress', 'failed', 'succeeded'], {
      description:
        'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
      default: undefined,
    }),
    type: t.UnionEnum(['all', 'failures', 'successes'], {
      description: 'The export file type, which can be `all`, `failures` or `successes`.',
      default: undefined,
    }),
    uploadId: UplIdSchema,
  }),
} as const

export type UploadsModel = {
  [k in keyof typeof UploadsModel]: UnwrapSchema<(typeof UploadsModel)[k]>
}
