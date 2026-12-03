import * as v from 'valibot'

export const AccessEntrySchema = v.pipe(
  v.partial(v.object({ access_mask: v.string(), agent_range: v.string(), user: v.string() })),
  v.metadata({ ref: 'AccessEntry' }),
)

export type AccessEntry = v.InferOutput<typeof AccessEntrySchema>

export const AgentStateSchema = v.pipe(
  v.partial(
    v.object({
      agentNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      state: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AgentState' }),
)

export type AgentState = v.InferOutput<typeof AgentStateSchema>

export const ConfigCOAPSchema = v.pipe(
  v.partial(
    v.object({
      keystore: v.string(),
      primary_port: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rule: v.string(),
      secure_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ConfigCOAP' }),
)

export type ConfigCOAP = v.InferOutput<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = v.pipe(
  v.partial(
    v.object({
      add_options: v.string(),
      classid: v.string(),
      hwaddr: v.string(),
      script: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigDHCP' }),
)

export type ConfigDHCP = v.InferOutput<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = v.pipe(
  v.partial(
    v.object({
      primary_port: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      secure_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigIPMI' }),
)

export type ConfigIPMI = v.InferOutput<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = v.pipe(
  v.partial(
    v.object({
      broker: v.string(),
      clientid: v.string(),
      filename: v.string(),
      is_tls: v.string(),
      password: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      tls_conf_filename: v.string(),
      username: v.string(),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigMQTT' }),
)

export type ConfigMQTT = v.InferOutput<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = v.pipe(
  v.partial(
    v.object({
      bundleflowsets: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      collector: v.string(),
      collectorport: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigNETFLOW' }),
)

export type ConfigNETFLOW = v.InferOutput<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = v.pipe(
  v.partial(
    v.object({
      TCP_NODELAY: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      client_to_server: v.string(),
      disconnect_delay: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      max_connects: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      portno: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      pre_connect: v.string(),
      server_to_client: v.string(),
      target: v.string(),
      transport: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigPROXY' }),
)

export type ConfigPROXY = v.InferOutput<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = v.pipe(
  v.partial(
    v.object({
      collector: v.string(),
      collectorport: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      encoding_type: v.string(),
      filename: v.string(),
      flows_per_min: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      include_samples: v.string(),
      records_per_sample: v.string(),
      samples_per_datagram: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigSFLOW' }),
)

export type ConfigSFLOW = v.InferOutput<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = v.pipe(
  v.partial(
    v.object({
      connections: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ConfigSNMPTCP' }),
)

export type ConfigSNMPTCP = v.InferOutput<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = v.pipe(
  v.partial(
    v.object({
      context_engine_id: v.string(),
      engine_id: v.string(),
      usm_db: v.string(),
      vacm_db: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigSNMPv3' }),
)

export type ConfigSNMPv3 = v.InferOutput<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = v.pipe(
  v.partial(
    v.object({
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigSSH' }),
)

export type ConfigSSH = v.InferOutput<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = v.pipe(
  v.partial(
    v.object({
      client: v.string(),
      hostname: v.string(),
      localport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      separator: v.string(),
      sequence: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      server: v.string(),
      serverport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timestamp: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigSYSLOG' }),
)

export type ConfigSYSLOG = v.InferOutput<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = v.pipe(
  v.partial(
    v.object({
      keymap: v.string(),
      paging_prompt: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      prompt: v.string(),
      rule: v.string(),
      userdb: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigTELNET' }),
)

export type ConfigTELNET = v.InferOutput<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = v.pipe(
  v.partial(
    v.object({
      cache: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      client: v.string(),
      dstfile: v.string(),
      mode: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      retries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      script: v.string(),
      server: v.string(),
      srcfile: v.string(),
      timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      trace: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigTFTP' }),
)

export type ConfigTFTP = v.InferOutput<typeof ConfigTFTPSchema>

export const ConfigTODSchema = v.pipe(
  v.partial(
    v.object({
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      retries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      script: v.string(),
      server: v.string(),
      timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'ConfigTOD' }),
)

export type ConfigTOD = v.InferOutput<typeof ConfigTODSchema>

export const ConfigWEBSchema = v.pipe(
  v.partial(
    v.object({
      is_persistent_connections: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      password: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      rule: v.string(),
      username: v.string(),
      wsdl: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConfigWEB' }),
)

export type ConfigWEB = v.InferOutput<typeof ConfigWEBSchema>

export const IPAliasSchema = v.pipe(
  v.partial(
    v.object({
      IP: v.string(),
      interface: v.string(),
      mask: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'IPAlias' }),
)

export type IPAlias = v.InferOutput<typeof IPAliasSchema>

export const IPSourceSchema = v.pipe(
  v.partial(
    v.object({
      IP: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'IPSource' }),
)

export type IPSource = v.InferOutput<typeof IPSourceSchema>

export const SyslogMsgSchema = v.pipe(
  v.partial(
    v.object({
      hostname: v.string(),
      message: v.string(),
      separator: v.string(),
      sequence: v.string(),
      timestamp: v.string(),
    }),
  ),
  v.metadata({ ref: 'SyslogMsg' }),
)

export type SyslogMsg = v.InferOutput<typeof SyslogMsgSchema>

export const TelnetUserSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.array(v.string()),
      hasPassword: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      password: v.string(),
      username: v.string(),
    }),
  ),
  v.metadata({ ref: 'TelnetUser' }),
)

export type TelnetUser = v.InferOutput<typeof TelnetUserSchema>

export const TimerScriptSchema = v.pipe(
  v.partial(
    v.object({
      arg: v.string(),
      interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      script: v.string(),
    }),
  ),
  v.metadata({ ref: 'TimerScript' }),
)

export type TimerScript = v.InferOutput<typeof TimerScriptSchema>

export const TrapDestSchema = v.pipe(
  v.partial(
    v.object({
      IP: v.string(),
      port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'TrapDest' }),
)

export type TrapDest = v.InferOutput<typeof TrapDestSchema>

export const TripletSchema = v.pipe(
  v.partial(
    v.object({
      device: v.string(),
      mib: v.string(),
      scenario: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'Triplet' }),
)

export type Triplet = v.InferOutput<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
