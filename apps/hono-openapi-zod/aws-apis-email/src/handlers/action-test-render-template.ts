import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TemplateName: z.string(),
        TemplateData: z.string().max(262144),
        Action: z.literal('TestRenderTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({ Action: z.literal('TestRenderTemplate'), Version: z.literal('2010-12-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
