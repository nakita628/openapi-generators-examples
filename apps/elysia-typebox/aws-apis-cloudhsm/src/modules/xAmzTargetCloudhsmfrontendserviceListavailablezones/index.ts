import { Elysia } from 'elysia'
import {
  AZSchema,
  AZListSchema,
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAvailableZonesRequestSchema,
  ListAvailableZonesResponseSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceListavailablezonesModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceListavailablezones = new Elysia()
  .model({
    AZ: AZSchema,
    AZList: AZListSchema,
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAvailableZonesRequest: ListAvailableZonesRequestSchema,
    ListAvailableZonesResponse: ListAvailableZonesResponseSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceListavailablezonesModel.ListAvailableZonesHeaders,
    body: 'ListAvailableZonesRequest',
    response: {
      200: 'ListAvailableZonesResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Lists the Availability Zones that have available AWS CloudHSM capacity.</p>',
      operationId: 'ListAvailableZones',
    },
  })
