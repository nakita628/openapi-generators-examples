import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGetParametersForImportHandler } from '../routes'

export const xAmzTargetTrentServiceGetParametersForImportHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GetParametersForImport',
  postXAmzTargetTrentServiceGetParametersForImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
