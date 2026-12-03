import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetTemplateResponseSchema, TemplateDoesNotExistExceptionSchema } from '../components'

export const actionGetTemplateHandler = new Hono()
  .get(
    '/#Action=GetTemplate',
    describeRoute({
      operationId: 'GET_GetTemplate',
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TemplateName: v.string(),
        Action: v.literal('GetTemplate'),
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
    '/#Action=GetTemplate',
    describeRoute({
      operationId: 'POST_GetTemplate',
      description:
        '<p>Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-12-01') }),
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
