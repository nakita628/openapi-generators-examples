import { t, type UnwrapSchema } from 'elysia'

export const SystemModel = {
  getSystemResponse200: t.Object(
    {
      ApiVersion: t.Optional(t.Number({ description: 'Version of the REST API' })),
      CheckRevisions: t.Optional(
        t.Boolean({
          description:
            'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
        }),
      ),
      DatabaseBackendPlugin: t.Optional(
        t.String({
          description:
            'Information about the installed database index plugin (`null` if no such plugin is installed)',
        }),
      ),
      DatabaseServerIdentifier: t.Optional(
        t.String({
          description:
            'ID of the server in the database (when running multiple Orthanc on the same DB)',
        }),
      ),
      DatabaseVersion: t.Optional(
        t.Number({
          description:
            'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
        }),
      ),
      DicomAet: t.Optional(t.String({ description: 'The DICOM AET of Orthanc' })),
      DicomPort: t.Optional(t.Number({ description: 'The port to the DICOM server of Orthanc' })),
      HttpPort: t.Optional(t.Number({ description: 'The port to the HTTP server of Orthanc' })),
      IngestTranscoding: t.Optional(
        t.String({
          description:
            'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
        }),
      ),
      IsHttpServerSecure: t.Optional(
        t.Boolean({
          description:
            'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
        }),
      ),
      MainDicomTags: t.Optional(
        t.Object(
          {},
          {
            description:
              'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
          },
        ),
      ),
      MaximumStorageMode: t.Optional(
        t.String({ description: 'The configured MaximumStorageMode (new in Orthanc 1.11.3)' }),
      ),
      MaximumStorageSize: t.Optional(
        t.Number({
          description: 'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
        }),
      ),
      Name: t.Optional(
        t.String({
          description: 'The name of the Orthanc server, cf. the `Name` configuration option',
        }),
      ),
      OverwriteInstances: t.Optional(
        t.Boolean({
          description: 'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
        }),
      ),
      PluginsEnabled: t.Optional(
        t.Boolean({ description: 'Whether Orthanc was built with support for plugins' }),
      ),
      StorageAreaPlugin: t.Optional(
        t.String({
          description:
            'Information about the installed storage area plugin (`null` if no such plugin is installed)',
        }),
      ),
      StorageCompression: t.Optional(
        t.Boolean({
          description: 'Whether storage compression is enabled (new in Orthanc 1.11.0)',
        }),
      ),
      Version: t.Optional(t.String({ description: 'Version of Orthanc' })),
    },
    {
      example: {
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
      description: '',
    },
  ),
} as const

export type SystemModel = { [k in keyof typeof SystemModel]: UnwrapSchema<(typeof SystemModel)[k]> }
