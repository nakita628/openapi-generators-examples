import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateLabelGroupRequestSchema,
  LabelGroupResponseSchema,
  LabelResponseSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
} from '../components'

const t = initTRPC.create()

export const labelGroupsRouter = t.router({
  getLabelGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'page_token?': PageTokenSchema,
      }),
    )
    .output(
      type({
        'next_page_token?': PageTokenSchema,
        label_groups: type(LabelGroupResponseSchema).array().describe('List of label groups.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroups: t.procedure
    .input(CreateLabelGroupRequestSchema)
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupId: t.procedure
    .input(type({ group_id: 'string.uuid' }))
    .output(LabelGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupId: t.procedure.input(type({ group_id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchLabelGroupsGroupId: t.procedure
    .input(
      type({
        group_id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the label group.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLabelGroupsGroupIdLabels: t.procedure
    .input(
      type({
        group_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'page_token?': PageTokenSchema,
      }),
    )
    .output(
      type({
        'next_page_token?': PageTokenSchema,
        labels: type(LabelResponseSchema).array().describe('List of labels in the specified group'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLabelGroupsGroupIdLabels: t.procedure
    .input(
      type({
        group_id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the new label.'),
      }),
    )
    .output(ResourceCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(type({ group_id: 'string.uuid', label_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLabelGroupsGroupIdLabelsLabelId: t.procedure
    .input(
      type({
        group_id: 'string.uuid',
        label_id: 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new name for the label.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
