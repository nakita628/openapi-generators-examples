import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CFNRegistryExceptionSchema, DescribeTypeRegistrationOutputSchema } from '../components'

export const actionDescribeTypeRegistrationHandler = new Hono()
  .get(
    '/#Action=DescribeTypeRegistration',
    describeRoute({
      operationId: 'GET_DescribeTypeRegistration',
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTypeRegistrationOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        RegistrationToken: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Action: v.literal('DescribeTypeRegistration'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=DescribeTypeRegistration',
    describeRoute({
      operationId: 'POST_DescribeTypeRegistration',
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTypeRegistrationOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DescribeTypeRegistration'), Version: v.literal('2010-05-15') }),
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
