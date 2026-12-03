import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  ExternalIdSchema,
  HsmArnSchema,
  IamRoleArnSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  ModifyHsmRequestSchema,
  ModifyHsmResponseSchema,
  SubnetIdSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceModifyhsmModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceModifyhsm = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    ExternalId: ExternalIdSchema,
    HsmArn: HsmArnSchema,
    IamRoleArn: IamRoleArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    ModifyHsmRequest: ModifyHsmRequestSchema,
    ModifyHsmResponse: ModifyHsmResponseSchema,
    SubnetId: SubnetIdSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ModifyHsm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceModifyhsmModel.ModifyHsmHeaders,
    body: 'ModifyHsmRequest',
    response: {
      200: 'ModifyHsmResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies an HSM.</p> <important> <p>This operation can result in the HSM being offline for up to 15 minutes while the AWS CloudHSM service is reconfigured. If you are modifying a production HSM, you should ensure that your AWS CloudHSM service is configured for high availability, and consider executing this operation during a maintenance window.</p> </important>',
      operationId: 'ModifyHsm',
    },
  })
