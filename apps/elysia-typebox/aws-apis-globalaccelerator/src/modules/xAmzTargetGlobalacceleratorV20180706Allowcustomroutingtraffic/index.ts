import { Elysia, t } from 'elysia'
import {
  AllowCustomRoutingTrafficRequestSchema,
  DestinationAddressesSchema,
  DestinationPortsSchema,
  EndpointGroupNotFoundExceptionSchema,
  GenericBooleanSchema,
  GenericStringSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  IpAddressSchema,
  PortNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel } from './model'

export const xAmzTargetGlobalacceleratorV20180706Allowcustomroutingtraffic = new Elysia()
  .model({
    AllowCustomRoutingTrafficRequest: AllowCustomRoutingTrafficRequestSchema,
    DestinationAddresses: DestinationAddressesSchema,
    DestinationPorts: DestinationPortsSchema,
    EndpointGroupNotFoundException: EndpointGroupNotFoundExceptionSchema,
    GenericBoolean: GenericBooleanSchema,
    GenericString: GenericStringSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    IpAddress: IpAddressSchema,
    PortNumber: PortNumberSchema,
  })
  .post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.AllowCustomRoutingTraffic',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetGlobalacceleratorV20180706AllowcustomroutingtrafficModel.AllowCustomRoutingTrafficHeaders,
      body: 'AllowCustomRoutingTrafficRequest',
      response: {
        200: t.Void(),
        480: 'EndpointGroupNotFoundException',
        481: 'InvalidArgumentException',
        482: 'InternalServiceErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that can receive traffic for a custom routing accelerator. You can allow traffic to all destinations in the subnet endpoint, or allow traffic to a specified list of destination IP addresses and ports in the subnet. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group.</p> <p>After you make changes, you can verify that the updates are complete by checking the status of your accelerator: the status changes from IN_PROGRESS to DEPLOYED.</p>',
        operationId: 'AllowCustomRoutingTraffic',
      },
    },
  )
