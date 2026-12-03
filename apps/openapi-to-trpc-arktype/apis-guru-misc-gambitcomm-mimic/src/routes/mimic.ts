import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessEntrySchema,
  AgentStateSchema,
  ConfigCOAPSchema,
  ConfigDHCPSchema,
  ConfigIPMISchema,
  ConfigMQTTSchema,
  ConfigNETFLOWSchema,
  ConfigPROXYSchema,
  ConfigSFLOWSchema,
  ConfigSNMPTCPSchema,
  ConfigSNMPv3Schema,
  ConfigSSHSchema,
  ConfigSYSLOGSchema,
  ConfigTELNETSchema,
  ConfigTFTPSchema,
  ConfigTODSchema,
  ConfigWEBSchema,
  IPAliasSchema,
  IPSourceSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../components'

const t = initTRPC.create()

export const mimicRouter = t.router({
  postMimicAccessAddUserAgentsMask: t.procedure
    .input(type({ user: 'string', agents: 'string', mask: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAccessDelUser: t.procedure
    .input(type({ user: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAccessGetAcldb: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetAdmindir: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetAdminuser: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessGetEnabled: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicAccessList: t.procedure.output(type(AccessEntrySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicAccessLoadFilename: t.procedure
    .input(type({ filename: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSaveFilename: t.procedure
    .input(type({ filename: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetAcldbDatabaseName: t.procedure
    .input(type({ databaseName: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAccessSetEnabledEnabledOrNot: t.procedure
    .input(type({ enabledOrNot: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumAddIP: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        body: type(TripletSchema).array().describe('Triplet array'),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumFromAddIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumFromDeleteIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumFromList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(IPSourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetChanged: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetConfigChanged: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDelay: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetDrops: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetHost: t.procedure
    .input(type({ agentNum: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInformTimeout: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetInterface: t.procedure
    .input(type({ agentNum: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMask: t.procedure
    .input(type({ agentNum: 'number.integer' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetMibs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TripletSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetNumStarts: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOiddir: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetOwner: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPdusize: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPort: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetPrivdir: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetProtocol: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetRead: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetScen: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetSim: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStart: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetState: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStateChanged: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetValidate: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumGetWrite: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumHalt: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumIpaliasAddIPPortMaskInterface: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        mask: 'string',
        interface: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumIpaliasDeleteIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(IPAliasSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStartIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumIpaliasStatusIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumIpaliasStopIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumPause: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigCOAPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgCoapGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigCOAPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigDHCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigDHCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgDhcpParams: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigIPMISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigIPMISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgIpmiGetAttr: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientGetState: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageCard: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        msgNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        msgNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
        value: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        brokerAddr: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        cleanOrNot: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        clientID: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        aliveTime: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        action: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        password: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        username: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        msg: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        qos: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        retain: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        topic: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
        value: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigMQTTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgMqttGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigMQTTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'flowset-uid': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'field-num': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowFlowList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigNETFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgNetflowGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigNETFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowHalt: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowReload: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowResume: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        collectorIP: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        fileName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigPROXYSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigPROXYSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        target: 'string',
        targetPort: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgProxyPortList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStartPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxyPortStopPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSflowGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSFLOWSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowHalt: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowReload: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowResume: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSNMPTCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSNMPTCPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(IPAliasSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView:
    t.procedure
      .input(
        type({
          agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          groupName: 'string',
          prefix: 'string',
          securityModel: 'string',
          securityLevel: 'string',
          contextMatch: 'string',
          readView: 'string',
          writeView: 'string',
          notifyView: 'string',
        }),
      )
      .output(type('string'))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        accessName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3AccessList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSNMPv3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        groupName: 'string',
        securityModel: 'string',
        securityName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        groupName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3GroupList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        parameter: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey:
    t.procedure
      .input(
        type({
          agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          userName: 'string',
          securityName: 'string',
          authProtocol: 'string',
          authKey: 'string',
          privProtocol: 'string',
          privKey: 'string',
        }),
      )
      .output(type('string'))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        userName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3UserList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        viewName: 'string',
        viewType: 'string',
        subtree: 'string',
        mask: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        viewName: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSnmpv3ViewList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSSHSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSSHSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSshIpaliasList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(IPAliasSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSYSLOGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigSYSLOGSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgSyslogGetAttr: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgSyslogSendPri: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        pri: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hostname?': 'string',
        'message?': 'string',
        'separator?': 'string',
        'sequence?': 'string',
        'timestamp?': 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        attr: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        connectionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        user: 'string',
        password: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        connectionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        command: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        connectionID: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        signalName: 'string',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTELNETSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTELNETSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ipaddress: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(IPAliasSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetState: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TelnetUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTFTPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTFTPSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        srcfile: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        srcfile: 'string',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sessionID: 'string',
        parameter: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sessionID: 'string',
        parameter: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStart: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sessionID: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sessionID: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStop: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        sessionID: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTODSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigTODSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries:
    t.procedure
      .input(
        type({
          agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          serverAddr: 'string',
          portNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          scriptName: 'string',
          timeSec: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          numRetries: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(type('string[]'))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetArgs: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetConfig: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigWEBSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetStatistics: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebGetTrace: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ConfigWEBSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumProtocolMsgWebPortAddPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolMsgWebPortExistsPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        protocol: 'string',
        version: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStartPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebPortStopPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        argument: 'string',
        value: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        enableOrNot: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumProtocolProtGetConfig: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        prot: 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumReload: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumRemove: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumResume: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSave: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDelayDelay: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        delay: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetDropsDrops: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        drops: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetHostHost: t.procedure
    .input(type({ agentNum: 'number.integer', host: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInformTimeoutInformTimeout: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        inform_timeout: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetInterfaceInterface: t.procedure
    .input(type({ agentNum: 'number.integer', interface: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMaskMask: t.procedure
    .input(type({ agentNum: 'number.integer', mask: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetMibs: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(TripletSchema).array().describe('Triplet array'),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOiddirOiddir: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        oiddir: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetOwnerOwner: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        owner: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPdusizePdusize: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        pdusize: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPortPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetPrivdirPrivdir: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        privdir: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetProtocol: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: type(type('string').describe('Protocol string')).array(),
      }),
    )
    .output(type('number.integer[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetReadRead: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        read: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetStartStart: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        start: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetTraceTrace: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        trace: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetValidateValidate: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        validate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumSetWriteWrite: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        write: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStart: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStop: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreCopyOtherAgent: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        otherAgent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreExistsVar: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreGetVar: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStoreList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreLreplaceVarIndex: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumStorePersistsVar: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreSetVarPersist: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
        persist: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumStoreUnsetVar: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        var: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTimerScriptAddScriptIntervalArg: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        script: 'string',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        arg: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        script: 'string',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        arg: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTimerScriptList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TimerScriptSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumTrapConfigAddIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumTrapConfigDeleteIPPort: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        IP: 'string',
        port: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapConfigList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(TrapDestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumTrapList: t.procedure
    .input(type({ agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('string[]').describe('array of OID or Object strings'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicAgentAgentNumValueAddObjectInstance: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueEvalObjectInstance: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueGetObjectInstanceVariable: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
        variable: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInfoObject: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueInstancesObject: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueListOID: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        OID: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMevalObjInsArray: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objInsArray: 'string[][]',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMgetObjInsVarArray: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        objInsVarArray: 'string[][]',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueMibObject: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMset: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string[][]',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueMunset: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string[][]',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueNameOID: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        OID: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueOidObject: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicAgentAgentNumValueRemoveObjectInstance: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueSetObjectInstanceVariable: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
        variable: 'string',
        body: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueSplitOID: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        OID: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueStateGetObject: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueStateSetObjectState: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        state: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicAgentAgentNumValueUnsetObjectInstanceVariable: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
        variable: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicAgentAgentNumValueVariablesObjectInstance: t.procedure
    .input(
      type({
        agentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        object: 'string',
        instance: 'string',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicClearFirstAgentNumLastAgentNum: t.procedure
    .input(
      type({
        firstAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        lastAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetActiveDataList: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetActiveList: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetCfgfile: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetCfgfileChanged: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetChangedConfigList: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetChangedStateList: t.procedure.output(type(AgentStateSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicGetClients: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetConfiguredList: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetInterfaces: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetLast: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetLog: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetMax: t.procedure
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetNetaddr: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetNetdev: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetProduct: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetProtocols: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetReturn: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicGetVersion: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum: t.procedure
    .input(
      type({
        cfgFile: 'string',
        firstAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        lastAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        startAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicMgetInfoArray: t.procedure
    .input(type({ infoArray: 'string[]' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicProtocolMsgCoapGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgDhcpGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgIpmiGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgMqttGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgNetflowGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgProxyGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSflowGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSnmptcpGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSshGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgSyslogGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTelnetGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTftpGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgTodGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMimicProtocolMsgWebGetStatsHdr: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicSave: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSaveasCfgFileFirstAgentNumLastAgentNum: t.procedure
    .input(
      type({
        cfgFile: 'string',
        firstAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        lastAgentNum: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetLog: t.procedure
    .input(type('string'))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetNetdev: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicSetPersistent: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStart: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStop: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreExistsVar: t.procedure
    .input(type({ var: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreGetVar: t.procedure
    .input(type({ var: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStoreList: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMimicStoreLreplaceVarIndex: t.procedure
    .input(
      type({
        var: 'string',
        index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicStorePersistsVar: t.procedure
    .input(type({ var: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreSetVarPersist: t.procedure
    .input(
      type({
        var: 'string',
        persist: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        body: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicStoreUnsetVar: t.procedure
    .input(type({ var: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMimicTerminate: t.procedure
    .output(type({ '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMimicTimerScriptAddScriptIntervalArg: t.procedure
    .input(
      type({
        script: 'string',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        arg: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMimicTimerScriptDeleteScriptIntervalArg: t.procedure
    .input(
      type({
        script: 'string',
        interval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        arg: 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMimicTimerScriptList: t.procedure.output(type(TimerScriptSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
