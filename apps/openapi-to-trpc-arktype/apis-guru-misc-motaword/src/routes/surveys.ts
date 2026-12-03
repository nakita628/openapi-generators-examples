import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationStatusSchema, SurveyAnswerSchema, SurveyQuestionsSchema } from '../components'

const t = initTRPC.create()

export const surveysRouter = t.router({
  getSurveysScopeType: t.procedure
    .input(
      type({
        scope: 'string',
        type: 'string',
        'attach_answers_for_project?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SurveyQuestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSurveysScopeType: t.procedure
    .input(type({ scope: 'string', type: 'string', 'answers?': type(SurveyAnswerSchema).array() }))
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
