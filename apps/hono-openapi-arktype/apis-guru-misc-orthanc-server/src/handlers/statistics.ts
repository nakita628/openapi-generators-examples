import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'CountInstances?': type('number').describe(
                  'Number of DICOM instances stored in Orthanc',
                ),
                'CountPatients?': type('number').describe('Number of patients stored in Orthanc'),
                'CountSeries?': type('number').describe('Number of DICOM series stored in Orthanc'),
                'CountStudies?': type('number').describe(
                  'Number of DICOM studies stored in Orthanc',
                ),
                'TotalDiskSize?': type('string').describe('Size of the storage area (in bytes)'),
                'TotalDiskSizeMB?': type('number').describe(
                  'Size of the storage area (in megabytes)',
                ),
                'TotalUncompressedSize?': type('string').describe(
                  'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
                ),
                'TotalUncompressedSizeMB?': type('number').describe(
                  'Total size of all the files once uncompressed (in megabytes)',
                ),
              }).describe(''),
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
