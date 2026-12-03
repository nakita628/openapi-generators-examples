import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessEntrySchema = z.object({
  access_mask: z.string().exactOptional(),
  agent_range: z.string().exactOptional(),
  user: z.string().exactOptional(),
})

export type AccessEntry = z.infer<typeof AccessEntrySchema>

export const AgentStateSchema = z.object({
  agentNum: z.int32().exactOptional(),
  state: z.int32().exactOptional(),
})

export type AgentState = z.infer<typeof AgentStateSchema>

export const ConfigCOAPSchema = z.object({
  keystore: z.string().exactOptional(),
  primary_port: z.int32().exactOptional(),
  rule: z.string().exactOptional(),
  secure_port: z.int32().exactOptional(),
})

export type ConfigCOAP = z.infer<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = z.object({
  add_options: z.string().exactOptional(),
  classid: z.string().exactOptional(),
  hwaddr: z.string().exactOptional(),
  script: z.string().exactOptional(),
})

export type ConfigDHCP = z.infer<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = z.object({
  primary_port: z.int32().exactOptional(),
  secure_port: z.int32().exactOptional(),
  version: z.string().exactOptional(),
})

export type ConfigIPMI = z.infer<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = z.object({
  broker: z.string().exactOptional(),
  clientid: z.string().exactOptional(),
  filename: z.string().exactOptional(),
  is_tls: z.string().exactOptional(),
  password: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  tls_conf_filename: z.string().exactOptional(),
  username: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type ConfigMQTT = z.infer<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = z.object({
  bundleflowsets: z.int32().exactOptional(),
  collector: z.string().exactOptional(),
  collectorport: z.int32().exactOptional(),
  filename: z.string().exactOptional(),
})

export type ConfigNETFLOW = z.infer<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = z.object({
  TCP_NODELAY: z.int32().exactOptional(),
  client_to_server: z.string().exactOptional(),
  disconnect_delay: z.int32().exactOptional(),
  max_connects: z.int32().exactOptional(),
  portno: z.int32().exactOptional(),
  pre_connect: z.string().exactOptional(),
  server_to_client: z.string().exactOptional(),
  target: z.string().exactOptional(),
  transport: z.string().exactOptional(),
})

export type ConfigPROXY = z.infer<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = z.object({
  collector: z.string().exactOptional(),
  collectorport: z.int32().exactOptional(),
  encoding_type: z.string().exactOptional(),
  filename: z.string().exactOptional(),
  flows_per_min: z.int32().exactOptional(),
  include_samples: z.string().exactOptional(),
  records_per_sample: z.string().exactOptional(),
  samples_per_datagram: z.string().exactOptional(),
})

export type ConfigSFLOW = z.infer<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = z.object({ connections: z.int32().exactOptional() })

export type ConfigSNMPTCP = z.infer<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = z.object({
  context_engine_id: z.string().exactOptional(),
  engine_id: z.string().exactOptional(),
  usm_db: z.string().exactOptional(),
  vacm_db: z.string().exactOptional(),
})

export type ConfigSNMPv3 = z.infer<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = z.object({
  port: z.int32().exactOptional(),
  version: z.string().exactOptional(),
})

export type ConfigSSH = z.infer<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = z.object({
  client: z.string().exactOptional(),
  hostname: z.string().exactOptional(),
  localport: z.int32().exactOptional(),
  separator: z.string().exactOptional(),
  sequence: z.int32().exactOptional(),
  server: z.string().exactOptional(),
  serverport: z.int32().exactOptional(),
  timestamp: z.string().exactOptional(),
})

export type ConfigSYSLOG = z.infer<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = z.object({
  keymap: z.string().exactOptional(),
  paging_prompt: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  prompt: z.string().exactOptional(),
  rule: z.string().exactOptional(),
  userdb: z.string().exactOptional(),
})

export type ConfigTELNET = z.infer<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = z.object({
  cache: z.int32().exactOptional(),
  client: z.string().exactOptional(),
  dstfile: z.string().exactOptional(),
  mode: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  retries: z.int32().exactOptional(),
  script: z.string().exactOptional(),
  server: z.string().exactOptional(),
  srcfile: z.string().exactOptional(),
  timeout: z.int32().exactOptional(),
  trace: z.string().exactOptional(),
})

export type ConfigTFTP = z.infer<typeof ConfigTFTPSchema>

export const ConfigTODSchema = z.object({
  port: z.int32().exactOptional(),
  retries: z.int32().exactOptional(),
  script: z.string().exactOptional(),
  server: z.string().exactOptional(),
  timeout: z.int32().exactOptional(),
})

export type ConfigTOD = z.infer<typeof ConfigTODSchema>

export const ConfigWEBSchema = z.object({
  is_persistent_connections: z.int32().exactOptional(),
  password: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  rule: z.string().exactOptional(),
  username: z.string().exactOptional(),
  wsdl: z.string().exactOptional(),
})

export type ConfigWEB = z.infer<typeof ConfigWEBSchema>

export const IPAliasSchema = z.object({
  IP: z.string().exactOptional(),
  interface: z.string().exactOptional(),
  mask: z.string().exactOptional(),
  port: z.int32().exactOptional(),
})

export type IPAlias = z.infer<typeof IPAliasSchema>

export const IPSourceSchema = z.object({
  IP: z.string().exactOptional(),
  port: z.int32().exactOptional(),
})

export type IPSource = z.infer<typeof IPSourceSchema>

export const SyslogMsgSchema = z.object({
  hostname: z.string().exactOptional(),
  message: z.string().exactOptional(),
  separator: z.string().exactOptional(),
  sequence: z.string().exactOptional(),
  timestamp: z.string().exactOptional(),
})

export type SyslogMsg = z.infer<typeof SyslogMsgSchema>

export const TelnetUserSchema = z.object({
  groups: z.array(z.string()).exactOptional(),
  hasPassword: z.int32().exactOptional(),
  password: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type TelnetUser = z.infer<typeof TelnetUserSchema>

export const TimerScriptSchema = z.object({
  arg: z.string().exactOptional(),
  interval: z.int32().exactOptional(),
  script: z.string().exactOptional(),
})

export type TimerScript = z.infer<typeof TimerScriptSchema>

export const TrapDestSchema = z.object({
  IP: z.string().exactOptional(),
  port: z.int32().exactOptional(),
})

export type TrapDest = z.infer<typeof TrapDestSchema>

export const TripletSchema = z.object({
  device: z.string().exactOptional(),
  mib: z.string().exactOptional(),
  scenario: z.int32().exactOptional(),
})

export type Triplet = z.infer<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postMimicAccessAddUserAgentsMaskHandler = defineHandler({
  param: z.object({ user: z.string(), agents: z.string(), mask: z.string() }),
  response: z.string(),
})

export const deleteMimicAccessDelUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
  response: z.string(),
})

export const getMimicAccessGetAcldbHandler = defineHandler({ response: z.string() })

export const getMimicAccessGetAdmindirHandler = defineHandler({ response: z.string() })

export const getMimicAccessGetAdminuserHandler = defineHandler({ response: z.string() })

export const getMimicAccessGetEnabledHandler = defineHandler({ response: z.string() })

export const getMimicAccessListHandler = defineHandler({ response: z.array(AccessEntrySchema) })

export const putMimicAccessLoadFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
  response: z.array(z.string()),
})

