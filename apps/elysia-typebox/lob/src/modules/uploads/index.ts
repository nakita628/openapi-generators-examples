import { Elysia, t } from 'elysia'
import {
  CmpIdSchema,
  CountSchema,
  ErrorSchema,
  ExIdSchema,
  FailureStatusCodeSchema,
  MergeVariableColumnMappingSchema,
  OptionalAddressColumnMappingSchema,
  RequiredAddressColumnMappingSchema,
  UplIdSchema,
  UploadSchema,
  UploadCreateExportSchema,
  UploadFileSchema,
  UploadStateSchema,
  UploadUpdatableSchema,
  UploadWritableSchema,
  UploadsMetadataSchema,
} from '../../components/schemas'
import { UploadsModel } from './model'

export const uploads = new Elysia()
  .model({
    CmpId: CmpIdSchema,
    Count: CountSchema,
    Error: ErrorSchema,
    ExId: ExIdSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    MergeVariableColumnMapping: MergeVariableColumnMappingSchema,
    OptionalAddressColumnMapping: OptionalAddressColumnMappingSchema,
    RequiredAddressColumnMapping: RequiredAddressColumnMappingSchema,
    UplId: UplIdSchema,
    Upload: UploadSchema,
    UploadCreateExport: UploadCreateExportSchema,
    UploadFile: UploadFileSchema,
    UploadState: UploadStateSchema,
    UploadUpdatable: UploadUpdatableSchema,
    UploadWritable: UploadWritableSchema,
    UploadsMetadata: UploadsMetadataSchema,
  })
  .get('/uploads', ({ query }) => { throw new Error('Not implemented') }, {
    query: UploadsModel.uploads_listQuery,
    response: { 200: UploadsModel.uploads_listResponse200 },
    detail: {
      tags: ['Uploads'],
      summary: 'List',
      description: 'Returns a list of your uploads. Optionally, filter uploads by campaign.',
      operationId: 'uploads_list',
    },
  })
  .post('/uploads', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadWritable',
    response: { 201: t.Void(), 422: UploadsModel.upload_createResponse422 },
    detail: {
      tags: ['Uploads'],
      summary: 'Create',
      description: 'Creates a new upload with the provided properties.',
      operationId: 'upload_create',
    },
  })
  .get('/uploads/:upl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.upload_retrieveParams,
    response: { 200: t.Void(), 404: 'Error', 422: UploadsModel.upload_retrieveResponse422 },
    detail: {
      tags: ['Uploads'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing upload. You need only supply the unique upload identifier that was returned upon upload creation.',
      operationId: 'upload_retrieve',
    },
  })
  .delete('/uploads/:upl_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.upload_deleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Uploads'],
      summary: 'Delete',
      description:
        'Delete an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      operationId: 'upload_delete',
    },
  })
  .patch('/uploads/:upl_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.upload_updateParams,
    body: 'UploadUpdatable',
    response: { 200: t.Void(), 404: 'Error', 422: UploadsModel.upload_updateResponse422 },
    detail: {
      tags: ['Uploads'],
      summary: 'Update',
      description:
        'Update the details of an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      operationId: 'upload_update',
    },
  })
  .post('/uploads/:upl_id/file', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.upload_fileParams,
    body: UploadsModel.upload_fileBody,
    response: { 202: 'UploadFile', 422: UploadsModel.upload_fileResponse422 },
    detail: {
      tags: ['Uploads'],
      summary: 'Upload file',
      description:
        'Upload an [audience file](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide) and associate it with an upload.',
      operationId: 'upload_file',
    },
  })
  .post('/uploads/:upl_id/exports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.upload_export_createParams,
    body: UploadsModel.upload_export_createBody,
    response: { 200: 'UploadCreateExport', '4XX': UploadsModel.upload_export_createResponse4XX },
    detail: {
      tags: ['Uploads'],
      summary: 'Create Export',
      description:
        'Campaign Exports can help you understand exactly which records in a campaign could not be created. By initiating and retrieving an export, you will get row-by-row errors for your campaign. For a step-by-step walkthrough of creating a campaign and exporting failures, see our [Campaigns Guide](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).\n\nCreate an export file associated with an upload.',
      operationId: 'upload_export_create',
    },
  })
  .get('/uploads/:upl_id/report', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.report_retrieveParams,
    query: UploadsModel.report_retrieveQuery,
    response: { 200: UploadsModel.report_retrieveResponse200, 404: 'Error' },
    detail: {
      tags: ['Uploads'],
      summary: 'Retrieve Line Item Report',
      description:
        "Retrieves the line item data for each row from the csv file associated with the upload id record. NOTE: This endpoint is currently feature flagged. Please reach out to Lob's support team if you  would like access to this API endpoint.",
      operationId: 'report_retrieve',
    },
  })
  .get('/uploads/:upl_id/exports/:ex_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UploadsModel.export_retrieveParams,
    response: { 200: UploadsModel.export_retrieveResponse200 },
    detail: {
      tags: ['Uploads'],
      summary: 'Retrieve Export',
      description:
        "Retrieves the details of an existing export. You need only supply the unique export identifier that was returned upon export creation. If you try retrieving an export immediately after creating one (i.e., before we're done processing the export), you will get back an export object with `state = in_progress`.",
      operationId: 'export_retrieve',
    },
  })
