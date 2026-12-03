import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  UnauthorizedOperationSchema,
  EndpointAccessSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
} from '../components'

export const actionModifyEndpointAccessHandler = new Hono()
  .get(
    '/#Action=ModifyEndpointAccess',
    describeRoute({
      operationId: 'GET_ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessSchema) } },
        },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEndpointStateFaultSchema) } },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        EndpointName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'ModifyEndpointAccess'",
        Version: "'2012-12-01'",
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyEndpointAccess',
    describeRoute({
      operationId: 'POST_ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EndpointAccessSchema) } },
        },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidClusterSecurityGroupStateFaultSchema) },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InvalidEndpointStateFault',
          content: { 'text/xml': { schema: resolver(InvalidEndpointStateFaultSchema) } },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: { 'text/xml': { schema: resolver(EndpointNotFoundFaultSchema) } },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
        '485': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyEndpointAccess'", Version: "'2012-12-01'" })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
