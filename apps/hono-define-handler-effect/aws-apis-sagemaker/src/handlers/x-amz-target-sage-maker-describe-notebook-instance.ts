import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeNotebookInstanceHandler } from '../routes'

export const xAmzTargetSageMakerDescribeNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeNotebookInstance',
  postXAmzTargetSageMakerDescribeNotebookInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
