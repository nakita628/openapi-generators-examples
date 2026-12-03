import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const systemHandler = new Hono().get(
  '/system',
  describeRoute({
    deprecated: false,
    description: 'Get system information about Orthanc',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ApiVersion: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'Version of the REST API' }),
                  ),
                  CheckRevisions: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
                    }),
                  ),
                  DatabaseBackendPlugin: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Information about the installed database index plugin (`null` if no such plugin is installed)',
                    }),
                  ),
                  DatabaseServerIdentifier: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'ID of the server in the database (when running multiple Orthanc on the same DB)',
                    }),
                  ),
                  DatabaseVersion: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
                    }),
                  ),
                  DicomAet: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The DICOM AET of Orthanc' }),
                  ),
                  DicomPort: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The port to the DICOM server of Orthanc',
                    }),
                  ),
                  HttpPort: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The port to the HTTP server of Orthanc',
                    }),
                  ),
                  IngestTranscoding: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
                    }),
                  ),
                  IsHttpServerSecure: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
                    }),
                  ),
                  MainDicomTags: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
                    }),
                  ),
                  MaximumStorageMode: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
                    }),
                  ),
                  MaximumStorageSize: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
                    }),
                  ),
                  Name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The name of the Orthanc server, cf. the `Name` configuration option',
                    }),
                  ),
                  OverwriteInstances: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
                    }),
                  ),
                  PluginsEnabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether Orthanc was built with support for plugins',
                    }),
                  ),
                  StorageAreaPlugin: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Information about the installed storage area plugin (`null` if no such plugin is installed)',
                    }),
                  ),
                  StorageCompression: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether storage compression is enabled (new in Orthanc 1.11.0)',
                    }),
                  ),
                  Version: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Version of Orthanc' }),
                  ),
                }).annotate({
                  description: '',
                  jsonSchemaExamples: [
                    {
                      ApiVersion: 16,
                      CheckRevisions: false,
                      DatabaseBackendPlugin: null,
                      DatabaseVersion: 6,
                      DicomAet: 'ORTHANC',
                      DicomPort: 4242,
                      HttpPort: 8042,
                      IsHttpServerSecure: false,
                      Name: 'Orthanc Demo',
                      PluginsEnabled: true,
                      StorageAreaPlugin: null,
                      Version: '1.10.1',
                    },
                  ],
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    summary: 'Get system information',
    tags: ['System'],
  }),
  (c) => { throw new Error('Not implemented') },
)
