import { Hono } from 'hono'
import { postXAmzTargetMacieServiceAssociateS3ResourcesHandler } from '../routes'

export const xAmzTargetMacieServiceAssociateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.AssociateS3Resources',
  postXAmzTargetMacieServiceAssociateS3ResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
