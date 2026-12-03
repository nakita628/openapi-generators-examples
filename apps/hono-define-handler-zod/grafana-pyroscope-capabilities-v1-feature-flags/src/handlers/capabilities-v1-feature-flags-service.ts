import { Hono } from 'hono'
import { postCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsHandler } from '../routes'

export const capabilitiesV1FeatureFlagsServiceHandler = new Hono().post(
  '/capabilities.v1.FeatureFlagsService/GetFeatureFlags',
  postCapabilitiesV1FeatureFlagsServiceGetFeatureFlagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
