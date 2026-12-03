import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AccessEntrySchema = Schema.Struct({
  access_mask: Schema.optionalKey(Schema.String),
  agent_range: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
})

export type AccessEntry = Schema.Schema.Type<typeof AccessEntrySchema>

export const AgentStateSchema = Schema.Struct({
  agentNum: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  state: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type AgentState = Schema.Schema.Type<typeof AgentStateSchema>

export const ConfigCOAPSchema = Schema.Struct({
  keystore: Schema.optionalKey(Schema.String),
  primary_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rule: Schema.optionalKey(Schema.String),
  secure_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ConfigCOAP = Schema.Schema.Type<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = Schema.Struct({
  add_options: Schema.optionalKey(Schema.String),
  classid: Schema.optionalKey(Schema.String),
  hwaddr: Schema.optionalKey(Schema.String),
  script: Schema.optionalKey(Schema.String),
})

export type ConfigDHCP = Schema.Schema.Type<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = Schema.Struct({
  primary_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  secure_port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  version: Schema.optionalKey(Schema.String),
})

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
})

export type ConfigMQTT = Schema.Schema.Type<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = Schema.Struct({
  bundleflowsets: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  collector: Schema.optionalKey(Schema.String),
  collectorport: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  filename: Schema.optionalKey(Schema.String),
})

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
})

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
})

export type ConfigSFLOW = Schema.Schema.Type<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = Schema.Struct({
  connections: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ConfigSNMPTCP = Schema.Schema.Type<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = Schema.Struct({
  context_engine_id: Schema.optionalKey(Schema.String),
  engine_id: Schema.optionalKey(Schema.String),
  usm_db: Schema.optionalKey(Schema.String),
  vacm_db: Schema.optionalKey(Schema.String),
})

export type ConfigSNMPv3 = Schema.Schema.Type<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  version: Schema.optionalKey(Schema.String),
})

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
})

export type ConfigSYSLOG = Schema.Schema.Type<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = Schema.Struct({
  keymap: Schema.optionalKey(Schema.String),
  paging_prompt: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  prompt: Schema.optionalKey(Schema.String),
  rule: Schema.optionalKey(Schema.String),
  userdb: Schema.optionalKey(Schema.String),
})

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
})

export type ConfigTFTP = Schema.Schema.Type<typeof ConfigTFTPSchema>

export const ConfigTODSchema = Schema.Struct({
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  script: Schema.optionalKey(Schema.String),
  server: Schema.optionalKey(Schema.String),
  timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type ConfigTOD = Schema.Schema.Type<typeof ConfigTODSchema>

export const ConfigWEBSchema = Schema.Struct({
  is_persistent_connections: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  password: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  rule: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  wsdl: Schema.optionalKey(Schema.String),
})

export type ConfigWEB = Schema.Schema.Type<typeof ConfigWEBSchema>

export const IPAliasSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  interface: Schema.optionalKey(Schema.String),
  mask: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type IPAlias = Schema.Schema.Type<typeof IPAliasSchema>

export const IPSourceSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type IPSource = Schema.Schema.Type<typeof IPSourceSchema>

export const SyslogMsgSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  separator: Schema.optionalKey(Schema.String),
  sequence: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.String),
})

export type SyslogMsg = Schema.Schema.Type<typeof SyslogMsgSchema>

export const TelnetUserSchema = Schema.Struct({
  groups: Schema.optionalKey(Schema.Array(Schema.String)),
  hasPassword: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  password: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
})

export type TelnetUser = Schema.Schema.Type<typeof TelnetUserSchema>

export const TimerScriptSchema = Schema.Struct({
  arg: Schema.optionalKey(Schema.String),
  interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  script: Schema.optionalKey(Schema.String),
})

export type TimerScript = Schema.Schema.Type<typeof TimerScriptSchema>

export const TrapDestSchema = Schema.Struct({
  IP: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type TrapDest = Schema.Schema.Type<typeof TrapDestSchema>

export const TripletSchema = Schema.Struct({
  device: Schema.optionalKey(Schema.String),
  mib: Schema.optionalKey(Schema.String),
  scenario: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type Triplet = Schema.Schema.Type<typeof TripletSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postMimicAccessAddUserAgentsMaskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user: Schema.String, agents: Schema.String, mask: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAccessDelUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAccessGetAcldbHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAccessGetAdmindirHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAccessGetAdminuserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAccessGetEnabledHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAccessListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AccessEntrySchema)),
})

