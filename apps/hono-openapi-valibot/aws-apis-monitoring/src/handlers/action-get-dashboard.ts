import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'text/xml': { schema: resolver(GetDashboardOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'DashboardNotFoundError',
          content: { 'text/xml': { schema: resolver(DashboardNotFoundErrorSchema) } },
        },
        '482': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DashboardName: v.string(),
        Action: v.literal('GetDashboard'),
        Version: v.literal('2010-08-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
          content: { 'text/xml': { schema: resolver(GetDashboardOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'DashboardNotFoundError',
          content: { 'text/xml': { schema: resolver(DashboardNotFoundErrorSchema) } },
        },
        '482': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetDashboard'), Version: v.literal('2010-08-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
