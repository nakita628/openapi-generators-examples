import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointDeleteGroupsIDMembershipsSchema,
  EndpointDeleteGroupsMessagesIDSchema,
  EndpointGetGroupsIDMembershipsSchema,
  EndpointGetGroupsIDMessagesSchema,
  EndpointGetGroupsIDSchema,
  EndpointGetGroupsIDStatusesSchema,
  EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
  EndpointGetGroupsMessagesIDMetadataSchema,
  EndpointGetGroupsMessagesIDSchema,
  EndpointGetGroupsSchema,
  EndpointGetGroupsStatusesSchema,
  EndpointPatchGroupsIDMembershipsSchema,
  EndpointPatchGroupsIDSchema,
  EndpointPostGroupsIDMembershipsSchema,
  EndpointPostGroupsIDMessagesSchema,
  EndpointPostGroupsIDSchedulesSchema,
  EndpointPostGroupsMessagesIDMetadataSchema,
  EndpointPostGroupsMessagesMetadataFiltersSchema,
  EndpointPostGroupsSchedulesSchema,
  EndpointPostGroupsSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure.output(EndpointPostGroupsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsMessagesMetadataFilters: t.procedure
    .output(EndpointPostGroupsMessagesMetadataFiltersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetGroupsMessagesIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsMessagesID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointDeleteGroupsMessagesIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadata: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsMessagesIDMetadata: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostGroupsMessagesIDMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsMessagesIDMetadataCollections: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointGetGroupsMessagesIDMetadataCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsSchedules: t.procedure.output(EndpointPostGroupsSchedulesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsStatuses: t.procedure
    .input(
      type({
        'existing_membership?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetGroupsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetGroupsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPatchGroupsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMemberships: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
        'moderators_only?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetGroupsIDMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMemberships: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsIDMemberships: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointDeleteGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsIDMemberships: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPatchGroupsIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'gt_message_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'exclude_self?': 'boolean',
        'include_deleted?': 'boolean',
        'date?': 'string',
        'bubbled?': 'boolean',
        'record_seen?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetGroupsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostGroupsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsIDSchedules: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointPostGroupsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsIDStatuses: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetGroupsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
