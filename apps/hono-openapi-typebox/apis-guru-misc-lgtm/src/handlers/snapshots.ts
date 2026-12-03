import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, UploadSessionSchema } from '../components'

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

export const snapshotsHandler = new Hono()
  .put(
    '/snapshots/uploads/:session-id',
    describeRoute({
      description:
        "Upload a database representing a snapshot of a codebase.  The database is sent in one or more parts. Each part is sent in the request body. \nUse the [`POST /snapshots/{project-id}/{language}`](https://lgtm.com/help/lgtm/api/api-v1#opIdinitSnapshotUpload) endpoint  to start an upload session before uploading a database part. Database parts must have been generated and prepared for upload using the CodeQL CLI or the QL command-line tools. For further information on exporting externally-built databases,  see [Preparing snapshots to upload to LGTM](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\nSplit large databases into multiple parts. Upload the parts by making a separate request for each part.  Don't upload the next part until you've successfully uploaded the previous part.\n\nIf the upload fails you should retry it with the same data.\n",
      operationId: 'uploadPart',
      responses: { '204': { description: 'Success.' } },
      security: [{ 'access-token': [] }],
      summary: 'Upload snapshot',
      tags: ['Snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'session-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/uploads/:session-id',
    describeRoute({
      description:
        'Completes the database upload by closing the upload session, upgrading the database if appropriate, and scheduling analysis of that snapshot of the codebase.\n\nYou can view the analysis progress and access the results using the `task-result-url`.\n',
      operationId: 'completeUpload',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                analysisRequestExample: { $ref: '#/components/examples/analysisRequestExample' },
              },
              schema: resolver(toStandardSchemaV1(OperationSchema)),
            },
          },
          description: 'Accepted. Analysis triggered. Tracking data returned.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Complete snapshot upload session',
      tags: ['Snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'session-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/uploads/:session-id',
    describeRoute({
      description:
        'Aborts the specified upload session and deletes any uploaded parts. After the session is aborted it cannot be restarted.\nIf any part uploads are in progress when the session is aborted, their data may not be deleted. To ensure that uploaded parts are deleted correctly, you should only abort an upload session after all part uploads have completed.\n',
      operationId: 'abortUpload',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: {
                abortUploadoperation: {
                  description:
                    'A summary of the aborted upload session. Aborted sessions have an analysis status of `failure` in the API response and in LGTM.',
                  summary: 'An aborted upload session.',
                  value: {
                    'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
                    id: 'ec741d71eeb55250ddca33800f0ee06e77ccfd7f',
                    languages: [{ language: 'java', status: 'failure' }],
                    'log-url':
                      'https://lgtm.example.com/projects/g/apache/commons-io/logs/analysis/ec741d71eeb55250ddca33800f0ee06e77ccfd7f',
                    project: {
                      id: 1548859144386,
                      name: 'apache/commons-io',
                      url: 'https://lgtm.example.com/projects/g/apache/commons-io',
                      'url-identifier': 'g/apache/commons-io',
                    },
                    'results-url':
                      'https://lgtm.example.com/projects/g/apache/commons-io/analysis/ec741d71eeb55250ddca33800f0ee06e77ccfd7f/files',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(OperationSchema)),
            },
          },
          description: 'Aborted.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Abort database upload process',
      tags: ['Snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'session-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:project-id/:language',
    describeRoute({
      description:
        'Download a CodeQL database from LGTM, representing a snapshot of the codebase, to run queries in your IDE.\n\nThis endpoint works for projects that have been successfully analyzed for the language specified in the request.  A successful request redirects you to a URL for downloading a database that represents the code snapshot, as specified in the `Location:` header in the response. Therefore, your HTTP client should be configured to follow redirects. For example, if you are using `curl`, you can add the`-L` flag to the command.\n\nThe database is downloaded as a zip file that can be imported into an IDE equipped with a  CodeQL extension. The extension must be up to date to analyze databases downloaded from LGTM. For more information on running queries locally in your IDE, see [Runnning queries in your IDE](https://lgtm.com/help/lgtm/running-queries-ide). \n',
      operationId: 'getSnapshot',
      responses: {
        '303': {
          description:
            'Redirects to a URL for downloading the CodeQL database as indicated by the `Location:` header.',
          headers: {
            Location: {
              explode: false,
              schema: { format: 'uri', type: 'string' },
              style: 'simple',
            },
          },
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Download a snapshot',
      tags: ['Snapshots'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'project-id': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          language: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:project-id/:language',
    describeRoute({
      description:
        "Start a session to upload an externally-built database (which represents a snapshot of a codebase) to a project on LGTM. \n\nThis endpoint works for projects that are already on LGTM, and the selected language of  the database must already be configured. The project must be configured with 'upload' analysis mode. You can upload a \"bundled\" CodeQL database or a database exported by  the QL command-line tools (`odasa`).\n\nIf your database was generated using a version of the  command line that is older than LGTM,  LGTM will try to upgrade and analyze it when the upload is complete. You can include cached predicates in the upload, but they are ignored as the cache is  repopulated after the database has been upgraded and analyzed. However, if you want to include results with your database, make sure the database is  compatible before you start the upload session.  Incompatible databases with results won't be upgraded and therefore cannot be uploaded.  For further information on externally-built databases,  see [Preparing snapshots to upload to LGTM using the QL command-line tools](https://help.semmle.com/wiki/display/SD/Preparing+snapshots+to+upload+to+LGTM).\n\n    \nWhen the upload session has been successfully started, upload the database to the  upload URL returned in the response. The database can be uploaded to the upload URL in parts using  the [`PUT /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIduploadPart) endpoint. After uploading all the parts you must call  the [`POST /snapshots/uploads/{session-id}`](https://lgtm.com/help/lgtm/api/api-v1#opIdcompleteUpload) endpoint to complete the upload session.\n",
      operationId: 'initSnapshotUpload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UploadSessionSchema)) },
          },
          description: 'Success.',
        },
      },
      security: [{ 'access-token': [] }],
      summary: 'Start snapshot upload session',
      tags: ['Snapshots'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'project-id': Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          language: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          commit: Type.String(),
          date: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
