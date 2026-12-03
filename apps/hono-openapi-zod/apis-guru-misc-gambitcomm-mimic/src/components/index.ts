import * as z from 'zod'

export const AccessEntrySchema = z
  .object({
    access_mask: z.string().exactOptional(),
    agent_range: z.string().exactOptional(),
    user: z.string().exactOptional(),
  })
  .meta({ ref: 'AccessEntry' })

export type AccessEntry = z.infer<typeof AccessEntrySchema>

export const AgentStateSchema = z
  .object({ agentNum: z.int32().exactOptional(), state: z.int32().exactOptional() })
  .meta({ ref: 'AgentState' })

export type AgentState = z.infer<typeof AgentStateSchema>

export const ConfigCOAPSchema = z
  .object({
    keystore: z.string().exactOptional(),
    primary_port: z.int32().exactOptional(),
    rule: z.string().exactOptional(),
    secure_port: z.int32().exactOptional(),
  })
  .meta({ ref: 'ConfigCOAP' })

export type ConfigCOAP = z.infer<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = z
  .object({
    add_options: z.string().exactOptional(),
    classid: z.string().exactOptional(),
    hwaddr: z.string().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigDHCP' })

export type ConfigDHCP = z.infer<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = z
  .object({
    primary_port: z.int32().exactOptional(),
    secure_port: z.int32().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigIPMI' })

export type ConfigIPMI = z.infer<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = z
  .object({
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
  .meta({ ref: 'ConfigMQTT' })

export type ConfigMQTT = z.infer<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = z
  .object({
    bundleflowsets: z.int32().exactOptional(),
    collector: z.string().exactOptional(),
    collectorport: z.int32().exactOptional(),
    filename: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigNETFLOW' })

export type ConfigNETFLOW = z.infer<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = z
  .object({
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
  .meta({ ref: 'ConfigPROXY' })

export type ConfigPROXY = z.infer<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = z
  .object({
    collector: z.string().exactOptional(),
    collectorport: z.int32().exactOptional(),
    encoding_type: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    flows_per_min: z.int32().exactOptional(),
    include_samples: z.string().exactOptional(),
    records_per_sample: z.string().exactOptional(),
    samples_per_datagram: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigSFLOW' })

export type ConfigSFLOW = z.infer<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = z
  .object({ connections: z.int32().exactOptional() })
  .meta({ ref: 'ConfigSNMPTCP' })

export type ConfigSNMPTCP = z.infer<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = z
  .object({
    context_engine_id: z.string().exactOptional(),
    engine_id: z.string().exactOptional(),
    usm_db: z.string().exactOptional(),
    vacm_db: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigSNMPv3' })

export type ConfigSNMPv3 = z.infer<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = z
  .object({ port: z.int32().exactOptional(), version: z.string().exactOptional() })
  .meta({ ref: 'ConfigSSH' })

export type ConfigSSH = z.infer<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = z
  .object({
    client: z.string().exactOptional(),
    hostname: z.string().exactOptional(),
    localport: z.int32().exactOptional(),
    separator: z.string().exactOptional(),
    sequence: z.int32().exactOptional(),
    server: z.string().exactOptional(),
    serverport: z.int32().exactOptional(),
    timestamp: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigSYSLOG' })

export type ConfigSYSLOG = z.infer<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = z
  .object({
    keymap: z.string().exactOptional(),
    paging_prompt: z.string().exactOptional(),
    port: z.int32().exactOptional(),
    prompt: z.string().exactOptional(),
    rule: z.string().exactOptional(),
    userdb: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigTELNET' })

export type ConfigTELNET = z.infer<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = z
  .object({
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
  .meta({ ref: 'ConfigTFTP' })

export type ConfigTFTP = z.infer<typeof ConfigTFTPSchema>

export const ConfigTODSchema = z
  .object({
    port: z.int32().exactOptional(),
    retries: z.int32().exactOptional(),
    script: z.string().exactOptional(),
    server: z.string().exactOptional(),
    timeout: z.int32().exactOptional(),
  })
  .meta({ ref: 'ConfigTOD' })

export type ConfigTOD = z.infer<typeof ConfigTODSchema>

export const ConfigWEBSchema = z
  .object({
    is_persistent_connections: z.int32().exactOptional(),
    password: z.string().exactOptional(),
    port: z.int32().exactOptional(),
    rule: z.string().exactOptional(),
    username: z.string().exactOptional(),
    wsdl: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigWEB' })

export type ConfigWEB = z.infer<typeof ConfigWEBSchema>

export const IPAliasSchema = z
  .object({
    IP: z.string().exactOptional(),
    interface: z.string().exactOptional(),
    mask: z.string().exactOptional(),
    port: z.int32().exactOptional(),
  })
  .meta({ ref: 'IPAlias' })

export type IPAlias = z.infer<typeof IPAliasSchema>

export const IPSourceSchema = z
  .object({ IP: z.string().exactOptional(), port: z.int32().exactOptional() })
  .meta({ ref: 'IPSource' })

export type IPSource = z.infer<typeof IPSourceSchema>

export const SyslogMsgSchema = z
  .object({
    hostname: z.string().exactOptional(),
    message: z.string().exactOptional(),
    separator: z.string().exactOptional(),
    sequence: z.string().exactOptional(),
    timestamp: z.string().exactOptional(),
  })
  .meta({ ref: 'SyslogMsg' })

export type SyslogMsg = z.infer<typeof SyslogMsgSchema>

export const TelnetUserSchema = z
  .object({
    groups: z.array(z.string()).exactOptional(),
    hasPassword: z.int32().exactOptional(),
    password: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ ref: 'TelnetUser' })

export type TelnetUser = z.infer<typeof TelnetUserSchema>

export const TimerScriptSchema = z
  .object({
    arg: z.string().exactOptional(),
    interval: z.int32().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'TimerScript' })

export type TimerScript = z.infer<typeof TimerScriptSchema>

export const TrapDestSchema = z
  .object({ IP: z.string().exactOptional(), port: z.int32().exactOptional() })
  .meta({ ref: 'TrapDest' })

export type TrapDest = z.infer<typeof TrapDestSchema>

export const TripletSchema = z
  .object({
    device: z.string().exactOptional(),
    mib: z.string().exactOptional(),
    scenario: z.int32().exactOptional(),
  })
  .meta({ ref: 'Triplet' })

export type Triplet = z.infer<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
