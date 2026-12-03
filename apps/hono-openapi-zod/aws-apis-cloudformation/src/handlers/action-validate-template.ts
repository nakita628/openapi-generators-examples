import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ValidateTemplateOutputSchema } from '../components'

export const actionValidateTemplateHandler = new Hono()
  .get(
    '/#Action=ValidateTemplate',
    describeRoute({
      operationId: 'GET_ValidateTemplate',
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ValidateTemplateOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        Action: z.literal('ValidateTemplate'),
        Version: z.literal('2010-05-15'),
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
    '/#Action=ValidateTemplate',
    describeRoute({
      operationId: 'POST_ValidateTemplate',
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ValidateTemplateOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ValidateTemplate'), Version: z.literal('2010-05-15') }),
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
