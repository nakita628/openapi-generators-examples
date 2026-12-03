import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TemplateName: 'string',
        TemplateData: type('string').narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        ),
        Action: "'TestRenderTemplate'",
        Version: "'2010-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'TestRenderTemplate'", Version: "'2010-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
