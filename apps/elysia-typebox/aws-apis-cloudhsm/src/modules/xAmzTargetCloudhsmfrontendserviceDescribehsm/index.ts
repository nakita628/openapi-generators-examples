import { Elysia } from 'elysia'
import {
  AZSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  DescribeHsmRequestSchema,
  DescribeHsmResponseSchema,
  EniIdSchema,
  HsmArnSchema,
  HsmSerialNumberSchema,
  HsmStatusSchema,
  IamRoleArnSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  PartitionArnSchema,
  PartitionListSchema,
  SshKeySchema,
  StringSchema,
  SubnetIdSchema,
  SubscriptionTypeSchema,
  TimestampSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceDescribehsmModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceDescribehsm = new Elysia()
  .model({
    AZ: AZSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    DescribeHsmRequest: DescribeHsmRequestSchema,
    DescribeHsmResponse: DescribeHsmResponseSchema,
    EniId: EniIdSchema,
    HsmArn: HsmArnSchema,
    HsmSerialNumber: HsmSerialNumberSchema,
    HsmStatus: HsmStatusSchema,
    IamRoleArn: IamRoleArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    PartitionArn: PartitionArnSchema,
    PartitionList: PartitionListSchema,
    SshKey: SshKeySchema,
    String: StringSchema,
    SubnetId: SubnetIdSchema,
    SubscriptionType: SubscriptionTypeSchema,
    Timestamp: TimestampSchema,
    VpcId: VpcIdSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.DescribeHsm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceDescribehsmModel.DescribeHsmHeaders,
    body: 'DescribeHsmRequest',
    response: {
      200: 'DescribeHsmResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Retrieves information about an HSM. You can identify the HSM by its ARN or its serial number.</p>',
      operationId: 'DescribeHsm',
    },
  })