export const putMimicAccessSaveFilenameHandler = defineHandler({
  param: z.object({ filename: z.string() }),
  response: z.array(z.string()),
})

export const putMimicAccessSetAcldbDatabaseNameHandler = defineHandler({
  param: z.object({ databaseName: z.string() }),
  response: z.string(),
})

export const putMimicAccessSetEnabledEnabledOrNotHandler = defineHandler({
  param: z.object({ enabledOrNot: z.string() }),
  response: z.string(),
})

export const postMimicAgentAgentNumAddIPHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
  }),
  json: z.array(TripletSchema).meta({ description: 'Triplet array' }),
  response: z.string(),
})

export const postMimicAgentAgentNumFromAddIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumFromDeleteIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumFromListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(IPSourceSchema),
})

export const getMimicAgentAgentNumGetChangedHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetConfigChangedHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetDelayHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetDropsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetHostHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetInformTimeoutHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetInterfaceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetMaskHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetMibsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TripletSchema),
})

export const getMimicAgentAgentNumGetNumStartsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetOiddirHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetOwnerHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetPdusizeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetPrivdirHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetProtocolHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumGetReadHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetScenHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetSimHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetStartHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumGetStateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetStateChangedHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetValidateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumGetWriteHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumHaltHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const postMimicAgentAgentNumIpaliasAddIPPortMaskInterfaceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    mask: z.string(),
    interface: z.string(),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumIpaliasDeleteIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumIpaliasListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(IPAliasSchema),
})

