import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccessPointNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  DuplicatePolicyNameExceptionSchema,
  TooManyPoliciesExceptionSchema,
  CreateLoadBalancerPolicyOutputSchema,
  PolicyAttributeSchema,
  PolicyTypeNotFoundExceptionSchema,
} from '../components'

export const actionCreateLoadBalancerPolicyHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancerPolicy',
    describeRoute({
      operationId: 'GET_CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoadBalancerPolicyOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PolicyTypeNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyTypeNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DuplicatePolicyNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicatePolicyNameExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyPoliciesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyPoliciesExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerName: Schema.String,
          PolicyName: Schema.String,
          PolicyTypeName: Schema.String,
          PolicyAttributes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PolicyAttributeSchema)),
            ),
          ),
          Action: Schema.Literal('CreateLoadBalancerPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateLoadBalancerPolicy',
    describeRoute({
      operationId: 'POST_CreateLoadBalancerPolicy',
      description:
        '<p>Creates a policy with the specified attributes for the specified load balancer.</p> <p>Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateLoadBalancerPolicyOutputSchema)),
            },
          },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessPointNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PolicyTypeNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyTypeNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DuplicatePolicyNameException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DuplicatePolicyNameExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyPoliciesException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyPoliciesExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateLoadBalancerPolicy'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
