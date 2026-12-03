import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.partial(
                  v.object({
                    CountInstances: v.pipe(
                      v.number(),
                      v.description('Number of DICOM instances stored in Orthanc'),
                    ),
                    CountPatients: v.pipe(
                      v.number(),
                      v.description('Number of patients stored in Orthanc'),
                    ),
                    CountSeries: v.pipe(
                      v.number(),
                      v.description('Number of DICOM series stored in Orthanc'),
                    ),
                    CountStudies: v.pipe(
                      v.number(),
                      v.description('Number of DICOM studies stored in Orthanc'),
                    ),
                    TotalDiskSize: v.pipe(
                      v.string(),
                      v.description('Size of the storage area (in bytes)'),
                    ),
                    TotalDiskSizeMB: v.pipe(
                      v.number(),
                      v.description('Size of the storage area (in megabytes)'),
                    ),
                    TotalUncompressedSize: v.pipe(
                      v.string(),
                      v.description(
                        'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
                      ),
                    ),
                    TotalUncompressedSizeMB: v.pipe(
                      v.number(),
                      v.description('Total size of all the files once uncompressed (in megabytes)'),
                    ),
                  }),
                ),
                v.description(''),
                v.metadata({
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