export const putMimicAgentAgentNumIpaliasStartIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumIpaliasStatusIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumIpaliasStopIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumPauseHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigCOAPSchema,
})

export const getMimicAgentAgentNumProtocolMsgCoapGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigCOAPSchema,
})

export const putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigDHCPSchema,
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigDHCPSchema,
})

export const getMimicAgentAgentNumProtocolMsgDhcpParamsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.object({})),
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigIPMISchema,
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigIPMISchema,
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetAttrHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    attr: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetAttrValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    attr: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetProtstateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetStateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageCardHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttrHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    msgNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    attr: z.string(),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValueHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      msgNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      attr: z.string(),
      value: z.string(),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNumHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    subNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddrHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    brokerAddr: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNotHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cleanOrNot: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.array(z.int32()),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientIDHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    clientID: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTimeHandler = defineHandler(
  {
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      aliveTime: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.array(z.int32()),
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectActionHandler = defineHandler(
  {
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      action: z.string(),
    }),
    response: z.array(z.int32()),
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPasswordHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    password: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPortPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsernameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    username: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsgHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    msg: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQosHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    qos: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetainHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    retain: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopicHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    topic: z.string(),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCardHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttrHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      subNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      attr: z.string(),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValueHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      subNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      attr: z.string(),
      value: z.string(),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNumHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    subNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigMQTTSchema,
})

export const getMimicAgentAgentNumProtocolMsgMqttGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigMQTTSchema,
})

export const putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalIntervalHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      interval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalIntervalHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      interval: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValueHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      'flowset-uid': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      'field-num': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      attr: z.string(),
      value: z.string(),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgNetflowFlowListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.object({})),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigNETFLOWSchema,
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigNETFLOWSchema,
})

export const putMimicAgentAgentNumProtocolMsgNetflowHaltHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowReloadHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowResumeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIPHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    collectorIP: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileNameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    fileName: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigPROXYSchema,
})

export const getMimicAgentAgentNumProtocolMsgProxyGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigPROXYSchema,
})

export const postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      target: z.string(),
      targetPort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgProxyPortListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStartPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStopPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSFLOWSchema,
})

export const getMimicAgentAgentNumProtocolMsgSflowGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSFLOWSchema,
})

export const putMimicAgentAgentNumProtocolMsgSflowHaltHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSflowReloadHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSflowResumeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSNMPTCPSchema,
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSNMPTCPSchema,
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(IPAliasSchema),
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyViewHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupName: z.string(),
      prefix: z.string(),
      securityModel: z.string(),
      securityLevel: z.string(),
      contextMatch: z.string(),
      readView: z.string(),
      writeView: z.string(),
      notifyView: z.string(),
    }),
    response: z.string(),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClearHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessNameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    accessName: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3AccessListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSNMPv3Schema,
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineidHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginebootsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineidHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetimeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityNameHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      groupName: z.string(),
      securityModel: z.string(),
      securityName: z.string(),
    }),
    response: z.string(),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClearHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupNameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    groupName: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GroupListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    parameter: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKeyHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      userName: z.string(),
      securityName: z.string(),
      authProtocol: z.string(),
      authKey: z.string(),
      privProtocol: z.string(),
      privKey: z.string(),
    }),
    response: z.string(),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClearHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserNameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    userName: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3UserListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilenameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    filename: z.string(),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilenameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    filename: z.string(),
  }),
  response: z.array(z.string()),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMaskHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      viewName: z.string(),
      viewType: z.string(),
      subtree: z.string(),
      mask: z.string(),
    }),
    response: z.string(),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClearHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewNameHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    viewName: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3ViewListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumProtocolMsgSshGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgSshGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSSHSchema,
})

export const getMimicAgentAgentNumProtocolMsgSshGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgSshGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSSHSchema,
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    ipaddress: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    ipaddress: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgSshIpaliasListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(IPAliasSchema),
})

export const putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSYSLOGSchema,
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigSYSLOGSchema,
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetAttrHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    attr: z.string(),
  }),
  response: z.string(),
})

export const postMimicAgentAgentNumProtocolMsgSyslogSendPriHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    pri: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: SyslogMsgSchema,
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetAttrValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    attr: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPasswordHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      connectionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      user: z.string(),
      password: z.string(),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommandHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      connectionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      command: z.string(),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalNameHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      connectionID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      signalName: z.string(),
    }),
    response: z.array(z.string()),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTELNETSchema,
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTELNETSchema,
})

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      ipaddress: z.string(),
      port: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.string(),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(IPAliasSchema),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetConnectionsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymapHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdbHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetStateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdbHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUsersHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TelnetUserSchema),
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTFTPSchema,
})

