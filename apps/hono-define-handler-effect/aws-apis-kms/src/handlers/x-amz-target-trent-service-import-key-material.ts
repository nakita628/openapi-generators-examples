import { Hono } from 'hono'
import { postXAmzTargetTrentServiceImportKeyMaterialHandler } from '../routes'

export const xAmzTargetTrentServiceImportKeyMaterialHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ImportKeyMaterial',
  postXAmzTargetTrentServiceImportKeyMaterialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
