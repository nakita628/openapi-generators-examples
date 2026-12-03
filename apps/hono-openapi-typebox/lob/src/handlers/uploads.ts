import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
    validator('query', toStandardSchemaV1(Type.Object({ campaignId: Type.Optional(CmpIdSchema) }))),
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
    validator('json', toStandardSchemaV1(UploadWritableSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
    validator('json', toStandardSchemaV1(UploadUpdatableSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UploadFileSchema)) },
          },
        },
        '422': UploadValidationErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
    validator('form', toStandardSchemaV1(Type.Object({ file: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UploadCreateExportSchema)) },
          },
        },
        '4XX': UploadExportErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('failures'), Type.Literal('successes')]),
          ),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Array(
                      Type.Object({
                        rowNumber: Type.Optional(
                          Type.Number({
                            description: 'The row number of the csv file containing this data.',
                          }),
                        ),
                        status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('Validated'),
                              Type.Literal('Failed'),
                              Type.Literal('Processing'),
                            ],
                            { description: 'The processing status of line item.' },
                          ),
                        ),
                        errorMessage: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'The error message detailing the reason why processing the line item failed.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        mailpieceId: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'The mailpiece id created from the line item when it was validated.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        originalData: Type.Optional(
                          Type.Object(
                            {},
                            {
                              description:
                                'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                            },
                          ),
                        ),
                      }),
                    ),
                    next_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Url of next page of items in list.' }),
                        Type.Null(),
                      ]),
                    ),
                    prev_url: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Url of previous page of items in list.' }),
                        Type.Null(),
                      ]),
                    ),
                    count: CountSchema,
                    total_count: Type.Integer({
                      description:
                        'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
                    }),
                    offset: Type.Unknown(),
                  }),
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
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('Validated'),
              Type.Literal('Failed'),
              Type.Literal('Processing'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: ExIdSchema,
                    dateCreated: Type.String({
                      format: 'date-time',
                      description:
                        'A timestamp in ISO 8601 format of the date the export was created',
                    }),
                    dateModified: Type.String({
                      format: 'date-time',
                      description:
                        'A timestamp in ISO 8601 format of the date the export was last modified',
                    }),
                    deleted: Type.Boolean({
                      description:
                        'Returns as `true` if the resource has been successfully deleted.',
                    }),
                    s3Url: Type.String({ description: 'The URL for the generated export file.' }),
                    state: Type.Union(
                      [
                        Type.Literal('in_progress'),
                        Type.Literal('failed'),
                        Type.Literal('succeeded'),
                      ],
                      {
                        description:
                          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
                      },
                    ),
                    type: Type.Union(
                      [Type.Literal('all'), Type.Literal('failures'), Type.Literal('successes')],
                      {
                        description:
                          'The export file type, which can be `all`, `failures` or `successes`.',
                      },
                    ),
                    uploadId: UplIdSchema,
                  }),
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
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
