import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ControlMappingSourceSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  DeleteControlResponseSchema,
  GetControlResponseSchema,
  TagValueSchema,
  UpdateControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const controlsRouter = t.router({
  postControls: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the control. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the control. '),
        'testingInformation?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The steps to follow to determine if the control is satisfied. '),
        'actionPlanTitle?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The title of the action plan for remediating the control. '),
        'actionPlanInstructions?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
        controlMappingSources: type(type(CreateControlMappingSourceSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The data mapping sources for the control. '),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the control. ',
        ),
      }),
    )
    .output(CreateControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getControlsControlId: t.procedure
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetControlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putControlsControlId: t.procedure
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the updated control. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The optional description of the control. '),
        'testingInformation?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The steps that you should follow to determine if the control is met. '),
        'actionPlanTitle?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The title of the action plan for remediating the control. '),
        'actionPlanInstructions?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(" The recommended actions to carry out if the control isn't fulfilled. "),
        controlMappingSources: type(type(ControlMappingSourceSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(' The data mapping sources for the control. '),
      }),
    )
    .output(UpdateControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteControlsControlId: t.procedure
    .input(
      type({
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
