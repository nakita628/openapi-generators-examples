import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgIdGroups: t.procedure
    .input(type({ org_id: 'string', 'limit?': 'number.integer', 'page-token?': 'string' }))
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdGroups: t.procedure
    .input(
      type({
        org_id: 'string',
        name: type('string').describe('Name of the group'),
        'description?': type('string').describe('Description to describe the group'),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(type({ org_id: 'string', group_id: 'string.uuid' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(type({ org_id: 'string', group_id: 'string.uuid' }))
    .output(type({ 'message?': 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdUsageExportJob: t.procedure
    .input(
      type({
        org_id: 'string',
        start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
        ),
        end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
        ),
        'shared_org_ids?': type(
          type('string.uuid').describe(
            'Additional shared org IDs to to include data for in the generated usage export.',
          ),
        ).array(),
      }),
    )
    .output(UsageExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdUsageExportJobUsageExportJobId: t.procedure
    .input(type({ org_id: 'string', usage_export_job_id: 'string.uuid' }))
    .output(GetUsageExportJobStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
