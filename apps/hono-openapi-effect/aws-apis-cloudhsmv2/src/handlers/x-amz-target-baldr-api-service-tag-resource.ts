import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloudHsmAccessDeniedExceptionSchema,
  CloudHsmInternalFailureExceptionSchema,
  CloudHsmInvalidRequestExceptionSchema,
  CloudHsmResourceNotFoundExceptionSchema,
  CloudHsmServiceExceptionSchema,
  CloudHsmTagExceptionSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetBaldrApiServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description: 'Adds or overwrites one or more tags for the specified AWS CloudHSM cluster.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TagResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'CloudHsmAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmAccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CloudHsmInternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmInternalFailureExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CloudHsmInvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmInvalidRequestExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CloudHsmResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'CloudHsmServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmServiceExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'CloudHsmTagException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CloudHsmTagExceptionSchema)),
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
        'x-amz-target': Schema.Literal('BaldrApiService.TagResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(TagResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
