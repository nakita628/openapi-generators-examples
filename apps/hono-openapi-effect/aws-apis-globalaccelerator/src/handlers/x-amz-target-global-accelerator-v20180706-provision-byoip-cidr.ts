import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  IncorrectCidrStateExceptionSchema,
  ProvisionByoipCidrResponseSchema,
  ProvisionByoipCidrRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ProvisionByoipCidr',
  describeRoute({
    operationId: 'ProvisionByoipCidr',
    description:
      '<p>Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/AdvertiseByoipCidr.html"> AdvertiseByoipCidr</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProvisionByoipCidrResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'IncorrectCidrStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncorrectCidrStateExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.ProvisionByoipCidr'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ProvisionByoipCidrRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
