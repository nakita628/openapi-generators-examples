import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetKmsEncryptionKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey',
  postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
