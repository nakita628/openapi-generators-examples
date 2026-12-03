import { t, type UnwrapSchema } from 'elysia'

export const StatisticsModel = {
  getStatisticsResponse200: t.Object(
    {
      CountInstances: t.Optional(
        t.Number({ description: 'Number of DICOM instances stored in Orthanc' }),
      ),
      CountPatients: t.Optional(t.Number({ description: 'Number of patients stored in Orthanc' })),
      CountSeries: t.Optional(
        t.Number({ description: 'Number of DICOM series stored in Orthanc' }),
      ),
      CountStudies: t.Optional(
        t.Number({ description: 'Number of DICOM studies stored in Orthanc' }),
      ),
      TotalDiskSize: t.Optional(t.String({ description: 'Size of the storage area (in bytes)' })),
      TotalDiskSizeMB: t.Optional(
        t.Number({ description: 'Size of the storage area (in megabytes)' }),
      ),
      TotalUncompressedSize: t.Optional(
        t.String({
          description:
            'Total size of all the files once uncompressed (in bytes). This corresponds to `TotalDiskSize` if no compression is enabled, cf. `StorageCompression` configuration option',
        }),
      ),
      TotalUncompressedSizeMB: t.Optional(
        t.Number({ description: 'Total size of all the files once uncompressed (in megabytes)' }),
      ),
    },
    {
      example: {
        CountInstances: 2552,
        CountPatients: 8,
        CountSeries: 26,
        CountStudies: 8,
        TotalDiskSize: '1068132148',
        TotalDiskSizeMB: 1018,
        TotalUncompressedSize: '1068132148',
        TotalUncompressedSizeMB: 1018,
      },
      description: '',
    },
  ),
} as const

export type StatisticsModel = {
  [k in keyof typeof StatisticsModel]: UnwrapSchema<(typeof StatisticsModel)[k]>
}