export const getMimicAgentAgentNumProtocolMsgTftpGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTFTPSchema,
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfileHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    srcfile: z.string(),
  }),
  response: z.array(z.int32()),
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfileHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    srcfile: z.string(),
  }),
  response: z.array(z.int32()),
})

export const putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameterHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sessionID: z.string(),
    parameter: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sessionID: z.string(),
    parameter: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStartHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sessionID: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDStatusHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sessionID: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStopHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    sessionID: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgTodGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgTodGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTODSchema,
})

export const getMimicAgentAgentNumProtocolMsgTodGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgTodGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigTODSchema,
})

export const getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetriesHandler =
  defineHandler({
    param: z.object({
      agentNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      serverAddr: z.string(),
      portNum: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      scriptName: z.string(),
      timeSec: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      numRetries: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    response: z.array(z.string()),
  })

export const putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgWebGetArgsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.object({}),
})

export const getMimicAgentAgentNumProtocolMsgWebGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigWEBSchema,
})

export const getMimicAgentAgentNumProtocolMsgWebGetStatisticsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.int32()),
})

export const getMimicAgentAgentNumProtocolMsgWebGetTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ConfigWEBSchema,
})

export const postMimicAgentAgentNumProtocolMsgWebPortAddPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolMsgWebPortExistsPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const deleteMimicAgentAgentNumProtocolMsgWebPortRemovePortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersionHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    protocol: z.string(),
    version: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgWebPortStartPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgWebPortStopPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValueHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    argument: z.string(),
    value: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNotHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    enableOrNot: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumProtocolProtGetConfigHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    prot: z.string(),
  }),
  response: z.object({}),
})

export const putMimicAgentAgentNumReloadHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumRemoveHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumResumeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSaveHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetDelayDelayHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetDropsDropsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    drops: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetHostHostHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    host: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetInformTimeoutInformTimeoutHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    inform_timeout: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetInterfaceInterfaceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    interface: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetMaskMaskHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    mask: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetMibsHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.array(TripletSchema).meta({ description: 'Triplet array' }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetOiddirOiddirHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    oiddir: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetOwnerOwnerHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    owner: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetPdusizePdusizeHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    pdusize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetPortPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetPrivdirPrivdirHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    privdir: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetProtocolHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.array(z.string().meta({ description: 'Protocol string' })),
  response: z.array(z.int()),
})

export const putMimicAgentAgentNumSetReadReadHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    read: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetStartStartHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    start: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumSetTraceTraceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    trace: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetValidateValidateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    validate: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.int32(),
})

export const putMimicAgentAgentNumSetWriteWriteHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    write: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumStartHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumStopHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumStoreCopyOtherAgentHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    otherAgent: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumStoreExistsVarHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumStoreGetVarHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumStoreListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const putMimicAgentAgentNumStoreLreplaceVarIndexHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.string(),
  response: z.string(),
})

export const getMimicAgentAgentNumStorePersistsVarHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumStoreSetVarPersistHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
    persist: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.string(),
  response: z.string(),
})

export const putMimicAgentAgentNumStoreUnsetVarHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    var: z.string(),
  }),
  response: z.string(),
})

export const postMimicAgentAgentNumTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    script: z.string(),
    interval: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    arg: z.string(),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    script: z.string(),
    interval: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    arg: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumTimerScriptListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TimerScriptSchema),
})

export const postMimicAgentAgentNumTrapConfigAddIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumTrapConfigDeleteIPPortHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    IP: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumTrapConfigListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(TrapDestSchema),
})

export const getMimicAgentAgentNumTrapListHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()).meta({ description: 'array of OID or Object strings' }),
})

export const postMimicAgentAgentNumValueAddObjectInstanceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueEvalObjectInstanceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueGetObjectInstanceVariableHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
    variable: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueInfoObjectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueInstancesObjectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumValueListOIDHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    OID: z.string(),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumValueMevalObjInsArrayHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    objInsArray: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumValueMgetObjInsVarArrayHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    objInsVarArray: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    ),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumValueMibObjectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumValueMsetHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.array(z.array(z.string())),
  response: z.string(),
})

export const putMimicAgentAgentNumValueMunsetHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.array(z.array(z.string())),
  response: z.string(),
})

export const getMimicAgentAgentNumValueNameOIDHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    OID: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueOidObjectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
  }),
  response: z.string(),
})

