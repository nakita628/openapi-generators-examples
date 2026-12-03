import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeNotebookInstanceLifecycleConfig',
  postXAmzTargetSageMakerDescribeNotebookInstanceLifecycleConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
