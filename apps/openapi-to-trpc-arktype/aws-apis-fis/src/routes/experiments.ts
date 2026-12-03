import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetExperimentResponseSchema,
  ListExperimentsResponseSchema,
  StartExperimentResponseSchema,
  StopExperimentResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const experimentsRouter = t.router({
  getExperimentsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetExperimentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExperimentsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(StopExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExperiments: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListExperimentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExperiments: t.procedure
    .input(
      type({
        clientToken: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        experimentTemplateId: type('string')
          .and(/[\S]+/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The ID of the experiment template.'),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to apply to the experiment.',
        ),
      }),
    )
    .output(StartExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