export const putMimicAccessLoadFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAccessSaveFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAccessSetAcldbDatabaseNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ databaseName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAccessSetEnabledEnabledOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ enabledOrNot: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumAddIPHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumFromAddIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumFromDeleteIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumFromListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPSourceSchema)),
})

export const getMimicAgentAgentNumGetChangedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetConfigChangedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetDropsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetInformTimeoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetInterfaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetMaskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetMibsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TripletSchema)),
})

export const getMimicAgentAgentNumGetNumStartsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetOiddirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetOwnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetPdusizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetPrivdirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetProtocolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumGetReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetScenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetSimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumGetStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetStateChangedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumGetWriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumHaltHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumIpaliasAddIPPortMaskInterfaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      mask: Schema.String,
      interface: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumIpaliasDeleteIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumIpaliasListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)),
})

export const putMimicAgentAgentNumIpaliasStartIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumIpaliasStatusIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumIpaliasStopIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigCOAPSchema),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgCoapGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigCOAPSchema),
})

export const putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigDHCPSchema),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigDHCPSchema),
})

export const getMimicAgentAgentNumProtocolMsgDhcpParamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigIPMISchema),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigIPMISchema),
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetAttrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      attr: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetAttrValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      attr: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetProtstateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      msgNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      attr: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        msgNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        attr: Schema.String,
        value: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      brokerAddr: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNotHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        cleanOrNot: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      clientID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTimeHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        aliveTime: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectActionHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        action: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      password: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPortPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      username: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      msg: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      qos: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      retain: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      topic: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttrHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        attr: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        attr: Schema.String,
        value: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      subNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigMQTTSchema),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgMqttGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigMQTTSchema),
})

export const putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalIntervalHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalIntervalHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        'flowset-uid': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        'field-num': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        attr: Schema.String,
        value: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgNetflowFlowListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigNETFLOWSchema),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigNETFLOWSchema),
})

export const putMimicAgentAgentNumProtocolMsgNetflowHaltHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowReloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIPHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      collectorIP: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      fileName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigPROXYSchema),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgProxyGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigPROXYSchema),
})

export const postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        target: Schema.String,
        targetPort: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgProxyPortListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStartPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStopPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSFLOWSchema),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgSflowGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSFLOWSchema),
})

export const putMimicAgentAgentNumProtocolMsgSflowHaltHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSflowReloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSflowResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSNMPTCPSchema),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSNMPTCPSchema),
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)),
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyViewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        groupName: Schema.String,
        prefix: Schema.String,
        securityModel: Schema.String,
        securityLevel: Schema.String,
        contextMatch: Schema.String,
        readView: Schema.String,
        writeView: Schema.String,
        notifyView: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      accessName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3AccessListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSNMPv3Schema),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginebootsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        groupName: Schema.String,
        securityModel: Schema.String,
        securityName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      groupName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GroupListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      parameter: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKeyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        userName: Schema.String,
        securityName: Schema.String,
        authProtocol: Schema.String,
        authKey: Schema.String,
        privProtocol: Schema.String,
        privKey: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      userName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3UserListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      filename: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      filename: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMaskHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        viewName: Schema.String,
        viewType: Schema.String,
        subtree: Schema.String,
        mask: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      viewName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3ViewListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumProtocolMsgSshGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgSshGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSSHSchema),
})

export const getMimicAgentAgentNumProtocolMsgSshGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgSshGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSSHSchema),
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      ipaddress: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      ipaddress: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgSshIpaliasListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)),
})

export const putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSYSLOGSchema),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigSYSLOGSchema),
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetAttrHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      attr: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumProtocolMsgSyslogSendPriHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      pri: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(SyslogMsgSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetAttrValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      attr: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPasswordHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        user: Schema.String,
        password: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommandHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        command: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        connectionID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        signalName: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTELNETSchema),
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTELNETSchema),
})

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        ipaddress: Schema.String,
        port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.String),
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPAliasSchema)),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdbHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdbHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TelnetUserSchema)),
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTFTPSchema),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgTftpGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTFTPSchema),
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      srcfile: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      srcfile: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      sessionID: Schema.String,
      parameter: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      sessionID: Schema.String,
      parameter: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      sessionID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      sessionID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      sessionID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgTodGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgTodGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTODSchema),
})

export const getMimicAgentAgentNumProtocolMsgTodGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgTodGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigTODSchema),
})

export const getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetriesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        serverAddr: Schema.String,
        portNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        scriptName: Schema.String,
        timeSec: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
        numRetries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  })

