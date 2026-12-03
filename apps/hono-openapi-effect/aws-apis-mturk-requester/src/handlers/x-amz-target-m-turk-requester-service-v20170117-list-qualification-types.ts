import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListQualificationTypesResponseSchema,
  ListQualificationTypesRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListQualificationTypesHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListQualificationTypes',
    describeRoute({
      operationId: 'ListQualificationTypes',
      description:
        ' The <code>ListQualificationTypes</code> operation returns a list of Qualification types, filtered by an optional search term. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListQualificationTypesResponseSchema)),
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
          'x-amz-target': Schema.Literal('MTurkRequesterServiceV20170117.ListQualificationTypes'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListQualificationTypesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
