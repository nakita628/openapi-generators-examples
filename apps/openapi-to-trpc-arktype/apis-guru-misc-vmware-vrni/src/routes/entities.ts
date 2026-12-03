import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceGroupSchema,
  BaseServiceSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  ClusterSchema,
  DatastoreSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityNameSchema,
  FlowSchema,
  FolderSchema,
  HostSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  PagedListResponseWithTimeSchema,
  ProblemEventSchema,
  SecurityTagSchema,
  VCDatacenterSchema,
  VCenterManagerSchema,
  VmknicSchema,
} from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntitiesClusters: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesClustersId: t.procedure
    .input(
      type({
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastores: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDatastoresId: t.procedure
    .input(
      type({
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(DatastoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroups: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualPortgroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DistributedVirtualPortgroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitches: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesDistributedVirtualSwitchesId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DistributedVirtualSwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRules: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallRulesId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewalls: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFirewallsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseFirewallRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlows: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFlowsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFolders: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesFoldersId: t.procedure
    .input(
      type({
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHosts: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesHostsId: t.procedure
    .input(
      type({
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(HostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSets: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesIpSetsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseIPSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2Networks: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesLayer2NetworksId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseL2NetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesNames: t.procedure
    .input(NamesRequestSchema)
    .output(NamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNamesId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(EntityNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagers: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesNsxManagersId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseNSXManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblems: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesProblemsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProblemEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroups: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseSecurityGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTags: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesSecurityTagsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(SecurityTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroups: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServiceGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseServiceGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServices: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesServicesId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacenters: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcDatacentersId: t.procedure
    .input(
      type({
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: 'string',
      }),
    )
    .output(VCDatacenterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagers: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVcenterManagersId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(VCenterManagerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknics: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmknicsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(VmknicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVms: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVmsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseVirtualMachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnics: t.procedure
    .input(
      type({
        'size?': 'number',
        'cursor?': 'string',
        'start_time?': 'number',
        'end_time?': 'number',
      }),
    )
    .output(PagedListResponseWithTimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesVnicsId: t.procedure
    .input(
      type({
        id: 'string',
        'time?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(BaseVnicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
