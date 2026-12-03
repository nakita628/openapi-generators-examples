import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutKmsEncryptionKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey',
  postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKeyHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
