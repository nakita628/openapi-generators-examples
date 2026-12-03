import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateCustomRoutingAcceleratorRequestSchema,
  CreateCustomRoutingAcceleratorResponseSchema,
  CustomRoutingAcceleratorSchema,
  CustomRoutingAcceleratorStatusSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  IdempotencyTokenSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  IpAddressSchema,
  IpAddressFamilySchema,
  IpAddressTypeSchema,
  IpAddressesSchema,
  IpSetSchema,
  IpSetsSchema,
  LimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706CreatecustomroutingacceleratorModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Createcustomroutingaccelerator = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateCustomRoutingAcceleratorRequest: CreateCustomRoutingAcceleratorRequestSchema,
    CreateCustomRoutingAcceleratorResponse: CreateCustomRoutingAcceleratorResponseSchema,
    CustomRoutingAccelerator: CustomRoutingAcceleratorSchema,
    CustomRoutingAcceleratorStatus: CustomRoutingAcceleratorStatusSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    IpAddress: IpAddressSchema,
    IpAddressFamily: IpAddressFamilySchema,
    IpAddressType: IpAddressTypeSchema,
    IpAddresses: IpAddressesSchema,
    IpSet: IpSetSchema,
    IpSets: IpSetsSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706CreatecustomroutingacceleratorModel.CreateCustomRoutingAcceleratorHeaders,
      body: 'CreateCustomRoutingAcceleratorRequest',
      response: {
        200: 'CreateCustomRoutingAcceleratorResponse',
        480: 'InternalServiceErrorException',
        481: 'InvalidArgumentException',
        482: 'LimitExceededException',
        483: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Create a custom routing accelerator. A custom routing accelerator directs traffic to one of possibly thousands of Amazon EC2 instance destinations running in a single or multiple virtual private clouds (VPC) subnet endpoints.</p> <p>Be aware that, by default, all destination EC2 instances in a VPC subnet endpoint cannot receive traffic. To enable all destinations to receive traffic, or to specify individual port mappings that can receive traffic, see the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_AllowCustomRoutingTraffic.html"> AllowCustomRoutingTraffic</a> operation.</p> <important> <p>Global Accelerator is a global service that supports endpoints in multiple Amazon Web Services Regions but you must specify the US West (Oregon) Region to create, update, or otherwise work with accelerators. That is, for example, specify <code>--region us-west-2</code> on AWS CLI commands.</p> </important>',
        operationId: 'CreateCustomRoutingAccelerator',
      },
    },
  )
