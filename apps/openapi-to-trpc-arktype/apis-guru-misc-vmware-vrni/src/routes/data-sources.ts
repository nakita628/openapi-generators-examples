import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AristaSwitchDataSourceRequestSchema,
  AristaSwitchDataSourceSchema,
  BrocadeSwitchDataSourceRequestSchema,
  BrocadeSwitchDataSourceSchema,
  CheckpointFirewallDataSourceRequestSchema,
  CheckpointFirewallDataSourceSchema,
  CiscoSwitchDataSourceRequestSchema,
  CiscoSwitchDataSourceSchema,
  DataSourceListResponseSchema,
  DellSwitchDataSourceRequestSchema,
  DellSwitchDataSourceSchema,
  HPOneViewManagerDataSourceRequestSchema,
  HPOneViewManagerDataSourceSchema,
  HPVCManagerDataSourceRequestSchema,
  HPVCManagerDataSourceSchema,
  JuniperSwitchDataSourceRequestSchema,
  JuniperSwitchDataSourceSchema,
  NSXControllerDataCollectionSchema,
  NSXVManagerDataSourceRequestSchema,
  NSXVManagerDataSourceSchema,
  PanFirewallDataSourceRequestSchema,
  PanFirewallDataSourceSchema,
  SNMP2cConfigSchema,
  SNMP3ConfigSchema,
  SNMPConfigSchema,
  UCSManagerDataSourceRequestSchema,
  UCSManagerDataSourceSchema,
  VCenterDataSourceRequestSchema,
  VCenterDataSourceSchema,
} from '../components'

const t = initTRPC.create()