export const deleteMimicAgentAgentNumValueRemoveObjectInstanceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumValueSetObjectInstanceVariableHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
    variable: z.string(),
  }),
  json: z.string(),
  response: z.string(),
})

export const getMimicAgentAgentNumValueSplitOIDHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    OID: z.string(),
  }),
  response: z.array(z.string()),
})

export const getMimicAgentAgentNumValueStateGetObjectHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumValueStateSetObjectStateHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    state: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.string(),
})

export const putMimicAgentAgentNumValueUnsetObjectInstanceVariableHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
    variable: z.string(),
  }),
  response: z.string(),
})

export const getMimicAgentAgentNumValueVariablesObjectInstanceHandler = defineHandler({
  param: z.object({
    agentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    object: z.string(),
    instance: z.string(),
  }),
  response: z.array(z.string()),
})

export const putMimicClearFirstAgentNumLastAgentNumHandler = defineHandler({
  param: z.object({
    firstAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    lastAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetActiveDataListHandler = defineHandler({ response: z.array(z.int32()) })

export const getMimicGetActiveListHandler = defineHandler({ response: z.array(z.int32()) })

export const getMimicGetCfgfileHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetCfgfileChangedHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetChangedConfigListHandler = defineHandler({ response: z.array(z.int32()) })

export const getMimicGetChangedStateListHandler = defineHandler({
  response: z.array(AgentStateSchema),
})

export const getMimicGetClientsHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetConfiguredListHandler = defineHandler({ response: z.array(z.int32()) })

export const getMimicGetInterfacesHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetLastHandler = defineHandler({ response: z.int32() })

export const getMimicGetLogHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const getMimicGetMaxHandler = defineHandler({ response: z.int32() })

export const getMimicGetNetaddrHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetNetdevHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const getMimicGetProductHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetProtocolsHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const getMimicGetReturnHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const getMimicGetVersionHandler = defineHandler({ response: z.string() })

export const putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNumHandler = defineHandler({
  param: z.object({
    cfgFile: z.string(),
    firstAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    lastAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    startAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.record(z.string(), z.int32()),
})

export const getMimicMgetInfoArrayHandler = defineHandler({
  param: z.object({
    infoArray: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(z.object({})),
})

export const getMimicProtocolMsgCoapGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgDhcpGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgIpmiGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgMqttGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgNetflowGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgProxyGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgSflowGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgSnmptcpGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgSshGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgSyslogGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgTelnetGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgTftpGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgTodGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const getMimicProtocolMsgWebGetStatsHdrHandler = defineHandler({
  response: z.array(z.string()),
})

export const putMimicSaveHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const putMimicSaveasCfgFileFirstAgentNumLastAgentNumHandler = defineHandler({
  param: z.object({
    cfgFile: z.string(),
    firstAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    lastAgentNum: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.record(z.string(), z.int32()),
})

export const putMimicSetLogHandler = defineHandler({ json: z.string(), response: z.string() })

export const putMimicSetNetdevHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const putMimicSetPersistentHandler = defineHandler({
  response: z.record(z.string(), z.int32()),
})

export const putMimicStartHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const putMimicStopHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const getMimicStoreExistsVarHandler = defineHandler({
  param: z.object({ var: z.string() }),
  response: z.string(),
})

export const getMimicStoreGetVarHandler = defineHandler({
  param: z.object({ var: z.string() }),
  response: z.string(),
})

export const getMimicStoreListHandler = defineHandler({ response: z.array(z.string()) })

export const putMimicStoreLreplaceVarIndexHandler = defineHandler({
  param: z.object({
    var: z.string(),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.string(),
  response: z.string(),
})

export const getMimicStorePersistsVarHandler = defineHandler({
  param: z.object({ var: z.string() }),
  response: z.string(),
})

export const putMimicStoreSetVarPersistHandler = defineHandler({
  param: z.object({
    var: z.string(),
    persist: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: z.string(),
  response: z.string(),
})

export const putMimicStoreUnsetVarHandler = defineHandler({
  param: z.object({ var: z.string() }),
  response: z.string(),
})

export const putMimicTerminateHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const postMimicTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: z.object({
    script: z.string(),
    interval: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    arg: z.string(),
  }),
  response: z.string(),
})

export const deleteMimicTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: z.object({
    script: z.string(),
    interval: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    arg: z.string(),
  }),
  response: z.string(),
})

export const getMimicTimerScriptListHandler = defineHandler({
  response: z.array(TimerScriptSchema),
})
