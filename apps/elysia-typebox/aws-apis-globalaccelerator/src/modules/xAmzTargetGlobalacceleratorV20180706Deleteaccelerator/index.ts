import { Elysia, t } from 'elysia'
import {
  AcceleratorNotDisabledExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  AssociatedListenerFoundExceptionSchema,
  DeleteAcceleratorRequestSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706DeleteacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Deleteaccelerator = new Elysia()
  .model({
    AcceleratorNotDisabledException: AcceleratorNotDisabledExceptionSchema,
    AcceleratorNotFoundException: AcceleratorNotFoundExceptionSchema,
    AssociatedListenerFoundException: AssociatedListenerFoundExceptionSchema,
    DeleteAcceleratorRequest: DeleteAcceleratorRequestSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
  })
  .post('/#X-Amz-Target=GlobalAccelerator_V20180706.DeleteAccelerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGlobalacceleratorV20180706DeleteacceleratorModel.DeleteAcceleratorHeaders,
    body: 'DeleteAcceleratorRequest',
    response: {
      200: t.Void(),
      480: 'AcceleratorNotFoundException',
      481: 'AcceleratorNotDisabledException',
      482: 'AssociatedListenerFoundException',
      483: 'InternalServiceErrorException',
      484: 'InvalidArgumentException',
    },
    detail: {
      tags: [],
      description:
        '<p>Delete an accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set <code>Enabled</code> to false.</p> <important> <p>When you create an accelerator, by default, Global Accelerator provides you with a set of two static IP addresses. Alternatively, you can bring your own IP address ranges to Global Accelerator and assign IP addresses from those ranges. </p> <p>The IP addresses are assigned to your accelerator for as long as it exists, even if you disable the accelerator and it no longer accepts or routes traffic. However, when you <i>delete</i> an accelerator, you lose the static IP addresses that are assigned to the accelerator, so you can no longer route traffic by using them. As a best practice, ensure that you have permissions in place to avoid inadvertently deleting accelerators. You can use IAM policies with Global Accelerator to limit the users who have permissions to delete an accelerator. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/auth-and-access-control.html">Identity and access management</a> in the <i>Global Accelerator Developer Guide</i>.</p> </important>',
      operationId: 'DeleteAccelerator',
    },
  })
