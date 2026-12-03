import { Hono } from 'hono'
import { postXAmzTargetSageMakerListStudioLifecycleConfigsHandler } from '../routes'

export const xAmzTargetSageMakerListStudioLifecycleConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListStudioLifecycleConfigs',
  postXAmzTargetSageMakerListStudioLifecycleConfigsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
