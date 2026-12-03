import { Elysia } from 'elysia'
import {
  CompatibleImageSchema,
  CompatibleImageListSchema,
  Ec2RequestFailedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCompatibleImagesRequestSchema,
  ListCompatibleImagesResultSchema,
  ListLimitSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListcompatibleimagesModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListcompatibleimages = new Elysia()
  .model({
    CompatibleImage: CompatibleImageSchema,
    CompatibleImageList: CompatibleImageListSchema,
    Ec2RequestFailedException: Ec2RequestFailedExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListCompatibleImagesRequest: ListCompatibleImagesRequestSchema,
    ListCompatibleImagesResult: ListCompatibleImagesResultSchema,
    ListLimit: ListLimitSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsiesnowballjobmanagementserviceListcompatibleimagesModel.ListCompatibleImagesQuery,
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceListcompatibleimagesModel.ListCompatibleImagesHeaders,
      body: 'ListCompatibleImagesRequest',
      response: {
        200: 'ListCompatibleImagesResult',
        480: 'InvalidNextTokenException',
        481: 'Ec2RequestFailedException',
      },
      detail: {
        tags: [],
        description:
          'This action returns a list of the different Amazon EC2 Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs.',
        operationId: 'ListCompatibleImages',
      },
    },
  )
