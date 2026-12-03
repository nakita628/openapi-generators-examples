import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  EnablementTypeFilterSchema,
  ListSkillsResponseSchema,
  SkillTypeFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSkillsRouter = t.router({
  postXAmzTargetAlexaForBusinessListSkills: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SkillGroupArn?': type(ArnSchema).and(
          type('unknown').describe('The ARN of the skill group for which to list enabled skills.'),
        ),
        'EnablementType?': type(EnablementTypeFilterSchema).and(
          type('unknown').describe("Whether the skill is enabled under the user's account."),
        ),
        'SkillType?': type(SkillTypeFilterSchema).and(
          type('unknown').describe(
            'Whether the skill is publicly available or is a private skill.',
          ),
        ),
      }),
    )
    .output(ListSkillsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
