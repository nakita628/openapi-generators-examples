import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceGetTelemetryMetadataHandler } from '../routes'

export const xAmzTargetInspectorServiceGetTelemetryMetadataHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetTelemetryMetadata',
  postXAmzTargetInspectorServiceGetTelemetryMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
