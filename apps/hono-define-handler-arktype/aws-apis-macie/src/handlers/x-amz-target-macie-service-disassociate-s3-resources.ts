import { Hono } from 'hono'
import { postXAmzTargetMacieServiceDisassociateS3ResourcesHandler } from '../routes'

export const xAmzTargetMacieServiceDisassociateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.DisassociateS3Resources',
  postXAmzTargetMacieServiceDisassociateS3ResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
