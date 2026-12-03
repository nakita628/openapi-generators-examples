import { Type, type Static } from 'typebox'

export const AccessEntrySchema = Type.Object(
  {
    access_mask: Type.Optional(Type.String()),
    agent_range: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
  },
  { ref: 'AccessEntry' },
)

export type AccessEntry = Static<typeof AccessEntrySchema>

export const AgentStateSchema = Type.Object(
  { agentNum: Type.Optional(Type.Integer()), state: Type.Optional(Type.Integer()) },
  { ref: 'AgentState' },
)

export type AgentState = Static<typeof AgentStateSchema>

export const ConfigCOAPSchema = Type.Object(
  {
    keystore: Type.Optional(Type.String()),
    primary_port: Type.Optional(Type.Integer()),
    rule: Type.Optional(Type.String()),
    secure_port: Type.Optional(Type.Integer()),
  },
  { ref: 'ConfigCOAP' },
)

export type ConfigCOAP = Static<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = Type.Object(
  {
    add_options: Type.Optional(Type.String()),
    classid: Type.Optional(Type.String()),
    hwaddr: Type.Optional(Type.String()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'ConfigDHCP' },
)

export type ConfigDHCP = Static<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = Type.Object(
  {
    primary_port: Type.Optional(Type.Integer()),
    secure_port: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'ConfigIPMI' },
)

export type ConfigIPMI = Static<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = Type.Object(
  {
    broker: Type.Optional(Type.String()),
    clientid: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    is_tls: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    tls_conf_filename: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'ConfigMQTT' },
)

export type ConfigMQTT = Static<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = Type.Object(
  {
    bundleflowsets: Type.Optional(Type.Integer()),
    collector: Type.Optional(Type.String()),
    collectorport: Type.Optional(Type.Integer()),
    filename: Type.Optional(Type.String()),
  },
  { ref: 'ConfigNETFLOW' },
)

export type ConfigNETFLOW = Static<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = Type.Object(
  {
    TCP_NODELAY: Type.Optional(Type.Integer()),
    client_to_server: Type.Optional(Type.String()),
    disconnect_delay: Type.Optional(Type.Integer()),
    max_connects: Type.Optional(Type.Integer()),
    portno: Type.Optional(Type.Integer()),
    pre_connect: Type.Optional(Type.String()),
    server_to_client: Type.Optional(Type.String()),
    target: Type.Optional(Type.String()),
    transport: Type.Optional(Type.String()),
  },
  { ref: 'ConfigPROXY' },
)

export type ConfigPROXY = Static<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = Type.Object(
  {
    collector: Type.Optional(Type.String()),
    collectorport: Type.Optional(Type.Integer()),
    encoding_type: Type.Optional(Type.String()),
    filename: Type.Optional(Type.String()),
    flows_per_min: Type.Optional(Type.Integer()),
    include_samples: Type.Optional(Type.String()),
    records_per_sample: Type.Optional(Type.String()),
    samples_per_datagram: Type.Optional(Type.String()),
  },
  { ref: 'ConfigSFLOW' },
)

export type ConfigSFLOW = Static<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = Type.Object(
  { connections: Type.Optional(Type.Integer()) },
  { ref: 'ConfigSNMPTCP' },
)

export type ConfigSNMPTCP = Static<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = Type.Object(
  {
    context_engine_id: Type.Optional(Type.String()),
    engine_id: Type.Optional(Type.String()),
    usm_db: Type.Optional(Type.String()),
    vacm_db: Type.Optional(Type.String()),
  },
  { ref: 'ConfigSNMPv3' },
)

export type ConfigSNMPv3 = Static<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = Type.Object(
  { port: Type.Optional(Type.Integer()), version: Type.Optional(Type.String()) },
  { ref: 'ConfigSSH' },
)

export type ConfigSSH = Static<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = Type.Object(
  {
    client: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    localport: Type.Optional(Type.Integer()),
    separator: Type.Optional(Type.String()),
    sequence: Type.Optional(Type.Integer()),
    server: Type.Optional(Type.String()),
    serverport: Type.Optional(Type.Integer()),
    timestamp: Type.Optional(Type.String()),
  },
  { ref: 'ConfigSYSLOG' },
)

export type ConfigSYSLOG = Static<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = Type.Object(
  {
    keymap: Type.Optional(Type.String()),
    paging_prompt: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    prompt: Type.Optional(Type.String()),
    rule: Type.Optional(Type.String()),
    userdb: Type.Optional(Type.String()),
  },
  { ref: 'ConfigTELNET' },
)

export type ConfigTELNET = Static<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = Type.Object(
  {
    cache: Type.Optional(Type.Integer()),
    client: Type.Optional(Type.String()),
    dstfile: Type.Optional(Type.String()),
    mode: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
    script: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    srcfile: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
    trace: Type.Optional(Type.String()),
  },
  { ref: 'ConfigTFTP' },
)

export type ConfigTFTP = Static<typeof ConfigTFTPSchema>

export const ConfigTODSchema = Type.Object(
  {
    port: Type.Optional(Type.Integer()),
    retries: Type.Optional(Type.Integer()),
    script: Type.Optional(Type.String()),
    server: Type.Optional(Type.String()),
    timeout: Type.Optional(Type.Integer()),
  },
  { ref: 'ConfigTOD' },
)

export type ConfigTOD = Static<typeof ConfigTODSchema>

export const ConfigWEBSchema = Type.Object(
  {
    is_persistent_connections: Type.Optional(Type.Integer()),
    password: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    rule: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    wsdl: Type.Optional(Type.String()),
  },
  { ref: 'ConfigWEB' },
)

export type ConfigWEB = Static<typeof ConfigWEBSchema>

export const IPAliasSchema = Type.Object(
  {
    IP: Type.Optional(Type.String()),
    interface: Type.Optional(Type.String()),
    mask: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
  },
  { ref: 'IPAlias' },
)

export type IPAlias = Static<typeof IPAliasSchema>

export const IPSourceSchema = Type.Object(
  { IP: Type.Optional(Type.String()), port: Type.Optional(Type.Integer()) },
  { ref: 'IPSource' },
)

export type IPSource = Static<typeof IPSourceSchema>

export const SyslogMsgSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    separator: Type.Optional(Type.String()),
    sequence: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.String()),
  },
  { ref: 'SyslogMsg' },
)

export type SyslogMsg = Static<typeof SyslogMsgSchema>

export const TelnetUserSchema = Type.Object(
  {
    groups: Type.Optional(Type.Array(Type.String())),
    hasPassword: Type.Optional(Type.Integer()),
    password: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
  },
  { ref: 'TelnetUser' },
)

export type TelnetUser = Static<typeof TelnetUserSchema>

export const TimerScriptSchema = Type.Object(
  {
    arg: Type.Optional(Type.String()),
    interval: Type.Optional(Type.Integer()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'TimerScript' },
)

export type TimerScript = Static<typeof TimerScriptSchema>

export const TrapDestSchema = Type.Object(
  { IP: Type.Optional(Type.String()), port: Type.Optional(Type.Integer()) },
  { ref: 'TrapDest' },
)

export type TrapDest = Static<typeof TrapDestSchema>

export const TripletSchema = Type.Object(
  {
    device: Type.Optional(Type.String()),
    mib: Type.Optional(Type.String()),
    scenario: Type.Optional(Type.Integer()),
  },
  { ref: 'Triplet' },
)

export type Triplet = Static<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
