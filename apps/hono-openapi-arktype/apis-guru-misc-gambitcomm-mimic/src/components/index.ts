import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessEntrySchema = type({
  'access_mask?': 'string',
  'agent_range?': 'string',
  'user?': 'string',
}).configure({ ref: 'AccessEntry' })

export type AccessEntry = typeof AccessEntrySchema.infer

export const AgentStateSchema = type({
  'agentNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'state?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AgentState' })

export type AgentState = typeof AgentStateSchema.infer

export const ConfigCOAPSchema = type({
  'keystore?': 'string',
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ConfigCOAP' })

export type ConfigCOAP = typeof ConfigCOAPSchema.infer

export const ConfigDHCPSchema = type({
  'add_options?': 'string',
  'classid?': 'string',
  'hwaddr?': 'string',
  'script?': 'string',
}).configure({ ref: 'ConfigDHCP' })

export type ConfigDHCP = typeof ConfigDHCPSchema.infer

export const ConfigIPMISchema = type({
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
}).configure({ ref: 'ConfigIPMI' })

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
}).configure({ ref: 'ConfigMQTT' })

export type ConfigMQTT = typeof ConfigMQTTSchema.infer

export const ConfigNETFLOWSchema = type({
  'bundleflowsets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collector?': 'string',
  'collectorport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
}).configure({ ref: 'ConfigNETFLOW' })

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
}).configure({ ref: 'ConfigPROXY' })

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
}).configure({ ref: 'ConfigSFLOW' })

export type ConfigSFLOW = typeof ConfigSFLOWSchema.infer

export const ConfigSNMPTCPSchema = type({
  'connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ConfigSNMPTCP' })

export type ConfigSNMPTCP = typeof ConfigSNMPTCPSchema.infer

export const ConfigSNMPv3Schema = type({
  'context_engine_id?': 'string',
  'engine_id?': 'string',
  'usm_db?': 'string',
  'vacm_db?': 'string',
}).configure({ ref: 'ConfigSNMPv3' })

export type ConfigSNMPv3 = typeof ConfigSNMPv3Schema.infer

export const ConfigSSHSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
}).configure({ ref: 'ConfigSSH' })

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
}).configure({ ref: 'ConfigSYSLOG' })

export type ConfigSYSLOG = typeof ConfigSYSLOGSchema.infer

export const ConfigTELNETSchema = type({
  'keymap?': 'string',
  'paging_prompt?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'prompt?': 'string',
  'rule?': 'string',
  'userdb?': 'string',
}).configure({ ref: 'ConfigTELNET' })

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
}).configure({ ref: 'ConfigTFTP' })

export type ConfigTFTP = typeof ConfigTFTPSchema.infer

export const ConfigTODSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
  'server?': 'string',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ConfigTOD' })

export type ConfigTOD = typeof ConfigTODSchema.infer

export const ConfigWEBSchema = type({
  'is_persistent_connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'username?': 'string',
  'wsdl?': 'string',
}).configure({ ref: 'ConfigWEB' })

export type ConfigWEB = typeof ConfigWEBSchema.infer

export const IPAliasSchema = type({
  'IP?': 'string',
  'interface?': 'string',
  'mask?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'IPAlias' })

export type IPAlias = typeof IPAliasSchema.infer

export const IPSourceSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'IPSource' })

export type IPSource = typeof IPSourceSchema.infer

export const SyslogMsgSchema = type({
  'hostname?': 'string',
  'message?': 'string',
  'separator?': 'string',
  'sequence?': 'string',
  'timestamp?': 'string',
}).configure({ ref: 'SyslogMsg' })

export type SyslogMsg = typeof SyslogMsgSchema.infer

export const TelnetUserSchema = type({
  'groups?': 'string[]',
  'hasPassword?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'username?': 'string',
}).configure({ ref: 'TelnetUser' })

export type TelnetUser = typeof TelnetUserSchema.infer

export const TimerScriptSchema = type({
  'arg?': 'string',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
}).configure({ ref: 'TimerScript' })

export type TimerScript = typeof TimerScriptSchema.infer

export const TrapDestSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'TrapDest' })

export type TrapDest = typeof TrapDestSchema.infer

export const TripletSchema = type({
  'device?': 'string',
  'mib?': 'string',
  'scenario?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Triplet' })

export type Triplet = typeof TripletSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
