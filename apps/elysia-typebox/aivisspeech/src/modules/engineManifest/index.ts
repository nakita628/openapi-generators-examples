import { Elysia } from 'elysia'
import {
  EngineManifestSchema,
  LicenseInfoSchema,
  SupportedFeaturesSchema,
  UpdateInfoSchema,
} from '../../components/schemas'
import { EngineManifestModel } from './model'

export const engineManifest = new Elysia()
  .model({
    EngineManifest: EngineManifestSchema,
    LicenseInfo: LicenseInfoSchema,
    SupportedFeatures: SupportedFeaturesSchema,
    UpdateInfo: UpdateInfoSchema,
  })
  .get('/engine_manifest', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EngineManifest' },
    detail: {
      tags: ['その他'],
      summary: 'Engine Manifest',
      description: 'エンジンマニフェストを取得します。',
      operationId: 'engine_manifest',
    },
  })
