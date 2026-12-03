import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  NonEmptyStringSchema,
  UpdateActionTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const actionTargetsRouter = t.router({
  postActionTargets: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/.*\S.*/)
          .describe('The name of the custom action target. Can contain up to 20 characters.'),
        Description: type('string')
          .and(/.*\S.*/)
          .describe('The description for the custom action target.'),
        Id: type('string')
          .and(/.*\S.*/)
          .describe(
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          ),
      }),
    )
    .output(CreateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionTargetsActionTargetArn: t.procedure
    .input(type({ ActionTargetArn: type('string').and(/.*\S.*/) }))
    .output(DeleteActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchActionTargetsActionTargetArn: t.procedure
    .input(
      type({
        ActionTargetArn: type('string').and(/.*\S.*/),
        'Name?': type('string')
          .and(/.*\S.*/)
          .describe('The updated name of the custom action target.'),
        'Description?': type('string')
          .and(/.*\S.*/)
          .describe('The updated description for the custom action target.'),
      }),
    )
    .output(UpdateActionTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTargetsGet: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ActionTargetArns?': type(NonEmptyStringSchema)
          .array()
          .describe(
            'A list of custom action target ARNs for the custom action targets to retrieve.',
          ),
      }),
    )
    .output(DescribeActionTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
