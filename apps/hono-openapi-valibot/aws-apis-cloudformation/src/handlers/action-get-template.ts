import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        StackName: v.optional(v.string()),
        ChangeSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
        ),
        TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
        Action: v.literal('GetTemplate'),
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
      v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') }),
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
