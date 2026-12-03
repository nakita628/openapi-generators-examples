import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionReplaceIamInstanceProfileAssociationRouter = t.router({
  getActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(
      type({
        IamInstanceProfile: type({
          'Arn?': type(StringSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the instance profile.'),
          ),
          'Name?': type(StringSchema).and(
            type('unknown').describe('The name of the instance profile.'),
          ),
        }).describe('Describes an IAM instance profile.'),
        AssociationId: 'string',
        Action: "'ReplaceIamInstanceProfileAssociation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceIamInstanceProfileAssociation: t.procedure
    .input(type({ Action: "'ReplaceIamInstanceProfileAssociation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
