import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ChangeSetNotFoundExceptionSchema, GetTemplateOutputSchema } from '../components'

export const actionGetTemplateHandler = new Hono()
  .get(
    '/#Action=GetTemplate',
    describeRoute({
      operationId: 'GET_GetTemplate',
      description:
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTemplateOutputSchema) } },
        },
        '480': {
          description: 'ChangeSetNotFoundException',
          content: { 'text/xml': { schema: resolver(ChangeSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        StackName: z.string().exactOptional(),
        ChangeSetName: z
          .string()
          .regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .min(1)
          .max(1600)
          .exactOptional(),
        TemplateStage: z.enum(['Original', 'Processed']).exactOptional(),
        Action: z.literal('GetTemplate'),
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
    '/#Action=GetTemplate',
    describeRoute({
      operationId: 'POST_GetTemplate',
      description:
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetTemplateOutputSchema) } },
        },
        '480': {
          description: 'ChangeSetNotFoundException',
          content: { 'text/xml': { schema: resolver(ChangeSetNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('GetTemplate'), Version: z.literal('2010-05-15') }),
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
