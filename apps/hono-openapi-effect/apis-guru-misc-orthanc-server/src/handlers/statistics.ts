import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  CountInstances: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Number of DICOM instances stored in Orthanc',
                    }),
                  ),
                  CountPatients: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'Number of patients stored in Orthanc' }),
                  ),
                  CountSeries: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Number of DICOM series stored in Orthanc',
                    }),
                  ),
                  CountStudies: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Number of DICOM studies stored in Orthanc',
                    }),
                  ),
                  TotalDiskSize: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Size of the storage area (in bytes)' }),
                  ),
                  TotalDiskSizeMB: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Size of the storage area (in megabytes)',
                    }),
                  ),
                  TotalUncompressedSize: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
                    }),
                  ),
                  TotalUncompressedSizeMB: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Total size of all the files once uncompressed (in megabytes)',
                    }),
                  ),
                }).annotate({
                  description: '',
                  jsonSchemaExamples: [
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
                }),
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
