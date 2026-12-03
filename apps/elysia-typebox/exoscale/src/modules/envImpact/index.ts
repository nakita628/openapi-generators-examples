import { Elysia } from 'elysia'
import {
  EnvImpactDetailSchema,
  EnvImpactIndicatorSchema,
  EnvImpactReportSchema,
  EnvMetadataEntrySchema,
  EnvProductSchema,
} from '../../components/schemas'
import { EnvImpactModel } from './model'

export const envImpact = new Elysia()
  .model({
    EnvImpactDetail: EnvImpactDetailSchema,
    EnvImpactIndicator: EnvImpactIndicatorSchema,
    EnvImpactReport: EnvImpactReportSchema,
    EnvMetadataEntry: EnvMetadataEntrySchema,
    EnvProduct: EnvProductSchema,
  })
  .get('/env-impact/:period', ({ params }) => { throw new Error('Not implemented') }, {
    params: EnvImpactModel.getEnvImpactParams,
    response: { 200: 'EnvImpactReport' },
    detail: {
      tags: ['organization'],
      summary: '[BETA] Retrieve organization environmental impact reports',
      description: '[BETA] Returns environmental impact reports for an organization',
      operationId: 'get-env-impact',
    },
  })