export const putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgWebGetArgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getMimicAgentAgentNumProtocolMsgWebGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigWEBSchema),
})

export const getMimicAgentAgentNumProtocolMsgWebGetStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicAgentAgentNumProtocolMsgWebGetTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigWEBSchema),
})

export const postMimicAgentAgentNumProtocolMsgWebPortAddPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolMsgWebPortExistsPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const deleteMimicAgentAgentNumProtocolMsgWebPortRemovePortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      protocol: Schema.String,
      version: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgWebPortStartPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgWebPortStopPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      argument: Schema.String,
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      enableOrNot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumProtocolProtGetConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      prot: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putMimicAgentAgentNumReloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetDropsDropsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      drops: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetHostHostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      host: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetInformTimeoutInformTimeoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      inform_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetInterfaceInterfaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      interface: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetMaskMaskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      mask: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetMibsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(TripletSchema).annotate({ description: 'Triplet array' }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetOiddirOiddirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      oiddir: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetOwnerOwnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      owner: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetPdusizePdusizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      pdusize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetPortPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetPrivdirPrivdirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      privdir: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetProtocolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Protocol string' })),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export const putMimicAgentAgentNumSetReadReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      read: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetStartStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumSetTraceTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      trace: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetValidateValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      validate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const putMimicAgentAgentNumSetWriteWriteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      write: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumStoreCopyOtherAgentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      otherAgent: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumStoreExistsVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumStoreGetVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumStoreListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicAgentAgentNumStoreLreplaceVarIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
      index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumStorePersistsVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumStoreSetVarPersistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
      persist: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumStoreUnsetVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      var: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMimicAgentAgentNumTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      script: Schema.String,
      interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      arg: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      script: Schema.String,
      interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      arg: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumTimerScriptListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema)),
})

export const postMimicAgentAgentNumTrapConfigAddIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumTrapConfigDeleteIPPortHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      IP: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumTrapConfigListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrapDestSchema)),
})

export const getMimicAgentAgentNumTrapListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'array of OID or Object strings' }),
  ),
})

export const postMimicAgentAgentNumValueAddObjectInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueEvalObjectInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueGetObjectInstanceVariableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
      variable: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueInfoObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueInstancesObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumValueListOIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      OID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumValueMevalObjInsArrayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      objInsArray: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumValueMgetObjInsVarArrayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      objInsVarArray: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumValueMibObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumValueMsetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.String))),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumValueMunsetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.String))),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueNameOIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      OID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueOidObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicAgentAgentNumValueRemoveObjectInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumValueSetObjectInstanceVariableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
      variable: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueSplitOIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      OID: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicAgentAgentNumValueStateGetObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumValueStateSetObjectStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      state: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicAgentAgentNumValueUnsetObjectInstanceVariableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
      variable: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicAgentAgentNumValueVariablesObjectInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      agentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      object: Schema.String,
      instance: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicClearFirstAgentNumLastAgentNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetActiveDataListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicGetActiveListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicGetCfgfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetCfgfileChangedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetChangedConfigListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicGetChangedStateListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AgentStateSchema)),
})

export const getMimicGetClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetConfiguredListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt32()))),
})

export const getMimicGetInterfacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetLastHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicGetLogHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetMaxHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getMimicGetNetaddrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetNetdevHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetProductHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetProtocolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetReturnHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicGetVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cfgFile: Schema.String,
      firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      startAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicMgetInfoArrayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      infoArray: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getMimicProtocolMsgCoapGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgDhcpGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgIpmiGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgMqttGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgNetflowGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgProxyGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgSflowGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgSnmptcpGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgSshGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgSyslogGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgTelnetGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgTftpGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgTodGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getMimicProtocolMsgWebGetStatsHdrHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicSaveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const putMimicSaveasCfgFileFirstAgentNumLastAgentNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cfgFile: Schema.String,
      firstAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      lastAgentNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const putMimicSetLogHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicSetNetdevHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const putMimicSetPersistentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const putMimicStartHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const putMimicStopHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getMimicStoreExistsVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicStoreGetVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicStoreListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const putMimicStoreLreplaceVarIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      var: Schema.String,
      index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicStorePersistsVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicStoreSetVarPersistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      var: Schema.String,
      persist: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicStoreUnsetVarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ var: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const putMimicTerminateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const postMimicTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      script: Schema.String,
      interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      arg: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteMimicTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      script: Schema.String,
      interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      arg: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getMimicTimerScriptListHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TimerScriptSchema)),
})
