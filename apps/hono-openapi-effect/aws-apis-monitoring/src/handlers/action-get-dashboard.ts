import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  DashboardNotFoundErrorSchema,
  GetDashboardOutputSchema,
} from '../components'

export const actionGetDashboardHandler = new Hono()
  .get(
    '/#Action=GetDashboard',
    describeRoute({
      operationId: 'GET_GetDashboard',
      description:
        '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(GetDashboardOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DashboardNotFoundError',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardNotFoundErrorSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DashboardName: Schema.String,
          Action: Schema.Literal('GetDashboard'),
          Version: Schema.Literal('2010-08-01'),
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
    '/#Action=GetDashboard',
    describeRoute({
      operationId: 'POST_GetDashboard',
      description:
        '<p>Displays the details of the dashboard that you specify.</p> <p>To copy an existing dashboard, use <code>GetDashboard</code>, and then use the data returned within <code>DashboardBody</code> as the template for the new dashboard when you call <code>PutDashboard</code> to create the copy.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(GetDashboardOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DashboardNotFoundError',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DashboardNotFoundErrorSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServiceFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalServiceFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetDashboard'),
          Version: Schema.Literal('2010-08-01'),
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
