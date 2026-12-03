import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TokenAlreadyExistsExceptionSchema } from '../components'

export const actionCancelUpdateStackHandler = new Hono()
  .get(
    '/#Action=CancelUpdateStack',
    describeRoute({
      operationId: 'GET_CancelUpdateStack',
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'TokenAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(TokenAlreadyExistsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        StackName: v.string(),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('CancelUpdateStack'),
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
    '/#Action=CancelUpdateStack',
    describeRoute({
      operationId: 'POST_CancelUpdateStack',
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'TokenAlreadyExistsException',
          content: { 'text/xml': { schema: resolver(TokenAlreadyExistsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CancelUpdateStack'), Version: v.literal('2010-05-15') }),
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
