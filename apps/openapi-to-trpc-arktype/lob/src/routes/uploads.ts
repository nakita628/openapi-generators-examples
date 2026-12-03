import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CmpIdSchema,
  CountSchema,
  ExIdSchema,
  MergeVariableColumnMappingSchema,
  OptionalAddressColumnMappingSchema,
  RequiredAddressColumnMappingSchema,
  UplIdSchema,
  UploadCreateExportSchema,
  UploadFileSchema,
  UploadSchema,
  UploadWritableSchema,
  UploadsMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  getUploads: t.procedure
    .input(type({ 'campaignId?': CmpIdSchema }))
    .output(type(UploadSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploads: t.procedure.input(UploadWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUploadsUplId: t.procedure.input(type({ upl_id: UplIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUploadsUplId: t.procedure.input(type({ upl_id: UplIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUploadsUplId: t.procedure
    .input(
      type({
        upl_id: UplIdSchema,
        'originalFilename?': type('string').describe(
          'Original filename provided when the upload is created.',
        ),
        'requiredAddressColumnMapping?': RequiredAddressColumnMappingSchema,
        'optionalAddressColumnMapping?': OptionalAddressColumnMappingSchema,
        'metadata?': UploadsMetadataSchema,
        'mergeVariableColumnMapping?': MergeVariableColumnMappingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdFile: t.procedure
    .input(type({ upl_id: UplIdSchema }))
    .output(UploadFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsUplIdExports: t.procedure
    .input(type({ upl_id: UplIdSchema, 'type?': "'all' | 'failures' | 'successes'" }))
    .output(UploadCreateExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdReport: t.procedure
    .input(
      type({
        upl_id: UplIdSchema,
        'status?': "'Validated' | 'Failed' | 'Processing'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
        data: type(
          type({
            'rowNumber?': type('number').describe(
              'The row number of the csv file containing this data.',
            ),
            'status?': type("'Validated' | 'Failed' | 'Processing'").describe(
              'The processing status of line item.',
            ),
            'errorMessage?': type('string | null').describe(
              'The error message detailing the reason why processing the line item failed.',
            ),
            'mailpieceId?': type('string | null').describe(
              'The mailpiece id created from the line item when it was validated.',
            ),
            'originalData?': type({}).describe(
              'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
            ),
          }),
        ).array(),
        'next_url?': type('string | null').describe('Url of next page of items in list.'),
        'prev_url?': type('string | null').describe('Url of previous page of items in list.'),
        count: CountSchema,
        total_count: type('number.integer').describe(
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        ),
        offset: 'unknown',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsUplIdExportsExId: t.procedure
    .input(type({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
    .output(
      type({
        id: ExIdSchema,
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in ISO 8601 format of the date the export was created'),
        dateModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in ISO 8601 format of the date the export was last modified'),
        deleted: type('boolean').describe(
          'Returns as `true` if the resource has been successfully deleted.',
        ),
        s3Url: type('string').describe('The URL for the generated export file.'),
        state: type("'in_progress' | 'failed' | 'succeeded'").describe(
          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
        ),
        type: type("'all' | 'failures' | 'successes'").describe(
          'The export file type, which can be `all`, `failures` or `successes`.',
        ),
        uploadId: UplIdSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
