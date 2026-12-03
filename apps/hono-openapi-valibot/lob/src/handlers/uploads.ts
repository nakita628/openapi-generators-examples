import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ campaignId: CmpIdSchema }))),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
    validator('form', v.partial(v.object({ file: v.file() }))),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
    validator('json', v.partial(v.object({ type: v.picklist(['all', 'failures', 'successes']) }))),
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
                v.pipe(
                  v.looseObject({
                    data: v.array(
                      v.partial(
                        v.object({
                          rowNumber: v.pipe(
                            v.number(),
                            v.description('The row number of the csv file containing this data.'),
                          ),
                          status: v.pipe(
                            v.picklist(['Validated', 'Failed', 'Processing']),
                            v.description('The processing status of line item.'),
                          ),
                          errorMessage: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'The error message detailing the reason why processing the line item failed.',
                            ),
                          ),
                          mailpieceId: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'The mailpiece id created from the line item when it was validated.',
                            ),
                          ),
                          originalData: v.pipe(
                            v.object({}),
                            v.description(
                              'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    next_url: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Url of next page of items in list.'),
                      ),
                    ),
                    prev_url: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Url of previous page of items in list.'),
                      ),
                    ),
                    count: CountSchema,
                    total_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
                      ),
                    ),
                  }),
                  v.check((input) => ['offset'].every((key) => key in input)),
                ),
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
    validator('param', v.object({ upl_id: UplIdSchema })),
    validator(
      'query',
      v.object({
        status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
                v.object({
                  id: ExIdSchema,
                  dateCreated: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'A timestamp in ISO 8601 format of the date the export was created',
                    ),
                  ),
                  dateModified: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'A timestamp in ISO 8601 format of the date the export was last modified',
                    ),
                  ),
                  deleted: v.pipe(
                    v.boolean(),
                    v.description(
                      'Returns as `true` if the resource has been successfully deleted.',
                    ),
                  ),
                  s3Url: v.pipe(
                    v.string(),
                    v.description('The URL for the generated export file.'),
                  ),
                  state: v.pipe(
                    v.picklist(['in_progress', 'failed', 'succeeded']),
                    v.description(
                      'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['all', 'failures', 'successes']),
                    v.description(
                      'The export file type, which can be `all`, `failures` or `successes`.',
                    ),
                  ),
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
    validator('param', v.object({ upl_id: UplIdSchema, ex_id: ExIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
