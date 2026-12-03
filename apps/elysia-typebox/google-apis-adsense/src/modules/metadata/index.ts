import { Elysia } from 'elysia'
import { MetadataSchema, ReportingMetadataEntrySchema } from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({ Metadata: MetadataSchema, ReportingMetadataEntry: ReportingMetadataEntrySchema })
  .get('/metadata/dimensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.adsenseMetadataDimensionsListQuery,
    response: { 200: 'Metadata' },
    detail: {
      tags: ['metadata'],
      description: 'List the metadata for the dimensions available to this AdSense account.',
      operationId: 'adsense.metadata.dimensions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/metadata/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.adsenseMetadataMetricsListQuery,
    response: { 200: 'Metadata' },
    detail: {
      tags: ['metadata'],
      description: 'List the metadata for the metrics available to this AdSense account.',
      operationId: 'adsense.metadata.metrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
