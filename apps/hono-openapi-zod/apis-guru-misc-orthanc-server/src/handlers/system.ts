import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  ApiVersion: z
                    .number()
                    .meta({ description: 'Version of the REST API' })
                    .exactOptional(),
                  CheckRevisions: z
                    .boolean()
                    .meta({
                      description:
                        'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
                    })
                    .exactOptional(),
                  DatabaseBackendPlugin: z
                    .string()
                    .meta({
                      description:
                        'Information about the installed database index plugin (`null` if no such plugin is installed)',
                    })
                    .exactOptional(),
                  DatabaseServerIdentifier: z
                    .string()
                    .meta({
                      description:
                        'ID of the server in the database (when running multiple Orthanc on the same DB)',
                    })
                    .exactOptional(),
                  DatabaseVersion: z
                    .number()
                    .meta({
                      description:
                        'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
                    })
                    .exactOptional(),
                  DicomAet: z
                    .string()
                    .meta({ description: 'The DICOM AET of Orthanc' })
                    .exactOptional(),
                  DicomPort: z
                    .number()
                    .meta({ description: 'The port to the DICOM server of Orthanc' })
                    .exactOptional(),
                  HttpPort: z
                    .number()
                    .meta({ description: 'The port to the HTTP server of Orthanc' })
                    .exactOptional(),
                  IngestTranscoding: z
                    .string()
                    .meta({
                      description:
                        'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
                    })
                    .exactOptional(),
                  IsHttpServerSecure: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
                    })
                    .exactOptional(),
                  MainDicomTags: z
                    .object({})
                    .meta({
                      description:
                        'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
                    })
                    .exactOptional(),
                  MaximumStorageMode: z
                    .string()
                    .meta({
                      description: 'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
                    })
                    .exactOptional(),
                  MaximumStorageSize: z
                    .number()
                    .meta({
                      description:
                        'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
                    })
                    .exactOptional(),
                  Name: z
                    .string()
                    .meta({
                      description:
                        'The name of the Orthanc server, cf. the `Name` configuration option',
                    })
                    .exactOptional(),
                  OverwriteInstances: z
                    .boolean()
                    .meta({
                      description:
                        'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
                    })
                    .exactOptional(),
                  PluginsEnabled: z
                    .boolean()
                    .meta({ description: 'Whether Orthanc was built with support for plugins' })
                    .exactOptional(),
                  StorageAreaPlugin: z
                    .string()
                    .meta({
                      description:
                        'Information about the installed storage area plugin (`null` if no such plugin is installed)',
                    })
                    .exactOptional(),
                  StorageCompression: z
                    .boolean()
                    .meta({
                      description: 'Whether storage compression is enabled (new in Orthanc 1.11.0)',
                    })
                    .exactOptional(),
                  Version: z.string().meta({ description: 'Version of Orthanc' }).exactOptional(),
                })
                .meta({
                  description: '',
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
