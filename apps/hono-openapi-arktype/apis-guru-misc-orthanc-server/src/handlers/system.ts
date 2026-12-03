import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'ApiVersion?': type('number').describe('Version of the REST API'),
                'CheckRevisions?': type('boolean').describe(
                  'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
                ),
                'DatabaseBackendPlugin?': type('string').describe(
                  'Information about the installed database index plugin (`null` if no such plugin is installed)',
                ),
                'DatabaseServerIdentifier?': type('string').describe(
                  'ID of the server in the database (when running multiple Orthanc on the same DB)',
                ),
                'DatabaseVersion?': type('number').describe(
                  'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
                ),
                'DicomAet?': type('string').describe('The DICOM AET of Orthanc'),
                'DicomPort?': type('number').describe('The port to the DICOM server of Orthanc'),
                'HttpPort?': type('number').describe('The port to the HTTP server of Orthanc'),
                'IngestTranscoding?': type('string').describe(
                  'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
                ),
                'IsHttpServerSecure?': type('boolean').describe(
                  'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
                ),
                'MainDicomTags?': type({}).describe(
                  'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
                ),
                'MaximumStorageMode?': type('string').describe(
                  'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
                ),
                'MaximumStorageSize?': type('number').describe(
                  'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
                ),
                'Name?': type('string').describe(
                  'The name of the Orthanc server, cf. the `Name` configuration option',
                ),
                'OverwriteInstances?': type('boolean').describe(
                  'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
                ),
                'PluginsEnabled?': type('boolean').describe(
                  'Whether Orthanc was built with support for plugins',
                ),
                'StorageAreaPlugin?': type('string').describe(
                  'Information about the installed storage area plugin (`null` if no such plugin is installed)',
                ),
                'StorageCompression?': type('boolean').describe(
                  'Whether storage compression is enabled (new in Orthanc 1.11.0)',
                ),
                'Version?': type('string').describe('Version of Orthanc'),
              }).describe(''),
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
