import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessEntrySchema = type({
  'access_mask?': 'string',
  'agent_range?': 'string',
  'user?': 'string',
})

export type AccessEntry = typeof AccessEntrySchema.infer

export const AgentStateSchema = type({
  'agentNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'state?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AgentState = typeof AgentStateSchema.infer

export const ConfigCOAPSchema = type({
  'keystore?': 'string',
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigCOAP = typeof ConfigCOAPSchema.infer

export const ConfigDHCPSchema = type({
  'add_options?': 'string',
  'classid?': 'string',
  'hwaddr?': 'string',
  'script?': 'string',
})

export type ConfigDHCP = typeof ConfigDHCPSchema.infer

export const ConfigIPMISchema = type({
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
})

export type ConfigIPMI = typeof ConfigIPMISchema.infer

export const ConfigMQTTSchema = type({
  'broker?': 'string',
  'clientid?': 'string',
  'filename?': 'string',
  'is_tls?': 'string',
  'password?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tls_conf_filename?': 'string',
  'username?': 'string',
  'version?': 'string',
})

export type ConfigMQTT = typeof ConfigMQTTSchema.infer

export const ConfigNETFLOWSchema = type({
  'bundleflowsets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collector?': 'string',
  'collectorport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
})

export type ConfigNETFLOW = typeof ConfigNETFLOWSchema.infer

export const ConfigPROXYSchema = type({
  'TCP_NODELAY?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'client_to_server?': 'string',
  'disconnect_delay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'max_connects?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'portno?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pre_connect?': 'string',
  'server_to_client?': 'string',
  'target?': 'string',
  'transport?': 'string',
})

export type ConfigPROXY = typeof ConfigPROXYSchema.infer

export const ConfigSFLOWSchema = type({
  'collector?': 'string',
  'collectorport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'encoding_type?': 'string',
  'filename?': 'string',
  'flows_per_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'include_samples?': 'string',
  'records_per_sample?': 'string',
  'samples_per_datagram?': 'string',
})

export type ConfigSFLOW = typeof ConfigSFLOWSchema.infer

export const ConfigSNMPTCPSchema = type({
  'connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigSNMPTCP = typeof ConfigSNMPTCPSchema.infer

export const ConfigSNMPv3Schema = type({
  'context_engine_id?': 'string',
  'engine_id?': 'string',
  'usm_db?': 'string',
  'vacm_db?': 'string',
})

export type ConfigSNMPv3 = typeof ConfigSNMPv3Schema.infer

export const ConfigSSHSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
})

export type ConfigSSH = typeof ConfigSSHSchema.infer

export const ConfigSYSLOGSchema = type({
  'client?': 'string',
  'hostname?': 'string',
  'localport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'separator?': 'string',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'server?': 'string',
  'serverport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timestamp?': 'string',
})

export type ConfigSYSLOG = typeof ConfigSYSLOGSchema.infer

export const ConfigTELNETSchema = type({
  'keymap?': 'string',
  'paging_prompt?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'prompt?': 'string',
  'rule?': 'string',
  'userdb?': 'string',
})

export type ConfigTELNET = typeof ConfigTELNETSchema.infer

export const ConfigTFTPSchema = type({
  'cache?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'client?': 'string',
  'dstfile?': 'string',
  'mode?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
  'server?': 'string',
  'srcfile?': 'string',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trace?': 'string',
})

export type ConfigTFTP = typeof ConfigTFTPSchema.infer

export const ConfigTODSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
  'server?': 'string',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigTOD = typeof ConfigTODSchema.infer

export const ConfigWEBSchema = type({
  'is_persistent_connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'username?': 'string',
  'wsdl?': 'string',
})

export type ConfigWEB = typeof ConfigWEBSchema.infer

export const IPAliasSchema = type({
  'IP?': 'string',
  'interface?': 'string',
  'mask?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type IPAlias = typeof IPAliasSchema.infer

export const IPSourceSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type IPSource = typeof IPSourceSchema.infer

export const SyslogMsgSchema = type({
  'hostname?': 'string',
  'message?': 'string',
  'separator?': 'string',
  'sequence?': 'string',
  'timestamp?': 'string',
})

export type SyslogMsg = typeof SyslogMsgSchema.infer

export const TelnetUserSchema = type({
  'groups?': 'string[]',
  'hasPassword?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'username?': 'string',
})

export type TelnetUser = typeof TelnetUserSchema.infer

export const TimerScriptSchema = type({
  'arg?': 'string',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
})

export type TimerScript = typeof TimerScriptSchema.infer

export const TrapDestSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TrapDest = typeof TrapDestSchema.infer

export const TripletSchema = type({
  'device?': 'string',
  'mib?': 'string',
  'scenario?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Triplet = typeof TripletSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postMimicAccessAddUserAgentsMaskHandler = defineHandler({
  param: { '~standard': type({ user: 'string', agents: 'string', mask: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAccessDelUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAccessGetAcldbHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAccessGetAdmindirHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAccessGetAdminuserHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAccessGetEnabledHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAccessListHandler = defineHandler({
  response: { '~standard': type(AccessEntrySchema).array()['~standard'] },
})

export const putMimicAccessLoadFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAccessSaveFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAccessSetAcldbDatabaseNameHandler = defineHandler({
  param: { '~standard': type({ databaseName: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAccessSetEnabledEnabledOrNotHandler = defineHandler({
  param: { '~standard': type({ enabledOrNot: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumAddIPHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
    })['~standard'],
  },
  json: { '~standard': type(TripletSchema).array().describe('Triplet array')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumFromAddIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumFromDeleteIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumFromListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IPSourceSchema).array()['~standard'] },
})

export const getMimicAgentAgentNumGetChangedHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetConfigChangedHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetDelayHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetDropsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetHostHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetInformTimeoutHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetInterfaceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetMaskHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetMibsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TripletSchema).array()['~standard'] },
})

export const getMimicAgentAgentNumGetNumStartsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetOiddirHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetOwnerHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetPdusizeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetPrivdirHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetProtocolHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumGetReadHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetScenHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetSimHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetStartHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumGetStateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetStateChangedHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetValidateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumGetWriteHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumHaltHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumIpaliasAddIPPortMaskInterfaceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      mask: 'string',
      interface: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumIpaliasDeleteIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumIpaliasListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IPAliasSchema).array()['~standard'] },
})

export const putMimicAgentAgentNumIpaliasStartIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumIpaliasStatusIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumIpaliasStopIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumPauseHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgCoapGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgCoapGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigCOAPSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgCoapGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgCoapGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigCOAPSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigDHCPSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgDhcpGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigDHCPSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgDhcpParamsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigIPMISchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigIPMISchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgIpmiGetAttrHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      attr: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgIpmiSetAttrValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      attr: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetProtstateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientGetStateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageCardHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttrHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      msgNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      attr: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValueHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        msgNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        attr: 'string',
        value: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNumHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddrHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      brokerAddr: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNotHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        cleanOrNot: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: {
      '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
        '~standard'
      ],
    },
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      clientID: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTimeHandler = defineHandler(
  {
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        aliveTime: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: {
      '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
        '~standard'
      ],
    },
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectActionHandler = defineHandler(
  {
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        action: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
        '~standard'
      ],
    },
  },
)

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPasswordHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      password: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPortPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsernameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      username: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsgHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      msg: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQosHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      qos: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetainHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      retain: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopicHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      topic: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCardHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttrHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        subNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        attr: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValueHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        subNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        attr: 'string',
        value: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNumHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgMqttGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgMqttGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigMQTTSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgMqttGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgMqttGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigMQTTSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalIntervalHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        interval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalIntervalHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        interval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValueHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'flowset-uid': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'field-num': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        attr: 'string',
        value: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgNetflowFlowListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigNETFLOWSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgNetflowGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigNETFLOWSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowHaltHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowReloadHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowResumeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIPHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      collectorIP: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileNameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      fileName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgProxyGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgProxyGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigPROXYSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgProxyGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgProxyGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigPROXYSchema['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        target: 'string',
        targetPort: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgProxyPortListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStartPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgProxyPortStopPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSflowGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSflowGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSFLOWSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSflowGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgSflowGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSFLOWSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSflowHaltHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSflowReloadHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSflowResumeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSNMPTCPSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSNMPTCPSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IPAliasSchema).array()['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyViewHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupName: 'string',
        prefix: 'string',
        securityModel: 'string',
        securityLevel: 'string',
        contextMatch: 'string',
        readView: 'string',
        writeView: 'string',
        notifyView: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClearHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessNameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      accessName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3AccessListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSNMPv3Schema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineidHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginebootsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineidHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetimeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        groupName: 'string',
        securityModel: 'string',
        securityName: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClearHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      groupName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3GroupListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      parameter: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKeyHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        userName: 'string',
        securityName: 'string',
        authProtocol: 'string',
        authKey: 'string',
        privProtocol: 'string',
        privKey: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClearHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserNameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      userName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3UserListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMaskHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        viewName: 'string',
        viewType: 'string',
        subtree: 'string',
        mask: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClearHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewNameHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      viewName: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSnmpv3ViewListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSshGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSshGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSSHSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSshGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgSshGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSSHSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ipaddress: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ipaddress: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgSshIpaliasListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IPAliasSchema).array()['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSYSLOGSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigSYSLOGSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgSyslogGetAttrHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      attr: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgSyslogSendPriHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      pri: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': SyslogMsgSchema['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgSyslogSetAttrValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      attr: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPasswordHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        connectionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        user: 'string',
        password: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommandHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        connectionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        command: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        connectionID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        signalName: 'string',
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgTelnetGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTELNETSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgTelnetGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTELNETSchema['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPortHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ipaddress: 'string',
        port: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string')['~standard'] },
  })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IPAliasSchema).array()['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetConnectionsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymapHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdbHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetStateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdbHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUsersHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TelnetUserSchema).array()['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTftpGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTftpGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTFTPSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTftpGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgTftpGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTFTPSchema['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfileHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      srcfile: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfileHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      srcfile: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameterHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sessionID: 'string',
      parameter: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sessionID: 'string',
      parameter: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStartHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sessionID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDStatusHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sessionID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStopHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      sessionID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTodGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTodGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTODSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTodGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgTodGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigTODSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetriesHandler =
  defineHandler({
    param: {
      '~standard': type({
        agentNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        serverAddr: 'string',
        portNum: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        scriptName: 'string',
        timeSec: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        numRetries: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: { '~standard': type('string[]')['~standard'] },
  })

export const putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgWebGetArgsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgWebGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigWEBSchema['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgWebGetStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicAgentAgentNumProtocolMsgWebGetTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ConfigWEBSchema['~standard'] },
})

export const postMimicAgentAgentNumProtocolMsgWebPortAddPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolMsgWebPortExistsPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const deleteMimicAgentAgentNumProtocolMsgWebPortRemovePortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersionHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      protocol: 'string',
      version: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgWebPortStartPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgWebPortStopPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValueHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      argument: 'string',
      value: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNotHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      enableOrNot: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumProtocolProtGetConfigHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      prot: 'string',
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const putMimicAgentAgentNumReloadHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumRemoveHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumResumeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSaveHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      delay: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetDropsDropsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      drops: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetHostHostHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      host: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetInformTimeoutInformTimeoutHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      inform_timeout: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetInterfaceInterfaceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      interface: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetMaskMaskHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      mask: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetMibsHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type(TripletSchema).array().describe('Triplet array')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetOiddirOiddirHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      oiddir: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetOwnerOwnerHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      owner: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetPdusizePdusizeHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      pdusize: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetPortPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetPrivdirPrivdirHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      privdir: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetProtocolHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type(type('string').describe('Protocol string')).array()['~standard'] },
  response: { '~standard': type('number.integer[]')['~standard'] },
})

export const putMimicAgentAgentNumSetReadReadHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      read: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetStartStartHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      start: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumSetTraceTraceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      trace: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetValidateValidateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      validate: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const putMimicAgentAgentNumSetWriteWriteHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      write: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumStartHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumStopHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumStoreCopyOtherAgentHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      otherAgent: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumStoreExistsVarHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumStoreGetVarHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumStoreListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicAgentAgentNumStoreLreplaceVarIndexHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
      index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumStorePersistsVarHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumStoreSetVarPersistHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
      persist: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumStoreUnsetVarHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      var: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const postMimicAgentAgentNumTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      script: 'string',
      interval: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      arg: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      script: 'string',
      interval: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      arg: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumTimerScriptListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TimerScriptSchema).array()['~standard'] },
})

export const postMimicAgentAgentNumTrapConfigAddIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumTrapConfigDeleteIPPortHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      IP: 'string',
      port: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumTrapConfigListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TrapDestSchema).array()['~standard'] },
})

export const getMimicAgentAgentNumTrapListHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type('string[]').describe('array of OID or Object strings')['~standard'],
  },
})

export const postMimicAgentAgentNumValueAddObjectInstanceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueEvalObjectInstanceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueGetObjectInstanceVariableHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
      variable: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueInfoObjectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueInstancesObjectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumValueListOIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      OID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumValueMevalObjInsArrayHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objInsArray: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumValueMgetObjInsVarArrayHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      objInsVarArray: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumValueMibObjectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumValueMsetHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string[][]')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumValueMunsetHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string[][]')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueNameOIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      OID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueOidObjectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicAgentAgentNumValueRemoveObjectInstanceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumValueSetObjectInstanceVariableHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
      variable: 'string',
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueSplitOIDHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      OID: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicAgentAgentNumValueStateGetObjectHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumValueStateSetObjectStateHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      state: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicAgentAgentNumValueUnsetObjectInstanceVariableHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
      variable: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicAgentAgentNumValueVariablesObjectInstanceHandler = defineHandler({
  param: {
    '~standard': type({
      agentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      object: 'string',
      instance: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicClearFirstAgentNumLastAgentNumHandler = defineHandler({
  param: {
    '~standard': type({
      firstAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      lastAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetActiveDataListHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicGetActiveListHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicGetCfgfileHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetCfgfileChangedHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetChangedConfigListHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicGetChangedStateListHandler = defineHandler({
  response: { '~standard': type(AgentStateSchema).array()['~standard'] },
})

export const getMimicGetClientsHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetConfiguredListHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647').array()[
      '~standard'
    ],
  },
})

export const getMimicGetInterfacesHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetLastHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicGetLogHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetMaxHandler = defineHandler({
  response: {
    '~standard': type('number.integer >= -2147483648 & number.integer <= 2147483647')['~standard'],
  },
})

export const getMimicGetNetaddrHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetNetdevHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetProductHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetProtocolsHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetReturnHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicGetVersionHandler = defineHandler({
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNumHandler = defineHandler({
  param: {
    '~standard': type({
      cfgFile: 'string',
      firstAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      lastAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      startAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicMgetInfoArrayHandler = defineHandler({
  param: {
    '~standard': type({
      infoArray: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getMimicProtocolMsgCoapGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgDhcpGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgIpmiGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgMqttGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgNetflowGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgProxyGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgSflowGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgSnmptcpGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgSshGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgSyslogGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgTelnetGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgTftpGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgTodGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getMimicProtocolMsgWebGetStatsHdrHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicSaveHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const putMimicSaveasCfgFileFirstAgentNumLastAgentNumHandler = defineHandler({
  param: {
    '~standard': type({
      cfgFile: 'string',
      firstAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      lastAgentNum: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const putMimicSetLogHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicSetNetdevHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const putMimicSetPersistentHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const putMimicStartHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const putMimicStopHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getMimicStoreExistsVarHandler = defineHandler({
  param: { '~standard': type({ var: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicStoreGetVarHandler = defineHandler({
  param: { '~standard': type({ var: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicStoreListHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const putMimicStoreLreplaceVarIndexHandler = defineHandler({
  param: {
    '~standard': type({
      var: 'string',
      index: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicStorePersistsVarHandler = defineHandler({
  param: { '~standard': type({ var: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicStoreSetVarPersistHandler = defineHandler({
  param: {
    '~standard': type({
      var: 'string',
      persist: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicStoreUnsetVarHandler = defineHandler({
  param: { '~standard': type({ var: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const putMimicTerminateHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const postMimicTimerScriptAddScriptIntervalArgHandler = defineHandler({
  param: {
    '~standard': type({
      script: 'string',
      interval: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      arg: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteMimicTimerScriptDeleteScriptIntervalArgHandler = defineHandler({
  param: {
    '~standard': type({
      script: 'string',
      interval: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      arg: 'string',
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getMimicTimerScriptListHandler = defineHandler({
  response: { '~standard': type(TimerScriptSchema).array()['~standard'] },
})
