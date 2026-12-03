import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CountSchema,
  CmpIdSchema,
  UploadWritableSchema,
  UplIdSchema,
  UploadUpdatableSchema,
  UploadFileSchema,
  UploadCreateExportSchema,
  ExIdSchema,
  AllUploadsResponse,
  UploadValidationErrorResponse,
  UploadNotFoundResponse,
  UploadExportErrorResponse,
} from '../components'

export const uploadsHandler = new Hono()
  .get(
    '/uploads',
    describeRoute({
      operationId: 'uploads_list',
      summary: 'List',
      description: 'Returns a list of your uploads. Optionally, filter uploads by campaign.',
      tags: ['Uploads'],
      responses: { '200': AllUploadsResponse },
    }),
    validator('query', z.object({ campaignId: CmpIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads',
    describeRoute({
      operationId: 'upload_create',
      summary: 'Create',
      description: 'Creates a new upload with the provided properties.',
      tags: ['Uploads'],
      responses: {
        '201': {
          description: 'Upload created successfully',
          content: { $ref: '#/components/mediaTypes/upload' },
        },
        '422': UploadValidationErrorResponse,
      },
    }),
    validator('json', UploadWritableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id',
    describeRoute({
      operationId: 'upload_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing upload. You need only supply the unique upload identifier that was returned upon upload creation.',
      tags: ['Uploads'],
      responses: {
        '200': {
          description: 'Returns an upload object',
          content: { $ref: '#/components/mediaTypes/upload' },
        },
        '404': UploadNotFoundResponse,
        '422': UploadValidationErrorResponse,
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/uploads/:upl_id',
    describeRoute({
      operationId: 'upload_delete',
      summary: 'Delete',
      description:
        'Delete an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      tags: ['Uploads'],
      responses: { '204': { description: 'Successful Response' } },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/uploads/:upl_id',
    describeRoute({
      operationId: 'upload_update',
      summary: 'Update',
      description:
        'Update the details of an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      tags: ['Uploads'],
      responses: {
        '200': {
          description: 'Returns an upload object',
          content: { $ref: '#/components/mediaTypes/upload' },
        },
        '404': UploadNotFoundResponse,
        '422': UploadValidationErrorResponse,
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    validator('json', UploadUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/file',
    describeRoute({
      operationId: 'upload_file',
      summary: 'Upload file',
      description:
        'Upload an [audience file](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide) and associate it with an upload.',
      tags: ['Uploads'],
      responses: {
        '202': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(UploadFileSchema) } },
        },
        '422': UploadValidationErrorResponse,
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/:upl_id/exports',
    describeRoute({
      operationId: 'upload_export_create',
      summary: 'Create Export',
      description:
        'Campaign Exports can help you understand exactly which records in a campaign could not be created. By initiating and retrieving an export, you will get row-by-row errors for your campaign. For a step-by-step walkthrough of creating a campaign and exporting failures, see our [Campaigns Guide](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).\n\nCreate an export file associated with an upload.',
      tags: ['Uploads'],
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(UploadCreateExportSchema) } },
        },
        '4XX': UploadExportErrorResponse,
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    validator('json', z.object({ type: z.enum(['all', 'failures', 'successes']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/report',
    describeRoute({
      operationId: 'report_retrieve',
      summary: 'Retrieve Line Item Report',
      description:
        "Retrieves the line item data for each row from the csv file associated with the upload id record. NOTE: This endpoint is currently feature flagged. Please reach out to Lob's support team if you  would like access to this API endpoint.",
      tags: ['Uploads'],
      responses: {
        '200': {
          description: 'Returns an report object',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .looseObject({
                    data: z.array(
                      z.object({
                        rowNumber: z
                          .number()
                          .meta({
                            description: 'The row number of the csv file containing this data.',
                          })
                          .exactOptional(),
                        status: z
                          .enum(['Validated', 'Failed', 'Processing'])
                          .meta({ description: 'The processing status of line item.' })
                          .exactOptional(),
                        errorMessage: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The error message detailing the reason why processing the line item failed.',
                          })
                          .exactOptional(),
                        mailpieceId: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The mailpiece id created from the line item when it was validated.',
                          })
                          .exactOptional(),
                        originalData: z
                          .object({})
                          .meta({
                            description:
                              'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                          })
                          .exactOptional(),
                      }),
                    ),
                    next_url: z
                      .string()
                      .nullable()
                      .meta({ description: 'Url of next page of items in list.' })
                      .exactOptional(),
                    prev_url: z
                      .string()
                      .nullable()
                      .meta({ description: 'Url of previous page of items in list.' })
                      .exactOptional(),
                    count: CountSchema,
                    total_count: z
                      .int()
                      .meta({
                        description:
                          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
                      }),
                  })
                  .refine((val) => ['offset'].every((key) => key in val)),
              ),
              example: {
                id: 'ex_6a94fe68fd151e0f8',
                dateCreated: '2021-07-06T22:51:42.838Z',
                dateModified: '2022-07-06T22:51:42.838Z',
                deleted: false,
                s3Url: null,
                state: 'in_progress',
                type: 'failures',
                uploadId: 'upl_71be866e430b11e9',
              },
            },
          },
        },
        '404': UploadNotFoundResponse,
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema })),
    validator(
      'query',
      z.object({
        status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    describeRoute({
      operationId: 'export_retrieve',
      summary: 'Retrieve Export',
      description:
        "Retrieves the details of an existing export. You need only supply the unique export identifier that was returned upon export creation. If you try retrieving an export immediately after creating one (i.e., before we're done processing the export), you will get back an export object with `state = in_progress`.",
      tags: ['Uploads'],
      responses: {
        '200': {
          description: 'Returns an export object',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: ExIdSchema,
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'A timestamp in ISO 8601 format of the date the export was created',
                    }),
                  dateModified: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'A timestamp in ISO 8601 format of the date the export was last modified',
                    }),
                  deleted: z
                    .boolean()
                    .meta({
                      description:
                        'Returns as `true` if the resource has been successfully deleted.',
                    }),
                  s3Url: z.string().meta({ description: 'The URL for the generated export file.' }),
                  state: z
                    .enum(['in_progress', 'failed', 'succeeded'])
                    .meta({
                      description:
                        'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
                    }),
                  type: z
                    .enum(['all', 'failures', 'successes'])
                    .meta({
                      description:
                        'The export file type, which can be `all`, `failures` or `successes`.',
                    }),
                  uploadId: UplIdSchema,
                }),
              ),
              example: {
                id: 'ex_6a94fe68fd151e0f8',
                dateCreated: '2021-07-06T22:51:42.838Z',
                dateModified: '2022-07-06T22:51:42.838Z',
                deleted: false,
                s3Url: null,
                state: 'in_progress',
                type: 'failures',
                uploadId: 'upl_71be866e430b11e9',
              },
            },
          },
        },
      },
    }),
    validator('param', z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
