import { Elysia } from 'elysia'
import {
  ByteBufferSchema,
  DateSchema,
  InvalidTimeRangeExceptionSchema,
  InvalidTokenExceptionSchema,
  ListPublicKeysRequestSchema,
  ListPublicKeysResponseSchema,
  OperationNotPermittedExceptionSchema,
  PublicKeySchema,
  PublicKeyListSchema,
  StringSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListpublickeysModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listpublickeys =
  new Elysia()
    .model({
      ByteBuffer: ByteBufferSchema,
      Date: DateSchema,
      InvalidTimeRangeException: InvalidTimeRangeExceptionSchema,
      InvalidTokenException: InvalidTokenExceptionSchema,
      ListPublicKeysRequest: ListPublicKeysRequestSchema,
      ListPublicKeysResponse: ListPublicKeysResponseSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      PublicKey: PublicKeySchema,
      PublicKeyList: PublicKeyListSchema,
      String: StringSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListpublickeysModel.ListPublicKeysQuery,
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListpublickeysModel.ListPublicKeysHeaders,
        body: 'ListPublicKeysRequest',
        response: {
          200: 'ListPublicKeysResponse',
          480: 'InvalidTimeRangeException',
          481: 'UnsupportedOperationException',
          482: 'OperationNotPermittedException',
          483: 'InvalidTokenException',
        },
        detail: {
          tags: [],
          description:
            '<p>Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key.</p> <note> <p>CloudTrail uses different private and public key pairs per region. Each digest file is signed with a private key unique to its region. When you validate a digest file from a specific region, you must look in the same region for its corresponding public key.</p> </note>',
          operationId: 'ListPublicKeys',
        },
      },
    )
