import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAssessmentFrameworkControlSetSchema,
  CreateAssessmentFrameworkResponseSchema,
  DeleteAssessmentFrameworkResponseSchema,
  GetAssessmentFrameworkResponseSchema,
  StartAssessmentFrameworkShareResponseSchema,
  TagValueSchema,
  UpdateAssessmentFrameworkControlSetSchema,
  UpdateAssessmentFrameworkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworksRouter = t.router({
  postAssessmentFrameworks: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the new custom framework. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' An optional description for the new custom framework. '),
        'complianceType?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        controlSets: type(type(CreateAssessmentFrameworkControlSetSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The control sets that are associated with the framework. '),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the framework. ',
        ),
      }),
    )
    .output(CreateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentFrameworksFrameworkId: t.procedure
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetAssessmentFrameworkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworksFrameworkId: t.procedure
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the framework to be updated. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the updated framework. '),
        'complianceType?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            ' The compliance type that the new custom framework supports, such as CIS or HIPAA. ',
          ),
        controlSets: type(type(UpdateAssessmentFrameworkControlSetSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The control sets that are associated with the framework. '),
      }),
    )
    .output(UpdateAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentFrameworksFrameworkId: t.procedure
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteAssessmentFrameworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentFrameworksFrameworkIdShareRequests: t.procedure
    .input(
      type({
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        destinationAccount: type('string')
          .and(/^[0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
          .describe(' The Amazon Web Services account of the recipient. '),
        destinationRegion: type('string')
          .and(/^[a-z]{2}-[a-z]+-[0-9]{1}$/)
          .describe(' The Amazon Web Services Region of the recipient. '),
        'comment?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(' An optional comment from the sender about the share request. '),
      }),
    )
    .output(StartAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
