import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAliasesHandler } from '../routes'

export const xAmzTargetSageMakerListAliasesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAliases',
  postXAmzTargetSageMakerListAliasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
