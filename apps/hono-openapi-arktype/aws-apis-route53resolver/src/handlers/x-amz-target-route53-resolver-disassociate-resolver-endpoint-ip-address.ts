import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceExistsExceptionSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
  DisassociateResolverEndpointIpAddressRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    describeRoute({
      operationId: 'DisassociateResolverEndpointIpAddress',
      description:
        '<p>Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one <code>DisassociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To add an IP address to an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverEndpointIpAddress.html">AssociateResolverEndpointIpAddress</a>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateResolverEndpointIpAddressResponseSchema),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ResourceExistsException',
          content: { 'application/json': { schema: resolver(ResourceExistsExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Resolver.DisassociateResolverEndpointIpAddress'",
      }),
    ),
    validator('json', DisassociateResolverEndpointIpAddressRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