export const dataSourcesRouter = t.router({
  getDataSourcesAristaSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesAristaSwitches: t.procedure
    .input(AristaSwitchDataSourceRequestSchema)
    .output(AristaSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesAristaSwitchesId: t.procedure
    .input(type({ id: 'string' }))
    .output(AristaSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesId: t.procedure
    .input(type({ id: 'string', body: AristaSwitchDataSourceSchema }))
    .output(AristaSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesAristaSwitchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesAristaSwitchesIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesAristaSwitchesIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesAristaSwitchesIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesBrocadeSwitches: t.procedure
    .input(BrocadeSwitchDataSourceRequestSchema)
    .output(BrocadeSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesBrocadeSwitchesId: t.procedure
    .input(type({ id: 'string' }))
    .output(BrocadeSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesId: t.procedure
    .input(type({ id: 'string', body: BrocadeSwitchDataSourceSchema }))
    .output(BrocadeSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesBrocadeSwitchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesBrocadeSwitchesIdDisable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesBrocadeSwitchesIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesBrocadeSwitchesIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewalls: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCheckpointFirewalls: t.procedure
    .input(CheckpointFirewallDataSourceRequestSchema)
    .output(CheckpointFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCheckpointFirewallsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CheckpointFirewallDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCheckpointFirewallsId: t.procedure
    .input(type({ id: 'string', body: CheckpointFirewallDataSourceSchema }))
    .output(CheckpointFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCheckpointFirewallsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCheckpointFirewallsIdDisable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesCheckpointFirewallsIdEnable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCiscoSwitches: t.procedure
    .input(CiscoSwitchDataSourceRequestSchema)
    .output(CiscoSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesCiscoSwitchesId: t.procedure
    .input(type({ id: 'string' }))
    .output(CiscoSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesId: t.procedure
    .input(type({ id: 'string', body: CiscoSwitchDataSourceSchema }))
    .output(CiscoSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesCiscoSwitchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCiscoSwitchesIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesCiscoSwitchesIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesCiscoSwitchesIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesDellSwitches: t.procedure
    .input(DellSwitchDataSourceRequestSchema)
    .output(DellSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesDellSwitchesId: t.procedure
    .input(type({ id: 'string' }))
    .output(DellSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesId: t.procedure
    .input(type({ id: 'string', body: DellSwitchDataSourceSchema }))
    .output(DellSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesDellSwitchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesDellSwitchesIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesDellSwitchesIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesDellSwitchesIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpovManagers: t.procedure
    .input(HPOneViewManagerDataSourceRequestSchema)
    .output(HPOneViewManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpovManagersId: t.procedure
    .input(type({ id: 'string' }))
    .output(HPOneViewManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpovManagersId: t.procedure
    .input(type({ id: 'string', body: HPOneViewManagerDataSourceSchema }))
    .output(HPOneViewManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpovManagersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpovManagersIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpovManagersIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesHpvcManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpvcManagers: t.procedure
    .input(HPVCManagerDataSourceRequestSchema)
    .output(HPVCManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesHpvcManagersId: t.procedure
    .input(type({ id: 'string' }))
    .output(HPVCManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesHpvcManagersId: t.procedure
    .input(type({ id: 'string', body: HPVCManagerDataSourceSchema }))
    .output(HPVCManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesHpvcManagersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpvcManagersIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesHpvcManagersIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesJuniperSwitches: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesJuniperSwitches: t.procedure
    .input(JuniperSwitchDataSourceRequestSchema)
    .output(JuniperSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesJuniperSwitchesId: t.procedure
    .input(type({ id: 'string' }))
    .output(JuniperSwitchDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesId: t.procedure
    .input(type({ id: 'string', body: JuniperSwitchDataSourceSchema }))
    .output(JuniperSwitchDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesJuniperSwitchesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesJuniperSwitchesIdDisable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesJuniperSwitchesIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesJuniperSwitchesIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesNsxvManagers: t.procedure
    .input(NSXVManagerDataSourceRequestSchema)
    .output(NSXVManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesNsxvManagersId: t.procedure
    .input(type({ id: 'string' }))
    .output(NSXVManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersId: t.procedure
    .input(type({ id: 'string', body: NSXVManagerDataSourceSchema }))
    .output(NSXVManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesNsxvManagersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(type({ id: 'string' }))
    .output(NSXControllerDataCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesNsxvManagersIdControllerCluster: t.procedure
    .input(type({ id: 'string', 'controller_password?': 'string', 'enabled?': 'boolean' }))
    .output(NSXControllerDataCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesNsxvManagersIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesNsxvManagersIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesPanoramaFirewalls: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesPanoramaFirewalls: t.procedure
    .input(PanFirewallDataSourceRequestSchema)
    .output(PanFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesPanoramaFirewallsId: t.procedure
    .input(type({ id: 'string' }))
    .output(PanFirewallDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesPanoramaFirewallsId: t.procedure
    .input(type({ id: 'string', body: PanFirewallDataSourceSchema }))
    .output(PanFirewallDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesPanoramaFirewallsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesPanoramaFirewallsIdDisable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataSourcesPanoramaFirewallsIdEnable: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagers: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesUcsManagers: t.procedure
    .input(UCSManagerDataSourceRequestSchema)
    .output(UCSManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesUcsManagersId: t.procedure
    .input(type({ id: 'string' }))
    .output(UCSManagerDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersId: t.procedure
    .input(type({ id: 'string', body: UCSManagerDataSourceSchema }))
    .output(UCSManagerDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesUcsManagersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesUcsManagersIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesUcsManagersIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(type({ id: 'string' }))
    .output(SNMPConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesUcsManagersIdSnmpConfig: t.procedure
    .input(
      type({
        id: 'string',
        'config_snmp_2c?': SNMP2cConfigSchema,
        'config_snmp_3?': SNMP3ConfigSchema,
        'snmp_enabled?': 'boolean',
        'snmp_version?': "'v2c' | 'v3'",
      }),
    )
    .output(SNMPConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcenters: t.procedure.output(DataSourceListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcenters: t.procedure
    .input(VCenterDataSourceRequestSchema)
    .output(VCenterDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataSourcesVcentersId: t.procedure
    .input(type({ id: 'string' }))
    .output(VCenterDataSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataSourcesVcentersId: t.procedure
    .input(type({ id: 'string', body: VCenterDataSourceSchema }))
    .output(VCenterDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataSourcesVcentersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcentersIdDisable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDataSourcesVcentersIdEnable: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
