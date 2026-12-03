import { t, type UnwrapSchema } from 'elysia'

export const EntitiesModel = {
  listClustersQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getClusterParams: t.Object({ id: t.String() }),
  getClusterQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listDatastoresQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getDatastoreParams: t.Object({ id: t.String() }),
  getDatastoreQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listDistributedVirtualPortgroupsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getDistributedVirtualPortgroupParams: t.Object({ id: t.String() }),
  getDistributedVirtualPortgroupQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listDistributedVirtualSwitchesQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getDistributedVirtualSwitchParams: t.Object({ id: t.String() }),
  getDistributedVirtualSwitchQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listFirewallRulesQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getFirewallRuleParams: t.Object({ id: t.String() }),
  getFirewallRuleQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listFirewallsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getFirewallParams: t.Object({ id: t.String() }),
  getFirewallQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getFlowsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getFlowParams: t.Object({ id: t.String() }),
  getFlowQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listFoldersQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getFolderParams: t.Object({ id: t.String() }),
  getFolderQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listHostsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getHostParams: t.Object({ id: t.String() }),
  getHostQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listIPSetsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getIPSetParams: t.Object({ id: t.String() }),
  getIPSetQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listLayer2NetworksQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getLayer2NetworkParams: t.Object({ id: t.String() }),
  getLayer2NetworkQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getNameParams: t.Object({ id: t.String() }),
  getNameQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listNSXManagersQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getNSXManagerParams: t.Object({ id: t.String() }),
  getNSXManagerQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listProblemEventsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getProblemEventParams: t.Object({ id: t.String() }),
  getProblemEventQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listSecurityGroupsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getSecurityGroupParams: t.Object({ id: t.String() }),
  getSecurityGroupQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listSecurityTagsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getSecurityTagParams: t.Object({ id: t.String() }),
  getSecurityTagQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listServiceGroupsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getServiceGroupParams: t.Object({ id: t.String() }),
  getServiceGroupQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listServicesQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getServiceParams: t.Object({ id: t.String() }),
  getServiceQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listDatacentersQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getDatacenterParams: t.Object({ id: t.String() }),
  getDatacenterQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listVcenterManagersQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getVcenterManagerParams: t.Object({ id: t.String() }),
  getVcenterManagerQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listVmknicsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getVmknicParams: t.Object({ id: t.String() }),
  getVmknicQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listVmsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getVmParams: t.Object({ id: t.String() }),
  getVmQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listVnicsQuery: t.Object({
    size: t.Optional(t.Number({ default: 10 })),
    cursor: t.Optional(t.String()),
    start_time: t.Optional(t.Number()),
    end_time: t.Optional(t.Number()),
  }),
  getVnicParams: t.Object({ id: t.String() }),
  getVnicQuery: t.Object({
    time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type EntitiesModel = {
  [k in keyof typeof EntitiesModel]: UnwrapSchema<(typeof EntitiesModel)[k]>
}
