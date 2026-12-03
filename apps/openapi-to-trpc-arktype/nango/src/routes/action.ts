import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionActionId: t.procedure
    .input(type({ actionId: 'string' }))
    .output(
      type({
        'your-properties?': type('string').describe('The data returned by the action'),
      }).describe('The data returned by the action'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTrigger: t.procedure
    .input(
      type({
        action_name: type('string').describe('The name of the action to trigger.'),
        'input?': type({}).describe("The necessary input for your action's 'exec' function."),
      }),
    )
    .output(
      type(
        type({ 'your-properties?': type({}).describe('The data returned by the action') }).describe(
          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
        ),
      ).or(
        type({
          statusUrl: type('string').describe('URL to poll for the action result'),
          id: type('string').describe('Unique identifier for the asynchronous action'),
        }).describe(
          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
