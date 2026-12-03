import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EndpointGroupNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  AddEndpointsResponseSchema,
  AddEndpointsRequestSchema,
  TransactionInProgressExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.AddEndpoints',
  describeRoute({
    operationId: 'AddEndpoints',
    description:
      '<p>Add endpoints to an endpoint group. The <code>AddEndpoints</code> API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_CreateEndpointGroup.html">CreateEndpointGroup</a> API) or when you update an endpoint group (with the <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_UpdateEndpointGroup.html">UpdateEndpointGroup</a> API). </p> <p>There are two advantages to using <code>AddEndpoints</code> to add endpoints:</p> <ul> <li> <p>It\'s faster, because Global Accelerator only has to resolve the new endpoints that you\'re adding.</p> </li> <li> <p>It\'s more convenient, because you don\'t need to specify all of the current endpoints that are already in the endpoint group in addition to the new endpoints that you want to add.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AddEndpointsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'TransactionInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TransactionInProgressExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EndpointGroupNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EndpointGroupNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('GlobalAccelerator_V20180706.AddEndpoints'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddEndpointsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
