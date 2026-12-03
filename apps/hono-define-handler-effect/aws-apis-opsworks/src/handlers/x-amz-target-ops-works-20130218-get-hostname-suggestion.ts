import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218GetHostnameSuggestionHandler } from '../routes'

export const xAmzTargetOpsWorks20130218GetHostnameSuggestionHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion',
  postXAmzTargetOpsWorks20130218GetHostnameSuggestionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
