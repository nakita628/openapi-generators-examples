import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  CountInstances: z
                    .number()
                    .meta({ description: 'Number of DICOM instances stored in Orthanc' })
                    .exactOptional(),
                  CountPatients: z
                    .number()
                    .meta({ description: 'Number of patients stored in Orthanc' })
                    .exactOptional(),
                  CountSeries: z
                    .number()
                    .meta({ description: 'Number of DICOM series stored in Orthanc' })
                    .exactOptional(),
                  CountStudies: z
                    .number()
                    .meta({ description: 'Number of DICOM studies stored in Orthanc' })
                    .exactOptional(),
                  TotalDiskSize: z
                    .string()
                    .meta({ description: 'Size of the storage area (in bytes)' })
                    .exactOptional(),
                  TotalDiskSizeMB: z
                    .number()
                    .meta({ description: 'Size of the storage area (in megabytes)' })
                    .exactOptional(),
                  TotalUncompressedSize: z
                    .string()
                    .meta({
                      description:
                        'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
                    })
                    .exactOptional(),
                  TotalUncompressedSizeMB: z
                    .number()
                    .meta({
                      description: 'Total size of all the files once uncompressed (in megabytes)',
                    })
                    .exactOptional(),
                })
                .meta({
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
                }),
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
