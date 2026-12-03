import { Hono } from 'hono'
import { postXAmzTargetTrentServiceDeleteImportedKeyMaterialHandler } from '../routes'

export const xAmzTargetTrentServiceDeleteImportedKeyMaterialHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.DeleteImportedKeyMaterial',
  postXAmzTargetTrentServiceDeleteImportedKeyMaterialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
