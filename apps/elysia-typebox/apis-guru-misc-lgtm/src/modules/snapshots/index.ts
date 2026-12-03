import { Elysia, t } from 'elysia'
import {
  AnalysisSchema,
  CodeReviewSchema,
  CodereviewAlertsSchema,
  CodereviewLanguagesSchema,
  LanguageStatsSchema,
  OperationSchema,
  ProjectSchema,
  QuerySchema,
  QueryPropertiesSchema,
  QueryjobSchema,
  QueryjobStatsSchema,
  UploadSessionSchema,
} from '../../components/schemas'
import { SnapshotsModel } from './model'

export const snapshots = new Elysia()
  .model({
    Analysis: AnalysisSchema,
    CodeReview: CodeReviewSchema,
    CodereviewAlerts: CodereviewAlertsSchema,
    CodereviewLanguages: CodereviewLanguagesSchema,
    LanguageStats: LanguageStatsSchema,
    Operation: OperationSchema,
    Project: ProjectSchema,
    Query: QuerySchema,
    QueryProperties: QueryPropertiesSchema,
    Queryjob: QueryjobSchema,
    QueryjobStats: QueryjobStatsSchema,
    UploadSession: UploadSessionSchema,
  })
  .put('/snapshots/uploads/:session-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.uploadPartParams,
    body: SnapshotsModel.uploadPartBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Snapshots'],
      summary: 'Upload snapshot',
      description:
        "Upload a database representing a snapshot of a codebase.  The database is sent in one or more parts. Each part is sent in the request body. \nUse the [`POST /snapshots/{project-id}/{language}`](https://lgtm.com/help/lgtm/api/api-v1#opIdinitSnapshotUpload) endpoint  to start an upload session before uploading a database part. Database parts must have been generated and prepared for upload using the CodeQL CLI or the QL command-line tools. For further information on exporting externally-built databases,  see [Preparing snapshots to upload to LGTM](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\nSplit large databases into multiple parts. Upload the parts by making a separate request for each part.  Don't upload the next part until you've successfully uploaded the previous part.\n\nIf the upload fails you should retry it with the same data.\n",
      operationId: 'uploadPart',
      security: [{ 'access-token': [] }],
    },
  })
  .post('/snapshots/uploads/:session-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.completeUploadParams,
    response: { 202: 'Operation' },
    detail: {
      tags: ['Snapshots'],
      summary: 'Complete snapshot upload session',
      description:
        'Completes the database upload by closing the upload session, upgrading the database if appropriate, and scheduling analysis of that snapshot of the codebase.\n\nYou can view the analysis progress and access the results using the `task-result-url`.\n',
      operationId: 'completeUpload',
      security: [{ 'access-token': [] }],
    },
  })
  .delete('/snapshots/uploads/:session-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.abortUploadParams,
    response: { 202: 'Operation' },
    detail: {
      tags: ['Snapshots'],
      summary: 'Abort database upload process',
      description:
        'Aborts the specified upload session and deletes any uploaded parts. After the session is aborted it cannot be restarted.\nIf any part uploads are in progress when the session is aborted, their data may not be deleted. To ensure that uploaded parts are deleted correctly, you should only abort an upload session after all part uploads have completed.\n',
      operationId: 'abortUpload',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/snapshots/:project-id/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.getSnapshotParams,
    response: { 303: t.Void() },
    detail: {
      tags: ['Snapshots'],
      summary: 'Download a snapshot',
      description:
        'Download a CodeQL database from LGTM, representing a snapshot of the codebase, to run queries in your IDE.\n\nThis endpoint works for projects that have been successfully analyzed for the language specified in the request.  A successful request redirects you to a URL for downloading a database that represents the code snapshot, as specified in the `Location:` header in the response. Therefore, your HTTP client should be configured to follow redirects. For example, if you are using `curl`, you can add the`-L` flag to the command.\n\nThe database is downloaded as a zip file that can be imported into an IDE equipped with a  CodeQL extension. The extension must be up to date to analyze databases downloaded from LGTM. For more information on running queries locally in your IDE, see [Runnning queries in your IDE](https://lgtm.com/help/lgtm/running-queries-ide). \n',
      operationId: 'getSnapshot',
      security: [{ 'access-token': [] }],
    },
  })
  .post('/snapshots/:project-id/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.initSnapshotUploadParams,
    query: SnapshotsModel.initSnapshotUploadQuery,
    response: { 200: 'UploadSession' },
    detail: {
      tags: ['Snapshots'],
      summary: 'Start snapshot upload session',
      description:
        "Start a session to upload an externally-built database (which represents a snapshot of a codebase) to a project on LGTM. \n\nThis endpoint works for projects that are already on LGTM, and the selected language of  the database must already be configured. The project must be configured with 'upload' analysis mode. You can upload a \"bundled\" CodeQL database or a database exported by  the QL command-line tools (`odasa`).\n\nIf your database was generated using a version of the  command line that is older than LGTM,  LGTM will try to upgrade and analyze it when the upload is complete. You can include cached predicates in the upload, but they are ignored as the cache is  repopulated after the database has been upgraded and analyzed. However, if you want to include results with your database, make sure the database is  compatible before you start the upload session.  Incompatible databases with results won't be upgraded and therefore cannot be uploaded.  For further information on externally-built databases,  see [Preparing snapshots to upload to LGTM using the QL command-line tools](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\n    \nWhen the upload session has been successfully started, upload the database to the  upload URL returned in the response. The database can be uploaded to the upload URL in parts using  the [`PUT /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIduploadPart) endpoint. After uploading all the parts you must call  the [`POST /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIdcompleteUpload) endpoint to complete the upload session.\n",
      operationId: 'initSnapshotUpload',
      security: [{ 'access-token': [] }],
    },
  })
