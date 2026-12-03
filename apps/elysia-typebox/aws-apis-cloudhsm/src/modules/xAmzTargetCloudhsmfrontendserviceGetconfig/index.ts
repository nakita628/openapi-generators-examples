import { Elysia } from 'elysia'
import {
  ClientArnSchema,
  ClientVersionSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  GetConfigRequestSchema,
  GetConfigResponseSchema,
  HapgArnSchema,
  HapgListSchema,
  InvalidRequestExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceGetconfigModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceGetconfig = new Elysia()
  .model({
    ClientArn: ClientArnSchema,
    ClientVersion: ClientVersionSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    GetConfigRequest: GetConfigRequestSchema,
    GetConfigResponse: GetConfigResponseSchema,
    HapgArn: HapgArnSchema,
    HapgList: HapgListSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.GetConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceGetconfigModel.GetConfigHeaders,
    body: 'GetConfigRequest',
    response: {
      200: 'GetConfigResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Gets the configuration files necessary to connect to all high availability partition groups the client is associated with.</p>',
      operationId: 'GetConfig',
    },
  })
