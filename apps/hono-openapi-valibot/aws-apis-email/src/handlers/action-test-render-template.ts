import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TemplateDoesNotExistExceptionSchema,
  TestRenderTemplateResponseSchema,
  InvalidRenderingParameterExceptionSchema,
  MissingRenderingAttributeExceptionSchema,
} from '../components'

export const actionTestRenderTemplateHandler = new Hono()
  .get(
    '/#Action=TestRenderTemplate',
    describeRoute({
      operationId: 'GET_TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TestRenderTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: { 'text/xml': { schema: resolver(InvalidRenderingParameterExceptionSchema) } },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: { 'text/xml': { schema: resolver(MissingRenderingAttributeExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TemplateName: v.string(),
        TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
        Action: v.literal('TestRenderTemplate'),
        Version: v.literal('2010-12-01'),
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
    '/#Action=TestRenderTemplate',
    describeRoute({
      operationId: 'POST_TestRenderTemplate',
      description:
        '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(TestRenderTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRenderingParameterException',
          content: { 'text/xml': { schema: resolver(InvalidRenderingParameterExceptionSchema) } },
        },
        '482': {
          description: 'MissingRenderingAttributeException',
          content: { 'text/xml': { schema: resolver(MissingRenderingAttributeExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('TestRenderTemplate'), Version: v.literal('2010-12-01') }),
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
