import { Schema } from 'effect'

export const AccessEntrySchema = Schema.Struct({
  access_mask: Schema.optionalKey(Schema.String),
  agent_range: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AccessEntry' })

export type AccessEntry = Schema.Schema.Type<typeof AccessEntrySchema>

export const AgentStateSchema = Schema.Struct({
  agentNum: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  state: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'AgentState' })

export type AgentState = Schema.Schema.Type<typeof AgentStateSchema>

export const ConfigCOAPSchema = Schema.Struct({
  keystore: Schema.optionalKey(Schema.String),
  primary_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rule: Schema.optionalKey(Schema.String),
  secure_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ConfigCOAP' })

export type ConfigCOAP = Schema.Schema.Type<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = Schema.Struct({
  add_options: Schema.optionalKey(Schema.String),
  classid: Schema.optionalKey(Schema.String),
  hwaddr: Schema.optionalKey(Schema.String),
  script: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigDHCP' })

export type ConfigDHCP = Schema.Schema.Type<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = Schema.Struct({
  primary_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  secure_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigIPMI' })

export type ConfigIPMI = Schema.Schema.Type<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = Schema.Struct({
  broker: Schema.optionalKey(Schema.String),
  clientid: Schema.optionalKey(Schema.String),
  filename: Schema.optionalKey(Schema.String),
  is_tls: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  tls_conf_filename: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigMQTT' })

export type ConfigMQTT = Schema.Schema.Type<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = Schema.Struct({
  bundleflowsets: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  collector: Schema.optionalKey(Schema.String),
  collectorport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigNETFLOW' })

export type ConfigNETFLOW = Schema.Schema.Type<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = Schema.Struct({
  TCP_NODELAY: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  client_to_server: Schema.optionalKey(Schema.String),
  disconnect_delay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  max_connects: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  portno: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  pre_connect: Schema.optionalKey(Schema.String),
  server_to_client: Schema.optionalKey(Schema.String),
  target: Schema.optionalKey(Schema.String),
  transport: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigPROXY' })

export type ConfigPROXY = Schema.Schema.Type<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = Schema.Struct({
  collector: Schema.optionalKey(Schema.String),
  collectorport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  encoding_type: Schema.optionalKey(Schema.String),
  filename: Schema.optionalKey(Schema.String),
  flows_per_min: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  include_samples: Schema.optionalKey(Schema.String),
  records_per_sample: Schema.optionalKey(Schema.String),
  samples_per_datagram: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigSFLOW' })

export type ConfigSFLOW = Schema.Schema.Type<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = Schema.Struct({
  connections: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ConfigSNMPTCP' })

export type ConfigSNMPTCP = Schema.Schema.Type<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = Schema.Struct({
  context_engine_id: Schema.optionalKey(Schema.String),
  engine_id: Schema.optionalKey(Schema.String),
  usm_db: Schema.optionalKey(Schema.String),
  vacm_db: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigSNMPv3' })

export type ConfigSNMPv3 = Schema.Schema.Type<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigSSH' })

export type ConfigSSH = Schema.Schema.Type<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = Schema.Struct({
  client: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  localport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  separator: Schema.optionalKey(Schema.String),
  sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  server: Schema.optionalKey(Schema.String),
  serverport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  timestamp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigSYSLOG' })

export type ConfigSYSLOG = Schema.Schema.Type<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = Schema.Struct({
  keymap: Schema.optionalKey(Schema.String),
  paging_prompt: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  prompt: Schema.optionalKey(Schema.String),
  rule: Schema.optionalKey(Schema.String),
  userdb: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigTELNET' })

export type ConfigTELNET = Schema.Schema.Type<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = Schema.Struct({
  cache: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  client: Schema.optionalKey(Schema.String),
  dstfile: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  script: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  srcfile: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  trace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigTFTP' })

export type ConfigTFTP = Schema.Schema.Type<typeof ConfigTFTPSchema>

export const ConfigTODSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  script: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ConfigTOD' })

export type ConfigTOD = Schema.Schema.Type<typeof ConfigTODSchema>

export const ConfigWEBSchema = Schema.Struct({
  is_persistent_connections: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  password: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rule: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  wsdl: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConfigWEB' })

export type ConfigWEB = Schema.Schema.Type<typeof ConfigWEBSchema>

export const IPAliasSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  interface: Schema.optionalKey(Schema.String),
  mask: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'IPAlias' })

export type IPAlias = Schema.Schema.Type<typeof IPAliasSchema>

export const IPSourceSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'IPSource' })

export type IPSource = Schema.Schema.Type<typeof IPSourceSchema>

export const SyslogMsgSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  separator: Schema.optionalKey(Schema.String),
  sequence: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SyslogMsg' })

export type SyslogMsg = Schema.Schema.Type<typeof SyslogMsgSchema>

export const TelnetUserSchema = Schema.Struct({
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  hasPassword: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  password: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TelnetUser' })

export type TelnetUser = Schema.Schema.Type<typeof TelnetUserSchema>

export const TimerScriptSchema = Schema.Struct({
  arg: Schema.optionalKey(Schema.String),
  interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  script: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TimerScript' })

export type TimerScript = Schema.Schema.Type<typeof TimerScriptSchema>

export const TrapDestSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'TrapDest' })

export type TrapDest = Schema.Schema.Type<typeof TrapDestSchema>

export const TripletSchema = Schema.Struct({
  device: Schema.optionalKey(Schema.String),
  mib: Schema.optionalKey(Schema.String),
  scenario: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Triplet' })

export type Triplet = Schema.Schema.Type<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
