import { t } from 'elysia'

export const AccessEntrySchema = t.Object({
  access_mask: t.Optional(t.String()),
  agent_range: t.Optional(t.String()),
  user: t.Optional(t.String()),
})

export const AgentStateSchema = t.Object({
  agentNum: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  state: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ConfigCOAPSchema = t.Object({
  keystore: t.Optional(t.String()),
  primary_port: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  rule: t.Optional(t.String()),
  secure_port: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ConfigDHCPSchema = t.Object({
  add_options: t.Optional(t.String()),
  classid: t.Optional(t.String()),
  hwaddr: t.Optional(t.String()),
  script: t.Optional(t.String()),
})

export const ConfigIPMISchema = t.Object({
  primary_port: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  secure_port: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  version: t.Optional(t.String()),
})

export const ConfigMQTTSchema = t.Object({
  broker: t.Optional(t.String()),
  clientid: t.Optional(t.String()),
  filename: t.Optional(t.String()),
  is_tls: t.Optional(t.String()),
  password: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  tls_conf_filename: t.Optional(t.String()),
  username: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const ConfigNETFLOWSchema = t.Object({
  bundleflowsets: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  collector: t.Optional(t.String()),
  collectorport: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  filename: t.Optional(t.String()),
})

export const ConfigPROXYSchema = t.Object({
  TCP_NODELAY: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  client_to_server: t.Optional(t.String()),
  disconnect_delay: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  max_connects: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  portno: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  pre_connect: t.Optional(t.String()),
  server_to_client: t.Optional(t.String()),
  target: t.Optional(t.String()),
  transport: t.Optional(t.String()),
})

export const ConfigSFLOWSchema = t.Object({
  collector: t.Optional(t.String()),
  collectorport: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  encoding_type: t.Optional(t.String()),
  filename: t.Optional(t.String()),
  flows_per_min: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  include_samples: t.Optional(t.String()),
  records_per_sample: t.Optional(t.String()),
  samples_per_datagram: t.Optional(t.String()),
})

export const ConfigSNMPTCPSchema = t.Object({
  connections: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ConfigSNMPv3Schema = t.Object({
  context_engine_id: t.Optional(t.String()),
  engine_id: t.Optional(t.String()),
  usm_db: t.Optional(t.String()),
  vacm_db: t.Optional(t.String()),
})

export const ConfigSSHSchema = t.Object({
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  version: t.Optional(t.String()),
})

export const ConfigSYSLOGSchema = t.Object({
  client: t.Optional(t.String()),
  hostname: t.Optional(t.String()),
  localport: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  separator: t.Optional(t.String()),
  sequence: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  server: t.Optional(t.String()),
  serverport: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  timestamp: t.Optional(t.String()),
})

export const ConfigTELNETSchema = t.Object({
  keymap: t.Optional(t.String()),
  paging_prompt: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  prompt: t.Optional(t.String()),
  rule: t.Optional(t.String()),
  userdb: t.Optional(t.String()),
})

export const ConfigTFTPSchema = t.Object({
  cache: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  client: t.Optional(t.String()),
  dstfile: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  retries: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  script: t.Optional(t.String()),
  server: t.Optional(t.String()),
  srcfile: t.Optional(t.String()),
  timeout: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  trace: t.Optional(t.String()),
})

export const ConfigTODSchema = t.Object({
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  retries: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  script: t.Optional(t.String()),
  server: t.Optional(t.String()),
  timeout: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ConfigWEBSchema = t.Object({
  is_persistent_connections: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  password: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  rule: t.Optional(t.String()),
  username: t.Optional(t.String()),
  wsdl: t.Optional(t.String()),
})

export const IPAliasSchema = t.Object({
  IP: t.Optional(t.String()),
  interface: t.Optional(t.String()),
  mask: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const IPSourceSchema = t.Object({
  IP: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const SyslogMsgSchema = t.Object({
  hostname: t.Optional(t.String()),
  message: t.Optional(t.String()),
  separator: t.Optional(t.String()),
  sequence: t.Optional(t.String()),
  timestamp: t.Optional(t.String()),
})

export const TelnetUserSchema = t.Object({
  groups: t.Optional(t.Array(t.String())),
  hasPassword: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  password: t.Optional(t.String()),
  username: t.Optional(t.String()),
})

export const TimerScriptSchema = t.Object({
  arg: t.Optional(t.String()),
  interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  script: t.Optional(t.String()),
})

export const TrapDestSchema = t.Object({
  IP: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TripletSchema = t.Object({
  device: t.Optional(t.String()),
  mib: t.Optional(t.String()),
  scenario: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})
