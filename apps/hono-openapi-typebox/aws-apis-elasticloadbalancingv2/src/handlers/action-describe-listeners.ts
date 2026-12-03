import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListenerNotFoundExceptionSchema,
  LoadBalancerNotFoundExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  DescribeListenersOutputSchema,
  ListenerArnSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionDescribeListenersHandler = new Hono()
  .get(
    '/#Action=DescribeListeners',
    describeRoute({
      operationId: 'GET_DescribeListeners',
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeListenersOutputSchema)) },
          },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ListenerNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          LoadBalancerArn: Type.Optional(Type.String()),
          ListenerArns: Type.Optional(Type.Array(ListenerArnSchema)),
          Marker: Type.Optional(Type.String()),
          PageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 400,
                () => 'must be <= 400',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Action: Type.Literal('DescribeListeners'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeListeners',
    describeRoute({
      operationId: 'POST_DescribeListeners',
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeListenersOutputSchema)) },
          },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ListenerNotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'LoadBalancerNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(LoadBalancerNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedProtocolException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(UnsupportedProtocolExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Marker: Type.Optional(Type.String()),
          Action: Type.Literal('DescribeListeners'),
          Version: Type.Literal('2015-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
