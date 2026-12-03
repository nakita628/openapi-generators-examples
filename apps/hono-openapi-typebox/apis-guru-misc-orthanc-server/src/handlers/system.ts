import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    ApiVersion: Type.Optional(
                      Type.Number({ description: 'Version of the REST API' }),
                    ),
                    CheckRevisions: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether Orthanc handle revisions of metadata and attachments to deal with multiple writers (new in Orthanc 1.9.2)',
                      }),
                    ),
                    DatabaseBackendPlugin: Type.Optional(
                      Type.String({
                        description:
                          'Information about the installed database index plugin (`null` if no such plugin is installed)',
                      }),
                    ),
                    DatabaseServerIdentifier: Type.Optional(
                      Type.String({
                        description:
                          'ID of the server in the database (when running multiple Orthanc on the same DB)',
                      }),
                    ),
                    DatabaseVersion: Type.Optional(
                      Type.Number({
                        description:
                          'Version of the database: https://book.orthanc-server.com/developers/db-versioning.html',
                      }),
                    ),
                    DicomAet: Type.Optional(
                      Type.String({ description: 'The DICOM AET of Orthanc' }),
                    ),
                    DicomPort: Type.Optional(
                      Type.Number({ description: 'The port to the DICOM server of Orthanc' }),
                    ),
                    HttpPort: Type.Optional(
                      Type.Number({ description: 'The port to the HTTP server of Orthanc' }),
                    ),
                    IngestTranscoding: Type.Optional(
                      Type.String({
                        description:
                          'Whether instances are transcoded when ingested into Orthanc (`` if no transcoding is performed) (new in Orthanc 1.11.0)',
                      }),
                    ),
                    IsHttpServerSecure: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether the REST API is properly secured (assuming no reverse proxy is in use): https://book.orthanc-server.com/faq/security.html#securing-the-http-server',
                      }),
                    ),
                    MainDicomTags: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'The list of MainDicomTags saved in DB for each resource level (new in Orthanc 1.11.0)',
                        },
                      ),
                    ),
                    MaximumStorageMode: Type.Optional(
                      Type.String({
                        description: 'The configured MaximumStorageMode (new in Orthanc 1.11.3)',
                      }),
                    ),
                    MaximumStorageSize: Type.Optional(
                      Type.Number({
                        description:
                          'The configured MaximumStorageSize in MB (new in Orthanc 1.11.3)',
                      }),
                    ),
                    Name: Type.Optional(
                      Type.String({
                        description:
                          'The name of the Orthanc server, cf. the `Name` configuration option',
                      }),
                    ),
                    OverwriteInstances: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether instances are overwritten when re-ingested (new in Orthanc 1.11.0)',
                      }),
                    ),
                    PluginsEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'Whether Orthanc was built with support for plugins',
                      }),
                    ),
                    StorageAreaPlugin: Type.Optional(
                      Type.String({
                        description:
                          'Information about the installed storage area plugin (`null` if no such plugin is installed)',
                      }),
                    ),
                    StorageCompression: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether storage compression is enabled (new in Orthanc 1.11.0)',
                      }),
                    ),
                    Version: Type.Optional(Type.String({ description: 'Version of Orthanc' })),
                  },
                  {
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
                  },
                ),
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
