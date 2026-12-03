import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler } from '../routes'

export const xAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
  postXAmzTargetInspectorServiceRemoveAttributesFromFindingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
