import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OverlayAssignmentRuleCreateSchema,
  OverlayAssignmentRuleFiltersUpdateSchema,
  OverlayAssignmentRuleSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const overlayAssignmentRulesRouter = t.router({
  getOverlayAssignmentRules: t.procedure
    .output(type(OverlayAssignmentRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOverlayAssignmentRules: t.procedure
    .input(OverlayAssignmentRuleCreateSchema)
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlayAssignmentRulesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(OverlayAssignmentRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlayAssignmentRulesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlayAssignmentRulesId: t.procedure
    .input(
      type({
        id: type('string').and(/^\d+$/),
        'filters?': OverlayAssignmentRuleFiltersUpdateSchema.describe(
          'Filter criteria used to determine which products should receive the overlays.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the overlay assignment rule. Max length 100 characters.'),
        'overlay_ids?': type(PinterestLibIntegerFormatTypeSchema)
          .array()
          .describe(
            "List of overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by Pinterest's internal IDs.\nEach ID should be a string-formatted integer.\nReference one overlay per rule.",
          ),
        'user_overlay_ids?': type('string[]').describe(
          'List of merchant-provided overlay IDs to apply to matching products.\nYou must provide either user_overlay_ids OR overlay_ids (or both).\nUse this to reference overlays by your own custom IDs.\nReference one overlay per rule.',
        ),
      }),
    )
    .output(OverlayAssignmentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
