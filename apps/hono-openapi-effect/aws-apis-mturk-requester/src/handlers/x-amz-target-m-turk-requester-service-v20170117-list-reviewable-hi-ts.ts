import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListReviewableHITsResponseSchema,
  ListReviewableHITsRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListReviewableHiTsHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
  describeRoute({
    operationId: 'ListReviewableHITs',
    description:
      ' The <code>ListReviewableHITs</code> operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListReviewableHITsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceFault',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceFaultSchema)) },
        },
      },
      '481': {
        description: 'RequestError',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RequestErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.ListReviewableHITs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListReviewableHITsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
