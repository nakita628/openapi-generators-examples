import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.partial(
                  v.object({
                    ApiVersion: v.pipe(v.number(), v.description('Version of the REST API')),
                    CheckRevisions: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
                      ),
                    ),
                    DatabaseBackendPlugin: v.pipe(
                      v.string(),
                      v.description(
                        'Information about the installed database index plugin (`null` if no such plugin is installed)',
                      ),
                    ),
                    DatabaseServerIdentifier: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the server in the database (when running multiple Orthanc on the same DB)',
                      ),
                    ),
                    DatabaseVersion: v.pipe(
                      v.number(),
                      v.description(
                        'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
                      ),
                    ),
                    DicomAet: v.pipe(v.string(), v.description('The DICOM AET of Orthanc')),
                    DicomPort: v.pipe(
                      v.number(),
                      v.description('The port to the DICOM server of Orthanc'),
                    ),
                    HttpPort: v.pipe(
                      v.number(),
                      v.description('The port to the HTTP server of Orthanc'),
                    ),
                    IngestTranscoding: v.pipe(
                      v.string(),
                      v.description(
                        'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
                      ),
                    ),
                    IsHttpServerSecure: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
                      ),
                    ),
                    MainDicomTags: v.pipe(
                      v.object({}),
                      v.description(
                        'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
                      ),
                    ),
                    MaximumStorageMode: v.pipe(
                      v.string(),
                      v.description('The configured MaximumStorageMode (new in Orthanc 1.11.3)'),
                    ),
                    MaximumStorageSize: v.pipe(
                      v.number(),
                      v.description(
                        'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
                      ),
                    ),
                    Name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the Orthanc server, cf. the `Name` configuration option',
                      ),
                    ),
                    OverwriteInstances: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
                      ),
                    ),
                    PluginsEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether Orthanc was built with support for plugins'),
                    ),
                    StorageAreaPlugin: v.pipe(
                      v.string(),
                      v.description(
                        'Information about the installed storage area plugin (`null` if no such plugin is installed)',
                      ),
                    ),
                    StorageCompression: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether storage compression is enabled (new in Orthanc 1.11.0)',
                      ),
                    ),
                    Version: v.pipe(v.string(), v.description('Version of Orthanc')),
                  }),
                ),
                v.description(''),
                v.metadata({
                  examples: [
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
