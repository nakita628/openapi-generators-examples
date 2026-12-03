import { Hono } from 'hono'
import { postXAmzTargetSageMakerRenderUiTemplateHandler } from '../routes'

export const xAmzTargetSageMakerRenderUiTemplateHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RenderUiTemplate',
  postXAmzTargetSageMakerRenderUiTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
