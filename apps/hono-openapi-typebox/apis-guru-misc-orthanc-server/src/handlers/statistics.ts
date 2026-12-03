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

export const statisticsHandler = new Hono().get(
  '/statistics',
  describeRoute({
    deprecated: false,
    description: 'Get statistics related to the database of Orthanc',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    CountInstances: Type.Optional(
                      Type.Number({ description: 'Number of DICOM instances stored in Orthanc' }),
                    ),
                    CountPatients: Type.Optional(
                      Type.Number({ description: 'Number of patients stored in Orthanc' }),
                    ),
                    CountSeries: Type.Optional(
                      Type.Number({ description: 'Number of DICOM series stored in Orthanc' }),
                    ),
                    CountStudies: Type.Optional(
                      Type.Number({ description: 'Number of DICOM studies stored in Orthanc' }),
                    ),
                    TotalDiskSize: Type.Optional(
                      Type.String({ description: 'Size of the storage area (in bytes)' }),
                    ),
                    TotalDiskSizeMB: Type.Optional(
                      Type.Number({ description: 'Size of the storage area (in megabytes)' }),
                    ),
                    TotalUncompressedSize: Type.Optional(
                      Type.String({
                        description:
                          'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
                      }),
                    ),
                    TotalUncompressedSizeMB: Type.Optional(
                      Type.Number({
                        description: 'Total size of all the files once uncompressed (in megabytes)',
                      }),
                    ),
                  },
                  {
                    description: '',
                    examples: [
                      {
                        CountInstances: 2552,
                        CountPatients: 8,
                        CountSeries: 26,
                        CountStudies: 8,
                        TotalDiskSize: '1068132148',
                        TotalDiskSizeMB: 1018,
                        TotalUncompressedSize: '1068132148',
                        TotalUncompressedSizeMB: 1018,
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
    summary: 'Get database statistics',
    tags: ['System'],
  }),
  (c) => { throw new Error('Not implemented') },
)
