import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteChangeSetOutputSchema, InvalidChangeSetStatusExceptionSchema } from '../components'

export const actionDeleteChangeSetHandler = new Hono()
  .get(
    '/#Action=DeleteChangeSet',
    describeRoute({
      operationId: 'GET_DeleteChangeSet',
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteChangeSetOutputSchema) } },
        },
        '480': {
          description: 'InvalidChangeSetStatusException',
          content: { 'text/xml': { schema: resolver(InvalidChangeSetStatusExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        Action: v.literal('DeleteChangeSet'),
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
    '/#Action=DeleteChangeSet',
    describeRoute({
      operationId: 'POST_DeleteChangeSet',
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteChangeSetOutputSchema) } },
        },
        '480': {
          description: 'InvalidChangeSetStatusException',
          content: { 'text/xml': { schema: resolver(InvalidChangeSetStatusExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteChangeSet'), Version: v.literal('2010-05-15') }),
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
