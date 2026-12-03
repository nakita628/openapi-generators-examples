import { Elysia, t } from 'elysia'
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
  SyslogMsgSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../../components/schemas'
import { MimicModel } from './model'

export const mimic = new Elysia()
  .model({
    AccessEntry: AccessEntrySchema,
    AgentState: AgentStateSchema,
    ConfigCOAP: ConfigCOAPSchema,
    ConfigDHCP: ConfigDHCPSchema,
    ConfigIPMI: ConfigIPMISchema,
    ConfigMQTT: ConfigMQTTSchema,
    ConfigNETFLOW: ConfigNETFLOWSchema,
    ConfigPROXY: ConfigPROXYSchema,
    ConfigSFLOW: ConfigSFLOWSchema,
    ConfigSNMPTCP: ConfigSNMPTCPSchema,
    ConfigSNMPv3: ConfigSNMPv3Schema,
    ConfigSSH: ConfigSSHSchema,
    ConfigSYSLOG: ConfigSYSLOGSchema,
    ConfigTELNET: ConfigTELNETSchema,
    ConfigTFTP: ConfigTFTPSchema,
    ConfigTOD: ConfigTODSchema,
    ConfigWEB: ConfigWEBSchema,
    IPAlias: IPAliasSchema,
    IPSource: IPSourceSchema,
    SyslogMsg: SyslogMsgSchema,
    TelnetUser: TelnetUserSchema,
    TimerScript: TimerScriptSchema,
    TrapDest: TrapDestSchema,
    Triplet: TripletSchema,
  })
  .post('/mimic/access/add/:user/:agents/:mask', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_addParams,
    response: { 200: MimicModel.access_addResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Adds/Overwrites the user entry in the access control database.',
      description: 'Adds/Overwrites the user entry in the access control database.',
      operationId: 'access_add',
    },
  })
  .delete('/mimic/access/del/:user', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_delParams,
    response: { 200: MimicModel.access_delResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Clears a users entry from access control database.',
      description: "Using '*' for user clears all the users.",
      operationId: 'access_del',
    },
  })
  .get('/mimic/access/get/acldb', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.access_get_acldbResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Returns the current access control database in use.',
      description: 'If nothing is specified then this returns "".',
      operationId: 'access_get_acldb',
    },
  })
  .get('/mimic/access/get/admindir', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.access_get_admindirResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Returns the current admin directory.',
      description:
        'If nothing is specified in admin/settings.cfg then returns "". If no admin directory is specified then the shared area will be used where needed (e.g. for persistent info, access control data files etc. )',
      operationId: 'access_get_admindir',
    },
  })
  .get('/mimic/access/get/adminuser', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.access_get_adminuserResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Returns the current administrator.',
      description: 'If nothing is specified in admin/settings.cfg then returns "".',
      operationId: 'access_get_adminuser',
    },
  })
  .get('/mimic/access/get/enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.access_get_enabledResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Returns the state of access control checking.',
      description: '0 indicates that it is disabled, 1 indicates it is enabled.',
      operationId: 'access_get_enabled',
    },
  })
  .get('/mimic/access/list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.access_listResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Returns an array of entries.',
      description:
        'Each entry consists of user, agents (in minimal range representation) and access mask (not used currently).',
      operationId: 'access_list',
    },
  })
  .put('/mimic/access/load/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_loadParams,
    response: { 200: MimicModel.access_loadResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Loads the specified file for access control data.',
      description: "If filename is not specified then the currently set 'acldb' parameter is used.",
      operationId: 'access_load',
    },
  })
  .put('/mimic/access/save/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_saveParams,
    response: { 200: MimicModel.access_saveResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Saves current access control data in specified file.',
      description: "If filename is not specified then the currently set 'acldb' parameter is used.",
      operationId: 'access_save',
    },
  })
  .put('/mimic/access/set/acldb/:databaseName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_set_acldbParams,
    response: { 200: MimicModel.access_set_acldbResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Allows setting the name of the current access control database.',
      description: 'This will be used for subsequent load and save operations.',
      operationId: 'access_set_acldb',
    },
  })
  .put('/mimic/access/set/enabled/:enabledOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.access_set_enabledParams,
    response: { 200: MimicModel.access_set_enabledResponse200, 400: t.Void() },
    detail: {
      tags: ['Access'],
      summary: 'Allows the user to enable/disable the access control check.',
      description: '0 indicates disabled, 1 indicates enabled.',
      operationId: 'access_set_enabled',
    },
  })
  .post('/mimic/agent/:agentNum/add/:IP', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.newModuleParams,
    body: MimicModel.newModuleBody,
    response: { 200: MimicModel.newModuleResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Add an agent.',
      description: 'Add an agent.',
      operationId: 'new',
    },
  })
  .post('/mimic/agent/:agentNum/from/add/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.from_addParams,
    response: { 200: MimicModel.from_addResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Add a source address that the agent will accept messages from.',
      description:
        'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
      operationId: 'from_add',
    },
  })
  .delete('/mimic/agent/:agentNum/from/delete/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.from_delParams,
    response: { 200: MimicModel.from_delResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'delete a source address that the agent will accept messages from.',
      description:
        'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
      operationId: 'from_del',
    },
  })
  .get('/mimic/agent/:agentNum/from/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.from_listParams,
    response: { 200: MimicModel.from_listResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'List the source addresses that the agent will accept messages from.',
      description:
        'This in effect implements source-address-indexing, where 2 agents with the same address can be configured, each accepting messages from different management stations.',
      operationId: 'from_list',
    },
  })
  .get('/mimic/agent/:agentNum/get/changed', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_changedParams,
    response: { 200: MimicModel.get_changedResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'has the agent value space changed?',
      description: 'has the agent value space changed?',
      operationId: 'get_changed',
    },
  })
  .get('/mimic/agent/:agentNum/get/config_changed', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_config_changedParams,
    response: { 200: MimicModel.get_config_changedResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'has the lab configuration changed?',
      description: 'has the lab configuration changed?',
      operationId: 'get_config_changed',
    },
  })
  .get('/mimic/agent/:agentNum/get/delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_delayParams,
    response: { 200: MimicModel.get_delayResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'one-way transit delay in msec.',
      description: 'The minimum granularity is 10 msec.',
      operationId: 'get_delay',
    },
  })
  .get('/mimic/agent/:agentNum/get/drops', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_dropsParams,
    response: { 200: MimicModel.get_dropsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'drop rate (every N-th PDU). 0 means no drops.',
      description: 'drop rate (every N-th PDU). 0 means no drops.',
      operationId: 'get_drops',
    },
  })
  .get('/mimic/agent/:agentNum/get/host', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_hostParams,
    response: { 200: MimicModel.get_hostResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'host address of the agent.',
      description:
        'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
      operationId: 'get_host',
    },
  })
  .get('/mimic/agent/:agentNum/get/inform_timeout', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_inform_timeoutParams,
    response: { 200: MimicModel.get_inform_timeoutResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'timeout in seconds for retransmitting INFORM PDUs.',
      description:
        'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
      operationId: 'get_inform_timeout',
    },
  })
  .get('/mimic/agent/:agentNum/get/interface', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_interfaceParams,
    response: { 200: MimicModel.get_interfaceResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'network interface card for the agent.',
      description: 'network interface card for the agent.',
      operationId: 'get_interface',
    },
  })
  .get('/mimic/agent/:agentNum/get/mask', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_maskParams,
    response: { 200: MimicModel.get_maskResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'subnet mask of the agent.',
      description: 'subnet mask of the agent.',
      operationId: 'get_mask',
    },
  })
  .get('/mimic/agent/:agentNum/get/mibs', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_mibsParams,
    response: { 200: MimicModel.get_mibsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'set of MIBs, simulations and scenarios',
      description: 'set of MIBs, simulations and scenarios',
      operationId: 'get_mibs',
    },
  })
  .get('/mimic/agent/:agentNum/get/num_starts', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_number_startsParams,
    response: { 200: MimicModel.get_number_startsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'number of starts for the agent.',
      description:
        'This count is incremented each time an agent starts. It affects the SNMPv3 EngineBoots parameter.',
      operationId: 'get_number_starts',
    },
  })
  .get('/mimic/agent/:agentNum/get/oiddir', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_oiddirParams,
    response: { 200: MimicModel.get_oiddirResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'MIB directory of the agent.',
      description: 'MIB directory of the agent.',
      operationId: 'get_oiddir',
    },
  })
  .get('/mimic/agent/:agentNum/get/owner', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_ownerParams,
    response: { 200: MimicModel.get_ownerResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'owner of the agent.',
      description: 'owner of the agent.',
      operationId: 'get_owner',
    },
  })
  .get('/mimic/agent/:agentNum/get/pdusize', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_pdusizeParams,
    response: { 200: MimicModel.get_pdusizeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'maximum PDU size.',
      description: 'The limit for this configurable is 65536.',
      operationId: 'get_pdusize',
    },
  })
  .get('/mimic/agent/:agentNum/get/port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_portParams,
    response: { 200: MimicModel.get_portResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'port number',
      description: 'port number',
      operationId: 'get_port',
    },
  })
  .get('/mimic/agent/:agentNum/get/privdir', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_privdirParams,
    response: { 200: MimicModel.get_privdirResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'private directory of the agent.',
      description: 'private directory of the agent.',
      operationId: 'get_privdir',
    },
  })
  .get('/mimic/agent/:agentNum/get/protocol', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_protocolsParams,
    response: { 200: MimicModel.get_protocolsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'protocols supported by agent',
      description: 'protocols supported by agent as an array of strings',
      operationId: 'get_protocols',
    },
  })
  .get('/mimic/agent/:agentNum/get/read', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_read_communityParams,
    response: { 200: MimicModel.get_read_communityResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'read community string',
      description: 'read community string',
      operationId: 'get_read_community',
    },
  })
  .get('/mimic/agent/:agentNum/get/scen', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_scenParams,
    response: { 200: MimicModel.get_scenResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'first scenario name',
      description: 'first scenario name',
      operationId: 'get_scen',
    },
  })
  .get('/mimic/agent/:agentNum/get/sim', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_simParams,
    response: { 200: MimicModel.get_simResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'first simulation name',
      description: 'first simulation name',
      operationId: 'get_sim',
    },
  })
  .get('/mimic/agent/:agentNum/get/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_starttimeParams,
    response: { 200: MimicModel.get_starttimeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'relative start time',
      description: 'relative start time',
      operationId: 'get_starttime',
    },
  })
  .get('/mimic/agent/:agentNum/get/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_agent_stateParams,
    response: { 200: MimicModel.get_agent_stateResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'current running state of the agent',
      description: '0-Unknown 1-Running 2-Stopped 3-Halted 4-Paused 5-Deleted 6-Stopping',
      operationId: 'get_agent_state',
    },
  })
  .get('/mimic/agent/:agentNum/get/state_changed', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_state_changedParams,
    response: { 200: MimicModel.get_state_changedResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'has the agent state changed?',
      description: 'has the agent state changed?',
      operationId: 'get_state_changed',
    },
  })
  .get('/mimic/agent/:agentNum/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_statisticsParams,
    response: { 200: MimicModel.get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'current statistics of the agent instance',
      description:
        'The statistics are returned as 64-bit decimal numbers for the following statistics, total, discarded, error, GET, GETNEXT, SET, GETBULK, trap, GET variables, GETNEXT variables, SET variables, GETBULK variables, INFORM sent, INFORM re-sent, INFORM timed out, INFORM acked, INFORM REPORT',
      operationId: 'get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_traceParams,
    response: { 200: MimicModel.get_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'SNMP PDU tracing',
      description: 'SNMP PDU tracing',
      operationId: 'get_trace',
    },
  })
  .get('/mimic/agent/:agentNum/get/validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_validateParams,
    response: { 200: MimicModel.get_validateResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'SNMP SET validation policy.',
      description:
        'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access',
      operationId: 'get_validate',
    },
  })
  .get('/mimic/agent/:agentNum/get/write', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_write_communityParams,
    response: { 200: MimicModel.get_write_communityResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'write community string',
      description: 'write community string',
      operationId: 'get_write_community',
    },
  })
  .put('/mimic/agent/:agentNum/halt', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.haltParams,
    response: { 200: MimicModel.haltResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Halt the current agent.',
      description: 'Halt the current agent.',
      operationId: 'halt',
    },
  })
  .post('/mimic/agent/:agentNum/ipalias/add/:IP/:port/:mask/:interface', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.add_ipaliasParams,
    response: { 200: MimicModel.add_ipaliasResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Adds a new ipalias for the agent.',
      description:
        'port defaults to 161 if not specified. mask defaults to the class-based network mask for the address. interface defaults to the default network interface.  If port is set to 0, the system will automatically select a port number. This is useful for client-mode protocols, such as TFTP or TOD. Upon start of an IP alias with a 0 (auto-assigned) port number, its port will change to contain the value of the selected system port.',
      operationId: 'add_ipalias',
    },
  })
  .delete('/mimic/agent/:agentNum/ipalias/delete/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.del_ipaliasParams,
    response: { 200: MimicModel.del_ipaliasResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Deletes an existing ipalias from the agent.',
      description: 'port defaults to 161 if not specified.',
      operationId: 'del_ipalias',
    },
  })
  .get('/mimic/agent/:agentNum/ipalias/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.list_ipaliasesParams,
    response: { 200: MimicModel.list_ipaliasesResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Lists all the additional ipaliases configured for the agent.',
      description:
        'The agent host address (set with mimic agent set host) is not in this list, since it is already accessible separately with mimic agent get host.',
      operationId: 'list_ipaliases',
    },
  })
  .put('/mimic/agent/:agentNum/ipalias/start/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.start_ipaliasParams,
    response: { 200: MimicModel.start_ipaliasResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Starts an existing ipalias for the agent.',
      description: 'port defaults to 161 if not specified.',
      operationId: 'start_ipalias',
    },
  })
  .get('/mimic/agent/:agentNum/ipalias/status/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.status_ipaliasParams,
    response: { 200: MimicModel.status_ipaliasResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Returns the status (0=down, 1=up) of an existing ipalias for the agent.',
      description: 'port defaults to 161 if not specified.',
      operationId: 'status_ipalias',
    },
  })
  .put('/mimic/agent/:agentNum/ipalias/stop/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.stop_ipaliasParams,
    response: { 200: MimicModel.stop_ipaliasResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Stops an existing ipalias for the agent.',
      description: 'port defaults to 161 if not specified.',
      operationId: 'stop_ipalias',
    },
  })
  .put('/mimic/agent/:agentNum/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.pause_nowParams,
    response: { 200: MimicModel.pause_nowResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Pause the current agent.',
      description: 'Pause the current agent.',
      operationId: 'pause_now',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/coap/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_get_argsParams,
    response: { 200: MimicModel.protocol_coap_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Show the agent's COAP argument structure",
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/coap/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_get_configParams,
    response: { 200: 'ConfigCOAP', 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Show the agent's COAP configuration",
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/coap/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_get_statisticsParams,
    response: { 200: MimicModel.protocol_coap_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Show the agent's COAP statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_coap_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/coap/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_get_traceParams,
    response: { 200: 'ConfigCOAP', 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Show the agent's COAP traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_coap_get_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/coap/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_set_configParams,
    response: { 200: MimicModel.protocol_coap_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Set the agent's COAP configuration",
      description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_coap_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/coap/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_coap_set_traceParams,
    response: { 200: MimicModel.protocol_coap_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: "Set the agent's COAP traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_coap_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/dhcp/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_get_argsParams,
    response: { 200: MimicModel.protocol_dhcp_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Show the agent's DHCP argument structure",
      description: "Agent's DHCP configuration particulars",
      operationId: 'protocol_dhcp_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/dhcp/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_get_configParams,
    response: { 200: 'ConfigDHCP', 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Show the agent's DHCP configuration",
      description: "Agent's DHCP configuration hwaddr,classid,add_options,script",
      operationId: 'protocol_dhcp_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/dhcp/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_get_statisticsParams,
    response: { 200: MimicModel.protocol_dhcp_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Show the agent's DHCP statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_dhcp_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/dhcp/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_get_traceParams,
    response: { 200: 'ConfigDHCP', 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Show the agent's DHCP traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_dhcp_get_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/dhcp/params', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_paramsParams,
    response: { 200: MimicModel.protocol_dhcp_paramsResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: 'Show the parameters configured by the server in its DHCP-OFFER message',
      description: 'DHCP-OFFER message parameters',
      operationId: 'protocol_dhcp_params',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/dhcp/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_set_configParams,
    response: { 200: MimicModel.protocol_dhcp_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Set the agent's DHCP configuration",
      description: "Agent's DHCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_dhcp_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/dhcp/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_dhcp_set_traceParams,
    response: { 200: MimicModel.protocol_dhcp_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: "Set the agent's DHCP traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_dhcp_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ipmi/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_get_argsParams,
    response: { 200: MimicModel.protocol_ipmi_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Show the agent's IPMI argument structure",
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ipmi/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_get_configParams,
    response: { 200: 'ConfigIPMI', 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Show the agent's IPMI configuration",
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ipmi/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_get_statisticsParams,
    response: { 200: MimicModel.protocol_ipmi_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Show the agent's IPMI statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_ipmi_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ipmi/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_get_traceParams,
    response: { 200: 'ConfigIPMI', 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Show the agent's IPMI traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_ipmi_get_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ipmi/get/:attr', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_get_attrParams,
    response: { 200: MimicModel.protocol_ipmi_get_attrResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Show the outgoing message's attributes",
      description:
        'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
      operationId: 'protocol_ipmi_get_attr',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/ipmi/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_set_configParams,
    response: { 200: MimicModel.protocol_ipmi_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Set the agent's IPMI configuration",
      description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ipmi_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/ipmi/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_set_traceParams,
    response: { 200: MimicModel.protocol_ipmi_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Set the agent's IPMI traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_ipmi_set_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/ipmi/set/:attr/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ipmi_set_attrParams,
    response: { 200: MimicModel.protocol_ipmi_set_attrResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: "Set the outgoing message's attributes",
      description:
        'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
      operationId: 'protocol_ipmi_set_attr',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/protstate', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_get_protstateParams,
    response: { 200: MimicModel.protocol_mqtt_client_get_protstateResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT TCP connection state",
      description:
        '0 - stopped, 2 - disconnected, 3 - connecting, 4 - connected, 5 - waiting for CONNACK, 6 - waiting for SUBACK, 7 - CONNACK received, in steady state',
      operationId: 'protocol_mqtt_client_get_protstate',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_get_stateParams,
    response: { 200: MimicModel.protocol_mqtt_client_get_stateResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT state",
      description: '0 means stopped, 1 means running',
      operationId: 'protocol_mqtt_client_get_state',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/card', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_message_cardParams,
    response: { 200: MimicModel.protocol_mqtt_client_message_cardResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's current messages' cardinality",
      description: '0 or more',
      operationId: 'protocol_mqtt_client_message_card',
    },
  })
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/get/:msgNum/:attr',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_message_getParams,
      response: { 200: MimicModel.protocol_mqtt_client_message_getResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Show the agent's message attributes",
        description:
          'Attribute can be topic, interval, count, sent , pre, post, properties(list of PUBLISH properties), properties.i (i-th PUBLISH property), properties.PROP-NAME (PUBLISH property with name PROP-NAME)',
        operationId: 'protocol_mqtt_client_message_get',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/set/:msgNum/:attr/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_message_setParams,
      response: { 200: MimicModel.protocol_mqtt_client_message_setResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's message attributes",
        description:
          'Attribute can not be sent or properties . Use set/{msgNum}/count/{value} together with get/{msgNum}/count to throttle the outgoing MQTT message to the broker.',
        operationId: 'protocol_mqtt_client_message_set',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/resubscribe/:subNum', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_resubscribeParams,
    response: { 200: MimicModel.protocol_mqtt_client_resubscribeResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: 'Restart receiving messages from a subcription of the agent',
      description: 'Restarts a subscription',
      operationId: 'protocol_mqtt_client_resubscribe',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/abort', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_runtime_abortParams,
    response: { 200: MimicModel.protocol_mqtt_client_runtime_abortResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Abort agent's MQTT TCP session without sending DISCONNECT command",
      description: 'Abort a connection',
      operationId: 'protocol_mqtt_client_runtime_abort',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/connect', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_runtime_connectParams,
    response: { 200: MimicModel.protocol_mqtt_client_runtime_connectResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Start agent's MQTT TCP session",
      description: 'Start a connection',
      operationId: 'protocol_mqtt_client_runtime_connect',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/disconnect', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_runtime_disconnectParams,
    response: { 200: MimicModel.protocol_mqtt_client_runtime_disconnectResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Disconnect agent's MQTT TCP session by sending DISCONNECT command",
      description: 'Graceful disconnect',
      operationId: 'protocol_mqtt_client_runtime_disconnect',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/broker/:brokerAddr',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_brokerParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_brokerResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT TCP connection target broker",
        description: 'Broker IP address',
        operationId: 'protocol_mqtt_client_set_broker',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/cleansession/:cleanOrNot',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_cleansessionParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_cleansessionResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT session",
        description: '1 for clean session , 0 not',
        operationId: 'protocol_mqtt_client_set_cleansession',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/clientid/:clientID',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_clientidParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_clientidResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT client ID",
        description: 'MQTT client ID',
        operationId: 'protocol_mqtt_client_set_clientid',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/keepalive/:aliveTime',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_keepaliveParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_keepaliveResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT TCP keepalive",
        description: 'Keep alive the TCP connection',
        operationId: 'protocol_mqtt_client_set_keepalive',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/on_disconnect/:action',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_on_disconnectParams,
      response: {
        200: MimicModel.protocol_mqtt_client_set_on_disconnectResponse200,
        400: t.Void(),
      },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT disconnection action",
        description: 'Action to take when MQTT session is disconnected',
        operationId: 'protocol_mqtt_client_set_on_disconnect',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/password/:password',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_passwordParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_passwordResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT client password",
        description: 'Client password',
        operationId: 'protocol_mqtt_client_set_password',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/port/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_set_portParams,
    response: { 200: MimicModel.protocol_mqtt_client_set_portResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT TCP connection target port",
      description: 'target TCP port',
      operationId: 'protocol_mqtt_client_set_port',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/username/:username',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_usernameParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_usernameResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT client username",
        description: 'Client username',
        operationId: 'protocol_mqtt_client_set_username',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willmsg/:msg', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_set_willmsgParams,
    response: { 200: MimicModel.protocol_mqtt_client_set_willmsgResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT client's will",
      description: 'Will message',
      operationId: 'protocol_mqtt_client_set_willmsg',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willqos/:qos', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_set_willqosParams,
    response: { 200: MimicModel.protocol_mqtt_client_set_willqosResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT will message's QOS field",
      description: 'QOS field',
      operationId: 'protocol_mqtt_client_set_willqos',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willretain/:retain',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_set_willretainParams,
      response: { 200: MimicModel.protocol_mqtt_client_set_willretainResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's MQTT retained will",
        description: 'Retaining will',
        operationId: 'protocol_mqtt_client_set_willretain',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willtopic/:topic', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_set_willtopicParams,
    response: { 200: MimicModel.protocol_mqtt_client_set_willtopicResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT client will's topic",
      description: 'Will topic for the will message',
      operationId: 'protocol_mqtt_client_set_willtopic',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/card', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_subscribe_cardParams,
    response: { 200: MimicModel.protocol_mqtt_client_subscribe_cardResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's current subscriptions' cardinality",
      description: '0 or more',
      operationId: 'protocol_mqtt_client_subscribe_card',
    },
  })
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/get/:subNum/:attr',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_subscribe_getParams,
      response: { 200: MimicModel.protocol_mqtt_client_subscribe_getResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Show the agent's subscription attributes",
        description:
          'Attribute can be topic, properties(list of SUBSCRIBE properties), properties.i (i-th SUBSCRIBE property), properties.PROP-NAME (SUBSCRIBE property with name PROP-NAME)',
        operationId: 'protocol_mqtt_client_subscribe_get',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/set/:subNum/:attr/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_mqtt_client_subscribe_setParams,
      response: { 200: MimicModel.protocol_mqtt_client_subscribe_setResponse200, 400: t.Void() },
      detail: {
        tags: ['MQTT'],
        summary: "Set the agent's subscribe attributes",
        description: 'Attribute can not be properties .',
        operationId: 'protocol_mqtt_client_subscribe_set',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/client/unsubscribe/:subNum', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_client_unsubscribeParams,
    response: { 200: MimicModel.protocol_mqtt_client_unsubscribeResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: 'Stops receiving messages from a subcription of the agent',
      description: 'Stops a subscription',
      operationId: 'protocol_mqtt_client_unsubscribe',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_get_argsParams,
    response: { 200: MimicModel.protocol_mqtt_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT argument structure",
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_get_configParams,
    response: { 200: 'ConfigMQTT', 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT configuration",
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_get_statisticsParams,
    response: { 200: MimicModel.protocol_mqtt_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_mqtt_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/mqtt/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_get_traceParams,
    response: { 200: 'ConfigMQTT', 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Show the agent's MQTT traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_mqtt_get_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_set_configParams,
    response: { 200: MimicModel.protocol_mqtt_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT configuration",
      description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_mqtt_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/mqtt/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_mqtt_set_traceParams,
    response: { 200: MimicModel.protocol_mqtt_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: "Set the agent's MQTT traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_mqtt_set_trace',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/dfs_interval/:interval',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_netflow_change_dfsParams,
      response: { 200: MimicModel.protocol_netflow_change_dfsResponse200, 400: t.Void() },
      detail: {
        tags: ['NETFLOW'],
        summary: 'Change NETFLOW data export interval',
        description: 'Interval in msec .',
        operationId: 'protocol_netflow_change_dfs',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/tfs_interval/:interval',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_netflow_change_tfsParams,
      response: { 200: MimicModel.protocol_netflow_change_tfsResponse200, 400: t.Void() },
      detail: {
        tags: ['NETFLOW'],
        summary: 'Change NETFLOW template export interval',
        description: 'Interval in msec .',
        operationId: 'protocol_netflow_change_tfs',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/:flowset-uid/:field-num/:attr/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_netflow_change_attrParams,
      response: { 200: MimicModel.protocol_netflow_change_attrResponse200, 400: t.Void() },
      detail: {
        tags: ['NETFLOW'],
        summary: 'Change NETFLOW export attributes',
        description: 'Change attributes',
        operationId: 'protocol_netflow_change_attr',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/netflow/flow/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_listParams,
    response: { 200: MimicModel.protocol_netflow_listResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Show list of NETFLOW exports',
      description: 'Show list of NETFLOW exports',
      operationId: 'protocol_netflow_list',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/netflow/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_get_argsParams,
    response: { 200: MimicModel.protocol_netflow_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: "Show the agent's NETFLOW argument structure",
      description:
        "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_netflow_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/netflow/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_get_configParams,
    response: { 200: 'ConfigNETFLOW', 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: "Show the agent's NETFLOW configuration",
      description:
        "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_netflow_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/netflow/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_get_statisticsParams,
    response: { 200: MimicModel.protocol_netflow_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: "Show the agent's NETFLOW statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_netflow_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/netflow/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_get_traceParams,
    response: { 200: 'ConfigNETFLOW', 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: "Show the agent's NETFLOW traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_netflow_get_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/netflow/halt', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_haltParams,
    response: { 200: MimicModel.protocol_netflow_haltResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Halt NETFLOW traffic',
      description: 'Halt NETFLOW traffic',
      operationId: 'protocol_netflow_halt',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/netflow/reload', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_reloadParams,
    response: { 200: MimicModel.protocol_netflow_reloadResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Reload NETFLOW configuration before resuming traffic',
      description: 'Reload NETFLOW configuration before resuming traffic',
      operationId: 'protocol_netflow_reload',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/netflow/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_resumeParams,
    response: { 200: MimicModel.protocol_netflow_resumeResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Resuming traffic',
      description: 'Resuming traffic',
      operationId: 'protocol_netflow_resume',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/collector/:collectorIP',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_netflow_set_collectorParams,
      response: { 200: MimicModel.protocol_netflow_set_collectorResponse200, 400: t.Void() },
      detail: {
        tags: ['NETFLOW'],
        summary: 'Swap NETFLOW collector',
        description: 'Allow changing collector without stopping agent',
        operationId: 'protocol_netflow_set_collector',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_netflow_set_configParams,
      response: { 200: MimicModel.protocol_netflow_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['NETFLOW'],
        summary: "Set the agent's NETFLOW configuration",
        description:
          "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_netflow_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/netflow/set/filename/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_set_fileNameParams,
    response: { 200: MimicModel.protocol_netflow_set_fileNameResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Swap NETFLOW configuration file',
      description: 'Allow reloading the configuration file for an agent without stopping agent',
      operationId: 'protocol_netflow_set_fileName',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/netflow/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_netflow_set_traceParams,
    response: { 200: MimicModel.protocol_netflow_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: "Set the agent's NETFLOW traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_netflow_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_get_argsParams,
    response: { 200: MimicModel.protocol_proxy_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: "Show the agent's PROXY argument structure",
      description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_proxy_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_get_configParams,
    response: { 200: 'ConfigPROXY', 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: "Show the agent's PROXY configuration",
      description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_proxy_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_get_statisticsParams,
    response: { 200: MimicModel.protocol_proxy_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: "Show the agent's PROXY statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_proxy_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_get_traceParams,
    response: { 200: 'ConfigPROXY', 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: "Show the agent's PROXY traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_proxy_get_trace',
    },
  })
  .post(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/add/:port/:target/:targetPort',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_proxy_port_addParams,
      response: { 200: MimicModel.protocol_proxy_port_addResponse200, 400: t.Void() },
      detail: {
        tags: ['PROXY'],
        summary: 'Add individual proxy target on the agent and the simulator host',
        description: 'Additional proxy target',
        operationId: 'protocol_proxy_port_add',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/port/isStarted/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_port_isstartedParams,
    response: { 200: MimicModel.protocol_proxy_port_isstartedResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'Check individual target',
      description: 'Check individual target',
      operationId: 'protocol_proxy_port_isstarted',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/proxy/port/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_port_listParams,
    response: { 200: MimicModel.protocol_proxy_port_listResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'List all proxy targets',
      operationId: 'protocol_proxy_port_list',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/proxy/port/remove/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_port_removeParams,
    response: { 200: MimicModel.protocol_proxy_port_removeResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'Remove individual proxy target on the agent and the simulator host',
      description: 'Remove proxy target',
      operationId: 'protocol_proxy_port_remove',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/proxy/port/start/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_port_startParams,
    response: { 200: MimicModel.protocol_proxy_port_startResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'Start additional target',
      description: 'Start additional target',
      operationId: 'protocol_proxy_port_start',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/proxy/port/stop/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_port_stopParams,
    response: { 200: MimicModel.protocol_proxy_port_stopResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'Stop additional target',
      description: 'Stop additional target',
      operationId: 'protocol_proxy_port_stop',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_proxy_set_configParams,
      response: { 200: MimicModel.protocol_proxy_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['PROXY'],
        summary: "Set the agent's PROXY configuration",
        description:
          "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_proxy_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/proxy/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_proxy_set_traceParams,
    response: { 200: MimicModel.protocol_proxy_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: "Set the agent's PROXY traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_proxy_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/sflow/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_get_argsParams,
    response: { 200: MimicModel.protocol_sflow_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: "Show the agent's SFLOW argument structure",
      description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_sflow_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/sflow/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_get_configParams,
    response: { 200: 'ConfigSFLOW', 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: "Show the agent's SFLOW configuration",
      description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_sflow_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/sflow/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_get_statisticsParams,
    response: { 200: MimicModel.protocol_sflow_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: "Show the agent's SFLOW statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_sflow_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/sflow/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_get_traceParams,
    response: { 200: 'ConfigSFLOW', 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: "Show the agent's SFLOW traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_sflow_get_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/sflow/halt', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_haltParams,
    response: { 200: MimicModel.protocol_sflow_haltResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: 'Halt SFLOW traffic',
      description: 'Halt SFLOW traffic',
      operationId: 'protocol_sflow_halt',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/sflow/reload', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_reloadParams,
    response: { 200: MimicModel.protocol_sflow_reloadResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: 'Reload SFLOW configuration before resuming traffic',
      description: 'Reload SFLOW configuration before resuming traffic',
      operationId: 'protocol_sflow_reload',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/sflow/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_resumeParams,
    response: { 200: MimicModel.protocol_sflow_resumeResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: 'Resuming traffic',
      description: 'Resuming traffic',
      operationId: 'protocol_sflow_resume',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_sflow_set_configParams,
      response: { 200: MimicModel.protocol_sflow_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['SFLOW'],
        summary: "Set the agent's SFLOW configuration",
        description:
          "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_sflow_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/sflow/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_sflow_set_traceParams,
    response: { 200: MimicModel.protocol_sflow_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: "Set the agent's SFLOW traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_sflow_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmptcp/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_get_argsParams,
    response: { 200: MimicModel.protocol_snmptcp_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: "Show the agent's SNMPTCP argument structure",
      description:
        "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_snmptcp_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmptcp/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_get_configParams,
    response: { 200: 'ConfigSNMPTCP', 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: "Show the agent's SNMPTCP configuration",
      description:
        "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_snmptcp_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmptcp/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_get_statisticsParams,
    response: { 200: MimicModel.protocol_snmptcp_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: "Show the agent's SNMPTCP statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_snmptcp_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmptcp/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_get_traceParams,
    response: { 200: 'ConfigSNMPTCP', 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: "Show the agent's SNMPTCP traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_snmptcp_get_trace',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/disable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmptcp_ipalias_disableParams,
      response: { 200: MimicModel.protocol_snmptcp_ipalias_disableResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPTCP'],
        summary: 'Disable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_snmptcp_ipalias_disable',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/enable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmptcp_ipalias_enableParams,
      response: { 200: MimicModel.protocol_snmptcp_ipalias_enableResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPTCP'],
        summary: 'Enable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_snmptcp_ipalias_enable',
      },
    },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/isenabled/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmptcp_ipalias_isenabledParams,
      response: { 200: MimicModel.protocol_snmptcp_ipalias_isenabledResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPTCP'],
        summary: 'Check individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_snmptcp_ipalias_isenabled',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_ipalias_listParams,
    response: { 200: MimicModel.protocol_snmptcp_ipalias_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: 'List all IP aliases on the agent and the simulator host',
      description:
        'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_snmptcp_ipalias_list',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmptcp_set_configParams,
      response: { 200: MimicModel.protocol_snmptcp_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPTCP'],
        summary: "Set the agent's SNMPTCP configuration",
        description:
          "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_snmptcp_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/snmptcp/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmptcp_set_traceParams,
    response: { 200: MimicModel.protocol_snmptcp_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: "Set the agent's SNMPTCP traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_snmptcp_set_trace',
    },
  })
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/add/:groupName/:prefix/:securityModel/:securityLevel/:contextMatch/:readView/:writeView/:notifyView',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmpv3_access_addParams,
      response: { 200: MimicModel.protocol_snmpv3_access_addResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPv3'],
        summary: 'Adds a new access entry with the specified parameters.',
        description: 'Adds a new access entry with the specified parameters.',
        operationId: 'protocol_snmpv3_access_add',
      },
    },
  )
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/access/clear', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_access_clearParams,
    response: { 200: MimicModel.protocol_snmpv3_access_clearResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Clears all access entries.',
      description: 'Clears all access entries.',
      operationId: 'protocol_snmpv3_access_clear',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/access/del/:accessName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_access_delParams,
    response: { 200: MimicModel.protocol_snmpv3_access_delResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Deletes the specified access entry.',
      description: 'Deletes the specified access entry.',
      operationId: 'protocol_snmpv3_access_del',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/access/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_access_listParams,
    response: { 200: MimicModel.protocol_snmpv3_access_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Returns the current acccess entries as an array of strings.',
      description: 'Returns the current acccess entries as an array of strings.',
      operationId: 'protocol_snmpv3_access_list',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_get_configParams,
    response: { 200: 'ConfigSNMPv3', 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Returns the SNMPv3 configuration.',
      description: 'Returns the SNMPv3 configuration.',
      operationId: 'protocol_snmpv3_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/get/context_engineid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_get_context_engineidParams,
    response: { 200: MimicModel.protocol_snmpv3_get_context_engineidResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Retrieves the contextEngineID for the agent instance.',
      description: 'Retrieves the contextEngineID for the agent instance.',
      operationId: 'protocol_snmpv3_get_context_engineid',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineboots', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_get_enginebootsParams,
    response: { 200: MimicModel.protocol_snmpv3_get_enginebootsResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Retrieves the number of times the agent has been restarted.',
      description: 'Retrieves the number of times the agent has been restarted.',
      operationId: 'protocol_snmpv3_get_engineboots',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_get_engineidParams,
    response: { 200: MimicModel.protocol_snmpv3_get_engineidResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'For started agents, retrieves the current engineID in use by the snmpv3 module.',
      description:
        'For stopped agents, this operation is meaningless. If not explicitly set by the user then the autogenerated engineID is returned. The format of the engineID is in the familiar hex format, eg. \\x01 23 45 67 89...',
      operationId: 'protocol_snmpv3_get_engineid',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/get/enginetime', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_get_enginetimeParams,
    response: { 200: MimicModel.protocol_snmpv3_get_enginetimeResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Retrieves the time in seconds for which the agent has been running.',
      description: 'Retrieves the time in seconds for which the agent has been running.',
      operationId: 'protocol_snmpv3_get_enginetime',
    },
  })
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/add/:groupName/:securityModel/:securityName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmpv3_group_addParams,
      response: { 200: MimicModel.protocol_snmpv3_group_addResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPv3'],
        summary: 'Adds a new group entry with the specified parameters.',
        description: 'Adds a new group entry with the specified parameters.',
        operationId: 'protocol_snmpv3_group_add',
      },
    },
  )
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/group/clear', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_group_clearParams,
    response: { 200: MimicModel.protocol_snmpv3_group_clearResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Clears all group entries.',
      description: 'Clears all group entries.',
      operationId: 'protocol_snmpv3_group_clear',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/group/del/:groupName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_group_delParams,
    response: { 200: MimicModel.protocol_snmpv3_group_delResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Deletes the specified group entry.',
      description: 'Deletes the specified group entry.',
      operationId: 'protocol_snmpv3_group_del',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/group/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_group_listParams,
    response: { 200: MimicModel.protocol_snmpv3_group_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Returns the current group entries as an array of strings.',
      description: 'Returns the current group entries as an array of strings.',
      operationId: 'protocol_snmpv3_group_list',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/set/config/:parameter/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmpv3_set_configParams,
      response: { 200: MimicModel.protocol_snmpv3_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPv3'],
        summary: 'Changes the SNMPv3 configuration.',
        description: 'Changes the SNMPv3 configuration.',
        operationId: 'protocol_snmpv3_set_config',
      },
    },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/add/:userName/:securityName/:authProtocol/:authKey/:privProtocol/:privKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmpv3_user_addParams,
      response: { 200: MimicModel.protocol_snmpv3_user_addResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPv3'],
        summary: 'Adds a new user entry with the specified parameters.',
        description: 'Adds a new user entry with the specified parameters.',
        operationId: 'protocol_snmpv3_user_add',
      },
    },
  )
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/user/clear', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_user_clearParams,
    response: { 200: MimicModel.protocol_snmpv3_user_clearResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Clears all user entries.',
      description: 'Clears all user entries.',
      operationId: 'protocol_snmpv3_user_clear',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/user/del/:userName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_user_delParams,
    response: { 200: MimicModel.protocol_snmpv3_user_delResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Deletes the specified user entry.',
      description: 'Deletes the specified user entry.',
      operationId: 'protocol_snmpv3_user_del',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/user/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_user_listParams,
    response: { 200: MimicModel.protocol_snmpv3_user_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Returns the current user entries as a Tcl list.',
      description: 'Returns the current user entries as a Tcl list.',
      operationId: 'protocol_snmpv3_user_list',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/save', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_usm_saveParams,
    response: { 200: MimicModel.protocol_snmpv3_usm_saveResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Saves current user settings in the currently loaded USM config file.',
      description: 'Saves current user settings in the currently loaded USM config file.',
      operationId: 'protocol_snmpv3_usm_save',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/saveas/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_usm_saveasParams,
    response: { 200: MimicModel.protocol_snmpv3_usm_saveasResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Saves current user settings in the specified USM config file.',
      description: 'Saves current user settings in the specified USM config file.',
      operationId: 'protocol_snmpv3_usm_saveas',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/save', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_vacm_saveParams,
    response: { 200: MimicModel.protocol_snmpv3_vacm_saveResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary:
        'Saves current group, access, view settings in the currently loaded VACM config file.',
      description:
        'Saves current group, access, view settings in the currently loaded VACM config file.',
      operationId: 'protocol_snmpv3_vacm_save',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/saveas/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_vacm_saveasParams,
    response: { 200: MimicModel.protocol_snmpv3_vacm_saveasResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Saves current group, access, view settings in the specified VACM config file.',
      description: 'Saves current group, access, view settings in the specified VACM config file.',
      operationId: 'protocol_snmpv3_vacm_saveas',
    },
  })
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/add/:viewName/:viewType/:subtree/:mask',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_snmpv3_view_addParams,
      response: { 200: MimicModel.protocol_snmpv3_view_addResponse200, 400: t.Void() },
      detail: {
        tags: ['SNMPv3'],
        summary: 'Adds a new view entry with the specified parameters.',
        description: 'Adds a new view entry with the specified parameters.',
        operationId: 'protocol_snmpv3_view_add',
      },
    },
  )
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/view/clear', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_view_clearParams,
    response: { 200: MimicModel.protocol_snmpv3_view_clearResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Clears all view entries.',
      description: 'Clears all view entries.',
      operationId: 'protocol_snmpv3_view_clear',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/snmpv3/view/del/:viewName', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_view_delParams,
    response: { 200: MimicModel.protocol_snmpv3_view_delResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Deletes the specified view entry.',
      description: 'Deletes the specified view entry.',
      operationId: 'protocol_snmpv3_view_del',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/snmpv3/view/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_snmpv3_view_listParams,
    response: { 200: MimicModel.protocol_snmpv3_view_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPv3'],
      summary: 'Returns the current view entries as an array of strings.',
      description: 'Returns the current view entries as an array of strings.',
      operationId: 'protocol_snmpv3_view_list',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ssh/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_get_argsParams,
    response: { 200: MimicModel.protocol_ssh_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Show the agent's SSH argument structure",
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ssh/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_get_configParams,
    response: { 200: 'ConfigSSH', 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Show the agent's SSH configuration",
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ssh/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_get_statisticsParams,
    response: { 200: MimicModel.protocol_ssh_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Show the agent's SSH statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_ssh_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/ssh/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_get_traceParams,
    response: { 200: 'ConfigSSH', 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Show the agent's SSH traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_ssh_get_trace',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/disable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_ssh_ipalias_disableParams,
      response: { 200: MimicModel.protocol_ssh_ipalias_disableResponse200, 400: t.Void() },
      detail: {
        tags: ['SSH'],
        summary: 'Disable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_ssh_ipalias_disable',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/enable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_ssh_ipalias_enableParams,
      response: { 200: MimicModel.protocol_ssh_ipalias_enableResponse200, 400: t.Void() },
      detail: {
        tags: ['SSH'],
        summary: 'Enable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_ssh_ipalias_enable',
      },
    },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/isenabled/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_ssh_ipalias_isenabledParams,
      response: { 200: MimicModel.protocol_ssh_ipalias_isenabledResponse200, 400: t.Void() },
      detail: {
        tags: ['SSH'],
        summary: 'Check individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_ssh_ipalias_isenabled',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_ipalias_listParams,
    response: { 200: MimicModel.protocol_ssh_ipalias_listResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: 'List all IP aliases on the agent and the simulator host',
      description:
        'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_ssh_ipalias_list',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/ssh/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_set_configParams,
    response: { 200: MimicModel.protocol_ssh_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Set the agent's SSH configuration",
      description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_ssh_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/ssh/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_ssh_set_traceParams,
    response: { 200: MimicModel.protocol_ssh_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: "Set the agent's SSH traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_ssh_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/syslog/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_get_argsParams,
    response: { 200: MimicModel.protocol_syslog_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Show the agent's SYSLOG argument structure",
      description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_syslog_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/syslog/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_get_configParams,
    response: { 200: 'ConfigSYSLOG', 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Show the agent's SYSLOG configuration",
      description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_syslog_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/syslog/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_get_statisticsParams,
    response: { 200: MimicModel.protocol_syslog_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Show the agent's SYSLOG statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_syslog_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/syslog/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_get_traceParams,
    response: { 200: 'ConfigSYSLOG', 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Show the agent's SYSLOG traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_syslog_get_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/syslog/get/:attr', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_get_attrParams,
    response: { 200: MimicModel.protocol_syslog_get_attrResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Show the outgoing message's attributes",
      description: 'Attribute can be server , sequence , separator , hostname , timestamp',
      operationId: 'protocol_syslog_get_attr',
    },
  })
  .post('/mimic/agent/:agentNum/protocol/msg/syslog/send/:pri', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_sendParams,
    body: 'SyslogMsg',
    response: { 200: MimicModel.protocol_syslog_sendResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Set the agent's SYSLOG traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_syslog_send',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_syslog_set_configParams,
      response: { 200: MimicModel.protocol_syslog_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['SYSLOG'],
        summary: "Set the agent's SYSLOG configuration",
        description:
          "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_syslog_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/syslog/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_set_traceParams,
    response: { 200: MimicModel.protocol_syslog_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Set the agent's SYSLOG traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_syslog_set_trace',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/syslog/set/:attr/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_syslog_set_attrParams,
    response: { 200: MimicModel.protocol_syslog_set_attrResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: "Set the outgoing message's attributes",
      description: 'Attribute can be server , sequence , separator , hostname , timestamp',
      operationId: 'protocol_syslog_set_attr',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/logon/:connectionID/:user/:password',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_connection_logonParams,
      response: { 200: MimicModel.protocol_telnet_connection_logonResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: "Changes the connection's current logon.",
        description: 'Logon change allows (hidden) commands for a different access mode to run.',
        operationId: 'protocol_telnet_connection_logon',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/request/:connectionID/:command',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_connection_requestParams,
      response: { 200: MimicModel.protocol_telnet_connection_requestResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: 'Executes the command asynchronously .',
        description: 'Equivalent of the command typed in by the user.',
        operationId: 'protocol_telnet_connection_request',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/signal/:connectionID/:signalName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_connection_signalParams,
      response: { 200: MimicModel.protocol_telnet_connection_signalResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: 'Triggers the asynchronous signal event with the specified signal name',
        description: 'Signal name is either connect or idle',
        operationId: 'protocol_telnet_connection_signal',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_get_argsParams,
    response: { 200: MimicModel.protocol_telnet_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET argument structure",
      description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_telnet_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_get_configParams,
    response: { 200: 'ConfigTELNET', 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET configuration",
      description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_telnet_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_get_statisticsParams,
    response: { 200: MimicModel.protocol_telnet_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_telnet_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_get_traceParams,
    response: { 200: 'ConfigTELNET', 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_telnet_get_trace',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/disable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_ipalias_disableParams,
      response: { 200: MimicModel.protocol_telnet_ipalias_disableResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: 'Disable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_telnet_ipalias_disable',
      },
    },
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/enable/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_ipalias_enableParams,
      response: { 200: MimicModel.protocol_telnet_ipalias_enableResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: 'Enable individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_telnet_ipalias_enable',
      },
    },
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/isenabled/:ipaddress/:port',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_ipalias_isenabledParams,
      response: { 200: MimicModel.protocol_telnet_ipalias_isenabledResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: 'Check individual IP aliases on the agent and the simulator host',
        description:
          'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
        operationId: 'protocol_telnet_ipalias_isenabled',
      },
    },
  )
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_ipalias_listParams,
    response: { 200: MimicModel.protocol_telnet_ipalias_listResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: 'List all IP aliases on the agent and the simulator host',
      description:
        'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
      operationId: 'protocol_telnet_ipalias_list',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_connectionsParams,
    response: { 200: MimicModel.protocol_telnet_server_get_connectionsResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET connections",
      description: 'IDs of all connected connections',
      operationId: 'protocol_telnet_server_get_connections',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/keymap', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_keymapParams,
    response: { 200: MimicModel.protocol_telnet_server_get_keymapResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET keymap file name",
      description: 'Keymap file name',
      operationId: 'protocol_telnet_server_get_keymap',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/rulesdb', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_rulesdbParams,
    response: { 200: MimicModel.protocol_telnet_server_get_rulesdbResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET rules db file name",
      description: 'Rules db file name',
      operationId: 'protocol_telnet_server_get_rulesdb',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/state', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_stateParams,
    response: { 200: MimicModel.protocol_telnet_server_get_stateResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET server state",
      description: 'Return 1 means accepting connections, 0 not',
      operationId: 'protocol_telnet_server_get_state',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/userdb', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_userdbParams,
    response: { 200: MimicModel.protocol_telnet_server_get_userdbResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET user db file name",
      description: 'User db file name',
      operationId: 'protocol_telnet_server_get_userdb',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/telnet/server/get/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_server_get_usersParams,
    response: { 200: MimicModel.protocol_telnet_server_get_usersResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Show the agent's TELNET users",
      description: 'List of users',
      operationId: 'protocol_telnet_server_get_users',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/config/:argument/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_telnet_set_configParams,
      response: { 200: MimicModel.protocol_telnet_set_configResponse200, 400: t.Void() },
      detail: {
        tags: ['TELNET'],
        summary: "Set the agent's TELNET configuration",
        description:
          "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
        operationId: 'protocol_telnet_set_config',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/telnet/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_telnet_set_traceParams,
    response: { 200: MimicModel.protocol_telnet_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: "Set the agent's TELNET traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_telnet_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_get_argsParams,
    response: { 200: MimicModel.protocol_tftp_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Show the agent's TFTP argument structure",
      description: "Agent's TFTP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_tftp_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_get_configParams,
    response: { 200: 'ConfigTFTP', 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Show the agent's TFTP configuration",
      description: "Agent's TFTP configuration",
      operationId: 'protocol_tftp_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_get_statisticsParams,
    response: { 200: MimicModel.protocol_tftp_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Show the agent's TFTP statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_tftp_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_get_traceParams,
    response: { 200: 'ConfigTFTP', 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Show the agent's TFTP traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_tftp_get_trace',
    },
  })
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/read/server/:srcfile',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_tftp_session_readParams,
      response: { 200: MimicModel.protocol_tftp_session_readResponse200, 400: t.Void() },
      detail: {
        tags: ['TFTP'],
        summary: 'Create a read session to download srcfile from server',
        description: 'Session ID is returned',
        operationId: 'protocol_tftp_session_read',
      },
    },
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/write/server/:srcfile',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_tftp_session_writeParams,
      response: { 200: MimicModel.protocol_tftp_session_writeResponse200, 400: t.Void() },
      detail: {
        tags: ['TFTP'],
        summary: 'Create a read session to upload srcfile to server',
        description: 'Session ID is returned',
        operationId: 'protocol_tftp_session_write',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/tftp/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_set_configParams,
    response: { 200: MimicModel.protocol_tftp_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Set the agent's TFTP configuration",
      description: "Agent's TFTP configuration",
      operationId: 'protocol_tftp_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/tftp/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_set_traceParams,
    response: { 200: MimicModel.protocol_tftp_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Set the agent's TFTP traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_tftp_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/get/:parameter', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_session_get_parameterParams,
    response: { 200: MimicModel.protocol_tftp_session_get_parameterResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: 'Show a parameter of a TFTP sesssion',
      description: 'Parameter is server , port , or dstfile',
      operationId: 'protocol_tftp_session_get_parameter',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/set/:parameter/:value',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_tftp_session_set_parameterParams,
      response: { 200: MimicModel.protocol_tftp_session_set_parameterResponse200, 400: t.Void() },
      detail: {
        tags: ['TFTP'],
        summary: 'Set a parameter of a TFTP sesssion',
        description: 'Parameter is server , port , or dstfile',
        operationId: 'protocol_tftp_session_set_parameter',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_session_startParams,
    response: { 200: MimicModel.protocol_tftp_session_startResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: 'Start a TFTP sesssion',
      description: 'Start uploading or downloading the file',
      operationId: 'protocol_tftp_session_start',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_session_statusParams,
    response: { 200: MimicModel.protocol_tftp_session_statusResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: "Check a TFTP sesssion's status",
      description: 'Status includes running state, bytes transfered, and time elapsed',
      operationId: 'protocol_tftp_session_status',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tftp_session_stopParams,
    response: { 200: MimicModel.protocol_tftp_session_stopResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: 'Stop a TFTP sesssion',
      description: 'Stop uploading or downloading the file',
      operationId: 'protocol_tftp_session_stop',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tod/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_get_argsParams,
    response: { 200: MimicModel.protocol_tod_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Show the agent's TOD argument structure",
      description: "Agent's TOD configuration",
      operationId: 'protocol_tod_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tod/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_get_configParams,
    response: { 200: 'ConfigTOD', 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Show the agent's TOD configuration",
      description: "Agent's TOD configuration",
      operationId: 'protocol_tod_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tod/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_get_statisticsParams,
    response: { 200: MimicModel.protocol_tod_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Show the agent's TOD statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_tod_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/tod/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_get_traceParams,
    response: { 200: 'ConfigTOD', 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Show the agent's TOD traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_tod_get_trace',
    },
  })
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/gettime/server/:serverAddr/port/:portNum/script/:scriptName/timeout/:timeSec/retries/:numRetries',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_tod_gettimeParams,
      response: { 200: MimicModel.protocol_tod_gettimeResponse200, 400: t.Void() },
      detail: {
        tags: ['TOD'],
        summary: 'Retrieve TOD time',
        description: 'Retrive time from server',
        operationId: 'protocol_tod_gettime',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/tod/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_set_configParams,
    response: { 200: MimicModel.protocol_tod_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Set the agent's TOD configuration",
      description: "Agent's TOD configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_tod_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/tod/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_tod_set_traceParams,
    response: { 200: MimicModel.protocol_tod_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: "Set the agent's TOD traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_tod_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/web/get/args', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_get_argsParams,
    response: { 200: MimicModel.protocol_web_get_argsResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Show the agent's WEB argument structure",
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_get_args',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/web/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_get_configParams,
    response: { 200: 'ConfigWEB', 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Show the agent's WEB configuration",
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_get_config',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/web/get/statistics', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_get_statisticsParams,
    response: { 200: MimicModel.protocol_web_get_statisticsResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Show the agent's WEB statistics",
      description: 'Statistics of fields indicated in the headers',
      operationId: 'protocol_web_get_statistics',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/web/get/trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_get_traceParams,
    response: { 200: 'ConfigWEB', 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Show the agent's WEB traffic tracing",
      description: 'Trace 1 means enabled, 0 means not',
      operationId: 'protocol_web_get_trace',
    },
  })
  .post('/mimic/agent/:agentNum/protocol/msg/web/port/add/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_port_addParams,
    response: { 200: MimicModel.protocol_web_port_addResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Add the agent's WEB port",
      description: 'Add port',
      operationId: 'protocol_web_port_add',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/msg/web/port/exists/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_port_existsParams,
    response: { 200: MimicModel.protocol_web_port_existsResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Show the agent's WEB port",
      description: 'Check the port. 1 means existing, 0 means not',
      operationId: 'protocol_web_port_exists',
    },
  })
  .delete('/mimic/agent/:agentNum/protocol/msg/web/port/remove/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_port_removeParams,
    response: { 200: MimicModel.protocol_web_port_removeResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Remove the agent's WEB port",
      description: 'Remove port',
      operationId: 'protocol_web_port_remove',
    },
  })
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/set/:port/:protocol/:version',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MimicModel.protocol_web_port_setParams,
      response: { 200: MimicModel.protocol_web_port_setResponse200, 400: t.Void() },
      detail: {
        tags: ['WEB'],
        summary: "Set the agent's WEB port attribute",
        description: 'Set port',
        operationId: 'protocol_web_port_set',
      },
    },
  )
  .put('/mimic/agent/:agentNum/protocol/msg/web/port/start/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_port_startParams,
    response: { 200: MimicModel.protocol_web_port_startResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Start the agent's WEB port",
      description: 'Start port',
      operationId: 'protocol_web_port_start',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/web/port/stop/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_port_stopParams,
    response: { 200: MimicModel.protocol_web_port_stopResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Stop the agent's WEB port",
      description: 'Stop port',
      operationId: 'protocol_web_port_stop',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/web/set/config/:argument/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_set_configParams,
    response: { 200: MimicModel.protocol_web_set_configResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Set the agent's WEB configuration",
      description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
      operationId: 'protocol_web_set_config',
    },
  })
  .put('/mimic/agent/:agentNum/protocol/msg/web/set/trace/:enableOrNot', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_web_set_traceParams,
    response: { 200: MimicModel.protocol_web_set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: "Set the agent's WEB traffic tracing",
      description: '1 to enable, 0 to disable',
      operationId: 'protocol_web_set_trace',
    },
  })
  .get('/mimic/agent/:agentNum/protocol/:prot/get/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.protocol_get_configParams,
    response: { 200: MimicModel.protocol_get_configResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: "Returns the protocol's configuration.",
      description: "Returns the protocol's configuration.",
      operationId: 'protocol_get_config',
    },
  })
  .put('/mimic/agent/:agentNum/reload', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.reloadParams,
    response: { 200: MimicModel.reloadResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Reload the current agent.',
      description:
        'This only works for halted agents. The net effect is the same as restarting an agent (ie. stop, start, halt), but without disconnecting the network (and thus existing connections).',
      operationId: 'reload',
    },
  })
  .delete('/mimic/agent/:agentNum/remove', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_removeParams,
    response: { 200: MimicModel.agent_removeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Remove the current agent.',
      description:
        'For speed, this operation will complete asynchronously. The same synchronization considerations apply as in /mimic/agent/start.',
      operationId: 'agent_remove',
    },
  })
  .put('/mimic/agent/:agentNum/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.resumeParams,
    response: { 200: MimicModel.resumeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Resume the current agent.',
      description: 'Resume the current agent.',
      operationId: 'resume',
    },
  })
  .put('/mimic/agent/:agentNum/save', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.saveParams,
    response: { 200: MimicModel.saveResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Save agent MIB values.',
      description: 'Save agent MIB values.',
      operationId: 'save',
    },
  })
  .put('/mimic/agent/:agentNum/set/delay/:delay', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_delayParams,
    response: { 200: MimicModel.set_delayResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'one-way transit delay in msec',
      description: 'The minimum granularity is 10 msec.',
      operationId: 'set_delay',
    },
  })
  .put('/mimic/agent/:agentNum/set/drops/:drops', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_dropsParams,
    response: { 200: MimicModel.set_dropsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'drop rate (every N-th PDU)',
      description: '0 means no drops',
      operationId: 'set_drops',
    },
  })
  .put('/mimic/agent/:agentNum/set/host/:host', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_hostParams,
    response: { 200: MimicModel.set_hostResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'host address of the agent.',
      description:
        'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
      operationId: 'set_host',
    },
  })
  .put('/mimic/agent/:agentNum/set/inform_timeout/:inform_timeout', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_inform_timeoutParams,
    response: { 200: MimicModel.set_inform_timeoutResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'timeout in seconds for retransmitting INFORM PDUs',
      description:
        'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
      operationId: 'set_inform_timeout',
    },
  })
  .put('/mimic/agent/:agentNum/set/interface/:interface', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_interfaceParams,
    response: { 200: MimicModel.set_interfaceResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'network interface card for the agent',
      description: 'network interface card for the agent',
      operationId: 'set_interface',
    },
  })
  .put('/mimic/agent/:agentNum/set/mask/:mask', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_maskParams,
    response: { 200: MimicModel.set_maskResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'subnet mask of the agent.',
      description: 'subnet mask of the agent.',
      operationId: 'set_mask',
    },
  })
  .put('/mimic/agent/:agentNum/set/mibs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_mibsParams,
    body: MimicModel.set_mibsBody,
    response: { 200: MimicModel.set_mibsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'set of MIBs, simulations and scenarios',
      description: 'set of MIBs, simulations and scenarios',
      operationId: 'set_mibs',
    },
  })
  .put('/mimic/agent/:agentNum/set/oiddir/:oiddir', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_oiddirParams,
    response: { 200: MimicModel.set_oiddirResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'MIB directory of the agent.',
      description: 'MIB directory of the agent.',
      operationId: 'set_oiddir',
    },
  })
  .put('/mimic/agent/:agentNum/set/owner/:owner', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_ownerParams,
    response: { 200: MimicModel.set_ownerResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'owner of the agent',
      description: 'owner of the agent',
      operationId: 'set_owner',
    },
  })
  .put('/mimic/agent/:agentNum/set/pdusize/:pdusize', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_pdusizeParams,
    response: { 200: MimicModel.set_pdusizeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'maximum PDU size',
      description: 'The limit for this configurable is 65536',
      operationId: 'set_pdusize',
    },
  })
  .put('/mimic/agent/:agentNum/set/port/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_portParams,
    response: { 200: MimicModel.set_portResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'port number',
      description: 'port number',
      operationId: 'set_port',
    },
  })
  .put('/mimic/agent/:agentNum/set/privdir/:privdir', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_privdirParams,
    response: { 200: MimicModel.set_privdirResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'private directory of the agent.',
      description: 'private directory of the agent.',
      operationId: 'set_privdir',
    },
  })
  .put('/mimic/agent/:agentNum/set/protocol', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_protocolsParams,
    body: MimicModel.set_protocolsBody,
    response: { 200: MimicModel.set_protocolsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'protocols supported by agent as a comma-separated list',
      description: 'protocols supported by agent as a comma-separated list',
      operationId: 'set_protocols',
    },
  })
  .put('/mimic/agent/:agentNum/set/read/:read', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_read_communityParams,
    response: { 200: MimicModel.set_read_communityResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'read community string',
      description: 'read community string',
      operationId: 'set_read_community',
    },
  })
  .put('/mimic/agent/:agentNum/set/start/:start', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_starttimeParams,
    response: { 200: MimicModel.set_starttimeResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'relative start time',
      description: 'relative start time',
      operationId: 'set_starttime',
    },
  })
  .put('/mimic/agent/:agentNum/set/trace/:trace', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_traceParams,
    response: { 200: MimicModel.set_traceResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'SNMP PDU tracing',
      description: 'SNMP PDU tracing',
      operationId: 'set_trace',
    },
  })
  .put('/mimic/agent/:agentNum/set/validate/:validate', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_validateParams,
    response: { 200: MimicModel.set_validateResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'SNMP SET validation policy',
      description:
        'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access. A default value of 65535 does all validation checking.',
      operationId: 'set_validate',
    },
  })
  .put('/mimic/agent/:agentNum/set/write/:write', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_write_communityParams,
    response: { 200: MimicModel.set_write_communityResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'write community string',
      description: 'write community string',
      operationId: 'set_write_community',
    },
  })
  .put('/mimic/agent/:agentNum/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.startParams,
    response: { 200: MimicModel.startResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Start the current agent.',
      description:
        "For speed, this operation will complete asynchronously. A successful return from this command means the starting of the agent is in progress. If you need to rely on the agent to have completed startup, you should wait for it's state to become RUNNING.",
      operationId: 'start',
    },
  })
  .put('/mimic/agent/:agentNum/stop', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.stopParams,
    response: { 200: MimicModel.stopResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: "Show the agent's primary IP address",
      description: 'Agent primary IP address',
      operationId: 'stop',
    },
  })
  .put('/mimic/agent/:agentNum/store/copy/:otherAgent', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_copyParams,
    response: { 200: MimicModel.agent_store_copyResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'This command copies the variable store from the other agent to this agent.',
      description: 'This command copies the variable store from the other agent to this agent.',
      operationId: 'agent_store_copy',
    },
  })
  .get('/mimic/agent/:agentNum/store/exists/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_existsParams,
    response: { 200: MimicModel.agent_store_existsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary:
        'This command can be used as a predicate to ascertain the existence of a given variable.',
      description: 'It returns "1" if the variable exists, else "0".',
      operationId: 'agent_store_exists',
    },
  })
  .get('/mimic/agent/:agentNum/store/get/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_getParams,
    response: { 200: MimicModel.agent_store_getResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Fetches the value associated with a variable.',
      description: 'The value will be returned as a string (like all Tcl values).',
      operationId: 'agent_store_get',
    },
  })
  .get('/mimic/agent/:agentNum/store/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_listParams,
    response: { 200: MimicModel.agent_store_listResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'This command will return the list of variables in the said scope.',
      description:
        'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
      operationId: 'agent_store_list',
    },
  })
  .put('/mimic/agent/:agentNum/store/lreplace/:var/:index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_lreplaceParams,
    body: MimicModel.agent_store_lreplaceBody,
    response: { 200: MimicModel.agent_store_lreplaceResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      description:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      operationId: 'agent_store_lreplace',
    },
  })
  .get('/mimic/agent/:agentNum/store/persists/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_persistsParams,
    response: { 200: MimicModel.agent_store_persistsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary:
        'This command can be used as a predicate to ascertain the persistence of a given variable.',
      description: 'It returns "1" if the variable is persistent, else "0".',
      operationId: 'agent_store_persists',
    },
  })
  .put('/mimic/agent/:agentNum/store/set/:var/:persist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_setParams,
    body: MimicModel.agent_store_setBody,
    response: { 200: MimicModel.agent_store_setResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary:
        'These commands allow the creation of a new variable, or changing an existing value.',
      description:
        "The append sub-command will append the value to an existing variable, or create a new one. The set sub-command will overwrite an existing variable, or create a new one. The optional persist flag can be used to indicate if the variable is to be persistent as described above. By default a value of '0' will be implied for the persist flag. To avoid mistakes, for existing variables the persist flag can only be set. If you want to reset it, you first need to unset the variable.",
      operationId: 'agent_store_set',
    },
  })
  .put('/mimic/agent/:agentNum/store/unset/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.agent_store_unsetParams,
    response: { 200: MimicModel.agent_store_unsetResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Deletes a variable which is currently defined.',
      description: 'This will cleanup persistent variables if needed',
      operationId: 'agent_store_unset',
    },
  })
  .post('/mimic/agent/:agentNum/timer/script/add/:script/:interval/:arg', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.add_timer_scriptParams,
    response: { 200: MimicModel.add_timer_scriptResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      description:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      operationId: 'add_timer_script',
    },
  })
  .delete('/mimic/agent/:agentNum/timer/script/delete/:script/:interval/:arg', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.del_timer_scriptParams,
    response: { 200: MimicModel.del_timer_scriptResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Remove a timer script from the execution list.',
      description:
        'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
      operationId: 'del_timer_script',
    },
  })
  .get('/mimic/agent/:agentNum/timer/script/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.list_timer_scriptsParams,
    response: { 200: MimicModel.list_timer_scriptsResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'List the timer scripts currently running along with the their intervals.',
      description:
        'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
      operationId: 'list_timer_scripts',
    },
  })
  .post('/mimic/agent/:agentNum/trap/config/add/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.trap_config_addParams,
    response: { 200: MimicModel.trap_config_addResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Add a trap destination to the set of destinations.',
      description: 'Add a trap destination to the set of destinations.',
      operationId: 'trap_config_add',
    },
  })
  .delete('/mimic/agent/:agentNum/trap/config/delete/:IP/:port', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.trap_config_delParams,
    response: { 200: MimicModel.trap_config_delResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'Remove a trap destination from the set of destinations.',
      description: 'Remove a trap destination from the set of destinations.',
      operationId: 'trap_config_del',
    },
  })
  .get('/mimic/agent/:agentNum/trap/config/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.trap_config_listParams,
    response: { 200: MimicModel.trap_config_listResponse200, 400: t.Void() },
    detail: {
      tags: ['Agent'],
      summary: 'List the set of trap destinations for this agent instance.',
      description:
        'Each trap destination is identified with an IP address and a port number. The default port number is the standard SNMP trap port 162.',
      operationId: 'trap_config_list',
    },
  })
  .get('/mimic/agent/:agentNum/trap/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.trap_listParams,
    response: { 200: MimicModel.trap_listResponse200 },
    detail: {
      tags: ['Agent'],
      summary: 'List the outstanding asynchronous traps for this agent instance.',
      description: 'List the outstanding asynchronous traps for this agent instance.',
      operationId: 'trap_list',
    },
  })
  .post('/mimic/agent/:agentNum/value/add/:object/:instance', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.addParams,
    response: { 200: MimicModel.addResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Add an entry to a table.',
      description:
        'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
      operationId: 'add',
    },
  })
  .get('/mimic/agent/:agentNum/value/eval/:object/:instance', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.eval_valueParams,
    response: { 200: MimicModel.eval_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      description:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      operationId: 'eval_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/get/:object/:instance/:variable', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_valueParams,
    response: { 200: MimicModel.get_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Get a variable in the Value Space.',
      description: 'Get a variable in the Value Space.',
      operationId: 'get_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/info/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_infoParams,
    response: { 200: MimicModel.get_infoResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary:
        'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
      description:
        'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
      operationId: 'get_info',
    },
  })
  .get('/mimic/agent/:agentNum/value/instances/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_instancesParams,
    response: { 200: MimicModel.get_instancesResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Display the MIB object instances for the specified object.',
      description: 'This enables MIB browsing of the MIB on the current agent.',
      operationId: 'get_instances',
    },
  })
  .get('/mimic/agent/:agentNum/value/list/:OID', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_objectsParams,
    response: { 200: MimicModel.get_objectsResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Display the MIB objects below the current position',
      description:
        'This command is similar to the ls or dir operating system commands to list filesystem directories.',
      operationId: 'get_objects',
    },
  })
  .get('/mimic/agent/:agentNum/value/meval/:objInsArray', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.meval_valueParams,
    response: { 200: MimicModel.meval_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      description:
        'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
      operationId: 'meval_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/mget/:objInsVarArray', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.mget_valueParams,
    response: { 200: MimicModel.mget_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Get multiple variables in the Value Space.',
      description:
        'This is a performance optimization of the mimic value get command, to be used when many variables are requested.',
      operationId: 'mget_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/mib/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_mibParams,
    response: { 200: MimicModel.get_mibResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Return the MIB that defines the specified object.',
      description:
        'This will only return a MIB name if the object is unmistakeably defined in a MIB.',
      operationId: 'get_mib',
    },
  })
  .put('/mimic/agent/:agentNum/value/mset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.mset_valueParams,
    body: MimicModel.mset_valueBody,
    response: { 200: MimicModel.mset_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Set multiple variables in the Value Space.',
      description:
        'This is a performance optimization of the mimic value set command, to be used when many variables are to be set.',
      operationId: 'mset_value',
    },
  })
  .put('/mimic/agent/:agentNum/value/munset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.munset_valueParams,
    body: MimicModel.munset_valueBody,
    response: { 200: MimicModel.munset_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Unset multiple variables in the Value Space',
      description:
        'This is a performance optimization of the mimic value unset command, to be used when many variables are to be unset.',
      operationId: 'munset_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/name/:OID', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_nameParams,
    response: { 200: MimicModel.get_nameResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Return the symbolic name of the specified object identifier.',
      description: 'Return the symbolic name of the specified object identifier.',
      operationId: 'get_name',
    },
  })
  .get('/mimic/agent/:agentNum/value/oid/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_oidParams,
    response: { 200: MimicModel.get_oidResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Return the numeric OID of the specified object.',
      description: 'Return the numeric OID of the specified object.',
      operationId: 'get_oid',
    },
  })
  .delete('/mimic/agent/:agentNum/value/remove/:object/:instance', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.removeParams,
    response: { 200: MimicModel.removeResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Remove an entry from a table.',
      description:
        'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
      operationId: 'remove',
    },
  })
  .put('/mimic/agent/:agentNum/value/set/:object/:instance/:variable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_valueParams,
    body: MimicModel.set_valueBody,
    response: { 200: MimicModel.set_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Set a variable in the Value Space.',
      description:
        'NOTE to set a binary string value, specify a string starting with \\\\x followed by pairs of hexadecimal digits, eg. "\\\\x 01 23 45". This command also assigns SNMP PDU action scripts for GET* and SET requests on a MIB object. The instance parameter must be 0. The following variables enable actions, g - The specified TCL script will be run on GET or GETNEXT requests. It has to exist under the simulation directory. s - The specified script will be run on SET requests. It has to exist under the simulation directory. This command also controls advanced trap generation functionality. The following variables control trap generation r, tu, c - These variables together represent the rate settings for the trap. r and tu is the actual per second rate and c represents the total duration in seconds for which the trap is sent. As soon as the c variable is set, the trap generation begins, for this reason it should be the last variable set for a particular trap. The following variables have to be set before setting the c variable to modify the behavior of the generated trap(s). OBJECT - An object name when used as a variable is looked up during the trap send and the value of that variable is included in the PDU. OBJECT.i - This type of variable will be used to assign an optional instance for the specified object in the traps varbind. The value of this variable identifies the index. e.g. The commands below will send ifIndex.2 with a value of 5 in the linkUp trap PDU. i - This variable is used to specify any extra version specific information to the trap generation code. Here is what it can be used to represent for various SNMP versions SNMPv1 - [community_string][,[enterprise][,agent_addr]] SNMPv2c - community_string SNMPv2 - source_party,destination_party,context SNMPv3 - user_name,context v - This variable lets the user override the version of the PDU being generated. The possible values are - "1", "2c", "2" and "3". o - This variable is used for traps that need extra variables to be added to the PDU along with the ones defined in the MIB as its variables. This lets the user force extra objects (along with instances if needed). All variables to be sent need to be assigned to the o variable. O - To omit any variables which are defined in the MIB you can use the O (capital o) variable. This needs to be set to the list of OIDs of the variable bindings in the order defined in the MIB. ip - The variable ip is used for generating the trap from the N-th IP alias address. a - This variable associates an action script to the trap or INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. It will be executed before each instance of the trap is sent out. I - This optional variable controls the generation of INFORM PDUs. An INFORM is sent only if the variable is non-zero, else a TRAP is generated. R, T, E - This variable associates an action script to the INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. The action script associated with the R variable will be executed on receiving a INFORM RESPONSE, the one associated with the T variable on a timeout (ie. no response), the one associated with the E variable on a report PDU. eid.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine id for the destination specified by IP-ADDRESS and optionally by PORT. eb.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine boots. et.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine time.',
      operationId: 'set_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/split/:OID', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.split_oidParams,
    response: { 200: MimicModel.split_oidResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Split the numerical OID into the object OID and instance OID.',
      description:
        'This is useful if you have an OID which is a combination of object and instance.',
      operationId: 'split_oid',
    },
  })
  .get('/mimic/agent/:agentNum/value/state/get/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_stateParams,
    response: { 200: MimicModel.get_stateResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Get the state of a MIB object object.',
      description:
        'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
      operationId: 'get_state',
    },
  })
  .put('/mimic/agent/:agentNum/value/state/set/:object/:state', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.set_stateParams,
    response: { 200: MimicModel.set_stateResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Set the state of a MIB object object',
      description:
        'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
      operationId: 'set_state',
    },
  })
  .put('/mimic/agent/:agentNum/value/unset/:object/:instance/:variable', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.unset_valueParams,
    response: { 200: MimicModel.unset_valueResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary: 'Unset a variable in the Value Space in order to free its memory.',
      description: 'Only variables that have previously been set can be unset.',
      operationId: 'unset_value',
    },
  })
  .get('/mimic/agent/:agentNum/value/variables/:object/:instance', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.get_variablesParams,
    response: { 200: MimicModel.get_variablesResponse200, 400: t.Void() },
    detail: {
      tags: ['Valuespace'],
      summary:
        'Display the variables for the specified instance instance for the specified MIB object object',
      description: 'This enables variable browsing of the MIB on the current agent.',
      operationId: 'get_variables',
    },
  })
  .put('/mimic/clear/:firstAgentNum/:lastAgentNum', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.cfg_newParams,
    response: { 200: MimicModel.cfg_newResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Clear the lab configuration.',
      description: 'Clear the lab configuration.',
      operationId: 'cfg_new',
    },
  })
  .get('/mimic/get/active_data_list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_active_data_listResponse200 },
    detail: {
      tags: ['Daemon'],
      summary:
        'The list of {agentnum {statistics}} for agents that are currently active and whose statistics have changed since the last invocation of this command.',
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_active_data_list',
    },
  })
  .get('/mimic/get/active_list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_active_listResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The list of {agentnum} that are currently active (running or paused).',
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_active_list',
    },
  })
  .get('/mimic/get/cfgfile', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_cfgfileResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The currently loaded lab configuration file for the particular user.',
      description:
        'In the case of multi-user access this command returns a different configuration file loaded for each user.',
      operationId: 'get_cfgfile',
    },
  })
  .get('/mimic/get/cfgfile_changed', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_cfg_file_changedResponse200 },
    detail: {
      tags: ['Daemon'],
      summary:
        'This predicate indicates if the currently loaded agent configuration file has changed.',
      description:
        'Whether the loaded agent configuration file has changed since the last time this predicate was queried. This allows for a client to detect agent configuration changes and to synchronize those changes from the MIMIC daemon.',
      operationId: 'get_cfg_file_changed',
    },
  })
  .get('/mimic/get/changed_config_list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_changed_config_listResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The list of {agentnum} for which a configurable parameter changed.',
      description:
        'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
      operationId: 'get_changed_config_list',
    },
  })
  .get('/mimic/get/changed_state_list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_changed_state_listResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The list of {agentnum state} for which the state changed.',
      description:
        'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
      operationId: 'get_changed_state_list',
    },
  })
  .get('/mimic/get/clients', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_clientsResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The number of clients currently connected to the daemon.',
      description: 'The number of clients currently connected to the daemon.',
      operationId: 'get_clients',
    },
  })
  .get('/mimic/get/configured_list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_configured_listResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The list of {agentnum} that are currently configured.',
      description: 'This list is guaranteed to be sorted into increasing order.',
      operationId: 'get_configured_list',
    },
  })
  .get('/mimic/get/interfaces', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_interfacesResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The set of network interfaces that can be used for simulations.',
      description: 'The set of network interfaces that can be used for simulations.',
      operationId: 'get_interfaces',
    },
  })
  .get('/mimic/get/last', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_lastResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The last configured agent instance.',
      description: 'The last configured agent instance.',
      operationId: 'get_last',
    },
  })
  .get('/mimic/get/log', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_logResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The current log file for the Simulator.',
      description: 'The current log file for the Simulator.',
      operationId: 'get_log',
    },
  })
  .get('/mimic/get/max', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_maxResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The maximum number of agent instances.',
      description: 'The maximum number of agent instances.',
      operationId: 'get_max',
    },
  })
  .get('/mimic/get/netaddr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_netaddrResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The network address of the host where the MIMIC simulator is running.',
      description: 'The network address of the host where the MIMIC simulator is running.',
      operationId: 'get_netaddr',
    },
  })
  .get('/mimic/get/netdev', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_netdevResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The default network device to be used for agent addresses.',
      description:
        'The default network device to be used for agent addresses if the interface is not explicitly specified for an agent.',
      operationId: 'get_netdev',
    },
  })
  .get('/mimic/get/product', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_productResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The product number that is licensed.',
      description: 'The product number that is licensed.',
      operationId: 'get_product',
    },
  })
  .get('/mimic/get/protocols', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_daemon_protocolsResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The set of protocols supported by the Simulator.',
      description: 'The set of protocols supported by the Simulator.',
      operationId: 'get_daemon_protocols',
    },
  })
  .get('/mimic/get/return', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_returnResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The return mode.',
      description:
        'The OpenAPI daemon operates in two modes, nocatch, where error returns from MIMIC operations return error; or catch, where the TCL catch semantics are used (these are similar to C++ exceptions)',
      operationId: 'get_return',
    },
  })
  .get('/mimic/get/version', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.get_versionResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The version of the MIMIC command interface.',
      description: 'The version of the MIMIC command interface.',
      operationId: 'get_version',
    },
  })
  .put('/mimic/load/:cfgFile/:firstAgentNum/:lastAgentNum/:startAgentNum', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.cfg_loadParams,
    response: { 200: MimicModel.cfg_loadResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Load the lab configuration file file.',
      description:
        'Load agents in cfgFile from firstAgentNum to lastAgentNum on startAgentNum of current configuration',
      operationId: 'cfg_load',
    },
  })
  .get('/mimic/mget/:infoArray', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.mget_infoParams,
    response: { 200: MimicModel.mget_infoResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary:
        'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
      description:
        'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
      operationId: 'mget_info',
    },
  })
  .get('/mimic/protocol/msg/coap/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_coap_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['COAP'],
      summary: 'Show the COAP statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_coap_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/dhcp/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_dhcp_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['DHCP'],
      summary: 'Show the DHCP statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_dhcp_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/ipmi/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_ipmi_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['IPMI'],
      summary: 'Show the IPMI statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_ipmi_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/mqtt/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_mqtt_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['MQTT'],
      summary: 'Show the MQTT statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_mqtt_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/netflow/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_netflow_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['NETFLOW'],
      summary: 'Show the NETFLOW statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_netflow_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/proxy/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_proxy_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['PROXY'],
      summary: 'Show the PROXY statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_proxy_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/sflow/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_sflow_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['SFLOW'],
      summary: 'Show the SFLOW statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_sflow_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/snmptcp/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_snmptcp_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['SNMPTCP'],
      summary: 'Show the SNMPTCP statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_snmptcp_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/ssh/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_ssh_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['SSH'],
      summary: 'Show the SSH statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_ssh_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/syslog/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_syslog_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['SYSLOG'],
      summary: 'Show the SYSLOG statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_syslog_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/telnet/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_telnet_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['TELNET'],
      summary: 'Show the TELNET statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_telnet_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/tftp/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_tftp_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['TFTP'],
      summary: 'Show the TFTP statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_tftp_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/tod/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_tod_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['TOD'],
      summary: 'Show the TOD statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_tod_get_stats_hdr',
    },
  })
  .get('/mimic/protocol/msg/web/get/stats_hdr', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.protocol_web_get_stats_hdrResponse200, 400: t.Void() },
    detail: {
      tags: ['WEB'],
      summary: 'Show the WEB statistics headers',
      description: 'The headers of statistics fields',
      operationId: 'protocol_web_get_stats_hdr',
    },
  })
  .put('/mimic/save', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.cfg_saveResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Save the lab configuration.',
      description: 'Save the lab configuration.',
      operationId: 'cfg_save',
    },
  })
  .put('/mimic/saveas/:cfgFile/:firstAgentNum/:lastAgentNum', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.cfg_saveasParams,
    response: { 200: MimicModel.cfg_saveasResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Save the lab configuration in file.',
      description: 'Save the lab configuration in file.',
      operationId: 'cfg_saveas',
    },
  })
  .put('/mimic/set/log', ({ body }) => { throw new Error('Not implemented') }, {
    body: MimicModel.set_logBody,
    response: { 200: MimicModel.set_logResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The current log file for the Simulator.',
      description: 'The current log file for the Simulator.',
      operationId: 'set_log',
    },
  })
  .put('/mimic/set/netdev', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.set_netdevResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'The network address of the host where the MIMIC simulator is running.',
      description: 'The network address of the host where the MIMIC simulator is running.',
      operationId: 'set_netdev',
    },
  })
  .put('/mimic/set/persistent', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.store_saveResponse200 },
    detail: {
      tags: ['Daemon'],
      summary:
        'This operation flushes all global objects which need to be made persistent to disk.',
      description:
        'The MIMIC daemon caches persistent objects and their changes, and writes them to disk at program termination. If it were to crash, these changes would be lost. This operation allows to checkpoint the cache, ie. write changes to persistent objects to disk. To save the lab configuration with per-agent persistent information the mimic save operation needs to be used.',
      operationId: 'store_save',
    },
  })
  .put('/mimic/start', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.start_all_agentsResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Start MIMIC.',
      description: 'Start MIMIC.',
      operationId: 'start_all_agents',
    },
  })
  .put('/mimic/stop', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.stop_all_agentsResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Stop MIMIC.',
      description: 'Stop MIMIC.',
      operationId: 'stop_all_agents',
    },
  })
  .get('/mimic/store/exists/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_existsParams,
    response: { 200: MimicModel.store_existsResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary:
        'This command can be used as a predicate to ascertain the existence of a given variable.',
      description: 'It returns "1" if the variable exists, else "0".',
      operationId: 'store_exists',
    },
  })
  .get('/mimic/store/get/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_getParams,
    response: { 200: MimicModel.store_getResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'Fetches the value associated with a variable.',
      description: 'The value will be returned as a string (like all Tcl values).',
      operationId: 'store_get',
    },
  })
  .get('/mimic/store/list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.store_listResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'This command will return the list of variables in the said scope.',
      description:
        'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
      operationId: 'store_list',
    },
  })
  .put('/mimic/store/lreplace/:var/:index', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_lreplaceParams,
    body: MimicModel.store_lreplaceBody,
    response: { 200: MimicModel.store_lreplaceResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      description:
        'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
      operationId: 'store_lreplace',
    },
  })
  .get('/mimic/store/persists/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_persistsParams,
    response: { 200: MimicModel.store_persistsResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary:
        'This command can be used as a predicate to ascertain the persistence of a given variable.',
      description: 'It returns "1" if the variable is persistent, else "0".',
      operationId: 'store_persists',
    },
  })
  .put('/mimic/store/set/:var/:persist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_setParams,
    body: MimicModel.store_setBody,
    response: { 200: MimicModel.store_setResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'Set the variable store for the global storage',
      description: 'Persist 1 means persistent , 0 means non-persistent',
      operationId: 'store_set',
    },
  })
  .put('/mimic/store/unset/:var', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.store_unsetParams,
    response: { 200: MimicModel.store_unsetResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'Deletes a variable which is currently defined.',
      description: 'This will cleanup persistent variables if needed',
      operationId: 'store_unset',
    },
  })
  .put('/mimic/terminate', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.terminateResponse200 },
    detail: {
      tags: ['Daemon'],
      summary: 'Terminate the MIMIC daemon.',
      description: 'Terminate the MIMIC daemon.',
      operationId: 'terminate',
    },
  })
  .post('/mimic/timer/script/add/:script/:interval/:arg', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.add_daemon_timer_scriptParams,
    response: { 200: MimicModel.add_daemon_timer_scriptResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      description:
        'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
      operationId: 'add_daemon_timer_script',
    },
  })
  .delete('/mimic/timer/script/delete/:script/:interval/:arg', ({ params }) => { throw new Error('Not implemented') }, {
    params: MimicModel.del_daemon_timer_scriptParams,
    response: { 200: MimicModel.del_daemon_timer_scriptResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'Remove a timer script from the execution list.',
      description:
        'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
      operationId: 'del_daemon_timer_script',
    },
  })
  .get('/mimic/timer/script/list', () => { throw new Error('Not implemented') }, {
    response: { 200: MimicModel.list_daemon_timer_scriptsResponse200, 400: t.Void() },
    detail: {
      tags: ['Daemon'],
      summary: 'List the timer scripts currently running along with the their intervals.',
      description:
        'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
      operationId: 'list_daemon_timer_scripts',
    },
  })
