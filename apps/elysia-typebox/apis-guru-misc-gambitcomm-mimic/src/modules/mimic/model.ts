import { t, type UnwrapSchema } from 'elysia'
import {
  AccessEntrySchema,
  AgentStateSchema,
  IPAliasSchema,
  IPSourceSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../../components/schemas'

export const MimicModel = {
  access_addParams: t.Object({ user: t.String(), agents: t.String(), mask: t.String() }),
  access_addResponse200: t.String(),
  access_delParams: t.Object({ user: t.String() }),
  access_delResponse200: t.String(),
  access_get_acldbResponse200: t.String(),
  access_get_admindirResponse200: t.String(),
  access_get_adminuserResponse200: t.String(),
  access_get_enabledResponse200: t.String(),
  access_listResponse200: t.Array(AccessEntrySchema),
  access_loadParams: t.Object({ filename: t.String() }),
  access_loadResponse200: t.Array(t.String()),
  access_saveParams: t.Object({ filename: t.String() }),
  access_saveResponse200: t.Array(t.String()),
  access_set_acldbParams: t.Object({ databaseName: t.String() }),
  access_set_acldbResponse200: t.String(),
  access_set_enabledParams: t.Object({ enabledOrNot: t.String() }),
  access_set_enabledResponse200: t.String(),
  newModuleParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
  }),
  newModuleBody: t.Array(TripletSchema, { description: 'Triplet array' }),
  newModuleResponse200: t.String(),
  from_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  from_addResponse200: t.String(),
  from_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  from_delResponse200: t.String(),
  from_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  from_listResponse200: t.Array(IPSourceSchema),
  get_changedParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_changedResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_config_changedParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_config_changedResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_delayParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_delayResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_dropsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_dropsResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_hostParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
  }),
  get_hostResponse200: t.String(),
  get_inform_timeoutParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_inform_timeoutResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_interfaceParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
  }),
  get_interfaceResponse200: t.String(),
  get_maskParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
  }),
  get_maskResponse200: t.String(),
  get_mibsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_mibsResponse200: t.Array(TripletSchema),
  get_number_startsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_number_startsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_oiddirParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_oiddirResponse200: t.String(),
  get_ownerParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_ownerResponse200: t.String(),
  get_pdusizeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_pdusizeResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_portParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_portResponse200: t.String(),
  get_privdirParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_privdirResponse200: t.String(),
  get_protocolsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_protocolsResponse200: t.Array(t.String()),
  get_read_communityParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_read_communityResponse200: t.String(),
  get_scenParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_scenResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_simParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_simResponse200: t.String(),
  get_starttimeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_starttimeResponse200: t.String(),
  get_agent_stateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_agent_stateResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_state_changedParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_state_changedResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_traceResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_validateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_validateResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  get_write_communityParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  get_write_communityResponse200: t.String(),
  haltParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  haltResponse200: t.String(),
  add_ipaliasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    mask: t.String(),
    interface: t.String(),
  }),
  add_ipaliasResponse200: t.String(),
  del_ipaliasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  del_ipaliasResponse200: t.String(),
  list_ipaliasesParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  list_ipaliasesResponse200: t.Array(IPAliasSchema),
  start_ipaliasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  start_ipaliasResponse200: t.String(),
  status_ipaliasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  status_ipaliasResponse200: t.String(),
  stop_ipaliasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  stop_ipaliasResponse200: t.String(),
  pause_nowParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  pause_nowResponse200: t.String(),
  protocol_coap_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_coap_get_argsResponse200: t.Object({}),
  protocol_coap_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_coap_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_coap_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_coap_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_coap_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_coap_set_configResponse200: t.String(),
  protocol_coap_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_coap_set_traceResponse200: t.String(),
  protocol_dhcp_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_dhcp_get_argsResponse200: t.Object({}),
  protocol_dhcp_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_dhcp_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_dhcp_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_dhcp_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_dhcp_paramsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_dhcp_paramsResponse200: t.Array(t.Object({})),
  protocol_dhcp_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_dhcp_set_configResponse200: t.String(),
  protocol_dhcp_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_dhcp_set_traceResponse200: t.String(),
  protocol_ipmi_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ipmi_get_argsResponse200: t.Object({}),
  protocol_ipmi_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ipmi_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ipmi_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_ipmi_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ipmi_get_attrParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
  }),
  protocol_ipmi_get_attrResponse200: t.String(),
  protocol_ipmi_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_ipmi_set_configResponse200: t.String(),
  protocol_ipmi_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_ipmi_set_traceResponse200: t.String(),
  protocol_ipmi_set_attrParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
    value: t.String(),
  }),
  protocol_ipmi_set_attrResponse200: t.String(),
  protocol_mqtt_client_get_protstateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_get_protstateResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_get_stateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_get_stateResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_message_cardParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_message_cardResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_message_getParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    msgNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
  }),
  protocol_mqtt_client_message_getResponse200: t.Array(t.String()),
  protocol_mqtt_client_message_setParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    msgNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
    value: t.String(),
  }),
  protocol_mqtt_client_message_setResponse200: t.Array(t.String()),
  protocol_mqtt_client_resubscribeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    subNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_resubscribeResponse200: t.String(),
  protocol_mqtt_client_runtime_abortParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_runtime_abortResponse200: t.Array(t.String()),
  protocol_mqtt_client_runtime_connectParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_runtime_connectResponse200: t.Array(t.String()),
  protocol_mqtt_client_runtime_disconnectParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_runtime_disconnectResponse200: t.Array(t.String()),
  protocol_mqtt_client_set_brokerParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    brokerAddr: t.String(),
  }),
  protocol_mqtt_client_set_brokerResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_cleansessionParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    cleanOrNot: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_set_cleansessionResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_clientidParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    clientID: t.String(),
  }),
  protocol_mqtt_client_set_clientidResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_keepaliveParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    aliveTime: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_set_keepaliveResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_on_disconnectParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    action: t.String(),
  }),
  protocol_mqtt_client_set_on_disconnectResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_passwordParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    password: t.String(),
  }),
  protocol_mqtt_client_set_passwordResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_portParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.String(),
  }),
  protocol_mqtt_client_set_portResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_usernameParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    username: t.String(),
  }),
  protocol_mqtt_client_set_usernameResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_willmsgParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    msg: t.String(),
  }),
  protocol_mqtt_client_set_willmsgResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_willqosParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    qos: t.String(),
  }),
  protocol_mqtt_client_set_willqosResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_willretainParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    retain: t.String(),
  }),
  protocol_mqtt_client_set_willretainResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_set_willtopicParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    topic: t.String(),
  }),
  protocol_mqtt_client_set_willtopicResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_subscribe_cardParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_subscribe_cardResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_client_subscribe_getParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    subNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
  }),
  protocol_mqtt_client_subscribe_getResponse200: t.Array(t.String()),
  protocol_mqtt_client_subscribe_setParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    subNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
    value: t.String(),
  }),
  protocol_mqtt_client_subscribe_setResponse200: t.Array(t.String()),
  protocol_mqtt_client_unsubscribeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    subNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_client_unsubscribeResponse200: t.String(),
  protocol_mqtt_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_get_argsResponse200: t.Object({}),
  protocol_mqtt_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_mqtt_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_mqtt_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_mqtt_set_configResponse200: t.String(),
  protocol_mqtt_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_mqtt_set_traceResponse200: t.String(),
  protocol_netflow_change_dfsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_change_dfsResponse200: t.String(),
  protocol_netflow_change_tfsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_change_tfsResponse200: t.String(),
  protocol_netflow_change_attrParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    'flowset-uid': t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    'field-num': t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
    value: t.String(),
  }),
  protocol_netflow_change_attrResponse200: t.String(),
  protocol_netflow_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_listResponse200: t.Array(t.Object({})),
  protocol_netflow_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_get_argsResponse200: t.Object({}),
  protocol_netflow_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_netflow_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_haltParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_haltResponse200: t.String(),
  protocol_netflow_reloadParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_reloadResponse200: t.String(),
  protocol_netflow_resumeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_netflow_resumeResponse200: t.String(),
  protocol_netflow_set_collectorParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    collectorIP: t.String(),
  }),
  protocol_netflow_set_collectorResponse200: t.String(),
  protocol_netflow_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_netflow_set_configResponse200: t.String(),
  protocol_netflow_set_fileNameParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    fileName: t.String(),
  }),
  protocol_netflow_set_fileNameResponse200: t.String(),
  protocol_netflow_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_netflow_set_traceResponse200: t.String(),
  protocol_proxy_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_get_argsResponse200: t.Object({}),
  protocol_proxy_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_proxy_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    target: t.String(),
    targetPort: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_addResponse200: t.String(),
  protocol_proxy_port_isstartedParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_isstartedResponse200: t.String(),
  protocol_proxy_port_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_listResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_proxy_port_removeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_removeResponse200: t.String(),
  protocol_proxy_port_startParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_startResponse200: t.String(),
  protocol_proxy_port_stopParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_proxy_port_stopResponse200: t.String(),
  protocol_proxy_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_proxy_set_configResponse200: t.String(),
  protocol_proxy_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_proxy_set_traceResponse200: t.String(),
  protocol_sflow_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_get_argsResponse200: t.Object({}),
  protocol_sflow_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_sflow_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_haltParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_haltResponse200: t.String(),
  protocol_sflow_reloadParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_reloadResponse200: t.String(),
  protocol_sflow_resumeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_sflow_resumeResponse200: t.String(),
  protocol_sflow_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_sflow_set_configResponse200: t.String(),
  protocol_sflow_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_sflow_set_traceResponse200: t.String(),
  protocol_snmptcp_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_get_argsResponse200: t.Object({}),
  protocol_snmptcp_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_snmptcp_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_ipalias_disableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_ipalias_disableResponse200: t.String(),
  protocol_snmptcp_ipalias_enableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_ipalias_enableResponse200: t.String(),
  protocol_snmptcp_ipalias_isenabledParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_ipalias_isenabledResponse200: t.String(),
  protocol_snmptcp_ipalias_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmptcp_ipalias_listResponse200: t.Array(IPAliasSchema),
  protocol_snmptcp_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_snmptcp_set_configResponse200: t.String(),
  protocol_snmptcp_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_snmptcp_set_traceResponse200: t.String(),
  protocol_snmpv3_access_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupName: t.String(),
    prefix: t.String(),
    securityModel: t.String(),
    securityLevel: t.String(),
    contextMatch: t.String(),
    readView: t.String(),
    writeView: t.String(),
    notifyView: t.String(),
  }),
  protocol_snmpv3_access_addResponse200: t.String(),
  protocol_snmpv3_access_clearParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_access_clearResponse200: t.String(),
  protocol_snmpv3_access_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    accessName: t.String(),
  }),
  protocol_snmpv3_access_delResponse200: t.String(),
  protocol_snmpv3_access_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_access_listResponse200: t.Array(t.String()),
  protocol_snmpv3_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_get_context_engineidParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_get_context_engineidResponse200: t.String(),
  protocol_snmpv3_get_enginebootsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_get_enginebootsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  protocol_snmpv3_get_engineidParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_get_engineidResponse200: t.String(),
  protocol_snmpv3_get_enginetimeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_get_enginetimeResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  protocol_snmpv3_group_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupName: t.String(),
    securityModel: t.String(),
    securityName: t.String(),
  }),
  protocol_snmpv3_group_addResponse200: t.String(),
  protocol_snmpv3_group_clearParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_group_clearResponse200: t.String(),
  protocol_snmpv3_group_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupName: t.String(),
  }),
  protocol_snmpv3_group_delResponse200: t.String(),
  protocol_snmpv3_group_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_group_listResponse200: t.Array(t.String()),
  protocol_snmpv3_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    parameter: t.String(),
    value: t.String(),
  }),
  protocol_snmpv3_set_configResponse200: t.String(),
  protocol_snmpv3_user_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    userName: t.String(),
    securityName: t.String(),
    authProtocol: t.String(),
    authKey: t.String(),
    privProtocol: t.String(),
    privKey: t.String(),
  }),
  protocol_snmpv3_user_addResponse200: t.String(),
  protocol_snmpv3_user_clearParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_user_clearResponse200: t.String(),
  protocol_snmpv3_user_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    userName: t.String(),
  }),
  protocol_snmpv3_user_delResponse200: t.String(),
  protocol_snmpv3_user_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_user_listResponse200: t.Array(t.String()),
  protocol_snmpv3_usm_saveParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_usm_saveResponse200: t.Array(t.String()),
  protocol_snmpv3_usm_saveasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    filename: t.String(),
  }),
  protocol_snmpv3_usm_saveasResponse200: t.Array(t.String()),
  protocol_snmpv3_vacm_saveParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_vacm_saveResponse200: t.Array(t.String()),
  protocol_snmpv3_vacm_saveasParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    filename: t.String(),
  }),
  protocol_snmpv3_vacm_saveasResponse200: t.Array(t.String()),
  protocol_snmpv3_view_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    viewName: t.String(),
    viewType: t.String(),
    subtree: t.String(),
    mask: t.String(),
  }),
  protocol_snmpv3_view_addResponse200: t.String(),
  protocol_snmpv3_view_clearParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_view_clearResponse200: t.String(),
  protocol_snmpv3_view_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    viewName: t.String(),
  }),
  protocol_snmpv3_view_delResponse200: t.String(),
  protocol_snmpv3_view_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_snmpv3_view_listResponse200: t.Array(t.String()),
  protocol_ssh_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_get_argsResponse200: t.Object({}),
  protocol_ssh_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_ssh_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_ipalias_disableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_ipalias_disableResponse200: t.String(),
  protocol_ssh_ipalias_enableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_ipalias_enableResponse200: t.String(),
  protocol_ssh_ipalias_isenabledParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_ipalias_isenabledResponse200: t.String(),
  protocol_ssh_ipalias_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_ssh_ipalias_listResponse200: t.Array(IPAliasSchema),
  protocol_ssh_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_ssh_set_configResponse200: t.String(),
  protocol_ssh_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_ssh_set_traceResponse200: t.String(),
  protocol_syslog_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_syslog_get_argsResponse200: t.Object({}),
  protocol_syslog_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_syslog_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_syslog_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_syslog_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_syslog_get_attrParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
  }),
  protocol_syslog_get_attrResponse200: t.String(),
  protocol_syslog_sendParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pri: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_syslog_sendResponse200: t.String(),
  protocol_syslog_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_syslog_set_configResponse200: t.String(),
  protocol_syslog_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_syslog_set_traceResponse200: t.String(),
  protocol_syslog_set_attrParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    attr: t.String(),
    value: t.String(),
  }),
  protocol_syslog_set_attrResponse200: t.String(),
  protocol_telnet_connection_logonParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connectionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    user: t.String(),
    password: t.String(),
  }),
  protocol_telnet_connection_logonResponse200: t.Array(t.String()),
  protocol_telnet_connection_requestParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connectionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    command: t.String(),
  }),
  protocol_telnet_connection_requestResponse200: t.Array(t.String()),
  protocol_telnet_connection_signalParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connectionID: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    signalName: t.String(),
  }),
  protocol_telnet_connection_signalResponse200: t.Array(t.String()),
  protocol_telnet_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_get_argsResponse200: t.Object({}),
  protocol_telnet_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_telnet_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_ipalias_disableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_ipalias_disableResponse200: t.String(),
  protocol_telnet_ipalias_enableParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_ipalias_enableResponse200: t.String(),
  protocol_telnet_ipalias_isenabledParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ipaddress: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_ipalias_isenabledResponse200: t.String(),
  protocol_telnet_ipalias_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_ipalias_listResponse200: t.Array(IPAliasSchema),
  protocol_telnet_server_get_connectionsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_connectionsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_telnet_server_get_keymapParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_keymapResponse200: t.Array(t.String()),
  protocol_telnet_server_get_rulesdbParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_rulesdbResponse200: t.Array(t.String()),
  protocol_telnet_server_get_stateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_stateResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_telnet_server_get_userdbParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_userdbResponse200: t.Array(t.String()),
  protocol_telnet_server_get_usersParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_telnet_server_get_usersResponse200: t.Array(TelnetUserSchema),
  protocol_telnet_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_telnet_set_configResponse200: t.String(),
  protocol_telnet_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_telnet_set_traceResponse200: t.String(),
  protocol_tftp_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tftp_get_argsResponse200: t.Object({}),
  protocol_tftp_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tftp_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tftp_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_tftp_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tftp_session_readParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    srcfile: t.String(),
  }),
  protocol_tftp_session_readResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_tftp_session_writeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    srcfile: t.String(),
  }),
  protocol_tftp_session_writeResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_tftp_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_tftp_set_configResponse200: t.String(),
  protocol_tftp_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_tftp_set_traceResponse200: t.String(),
  protocol_tftp_session_get_parameterParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sessionID: t.String(),
    parameter: t.String(),
  }),
  protocol_tftp_session_get_parameterResponse200: t.String(),
  protocol_tftp_session_set_parameterParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sessionID: t.String(),
    parameter: t.String(),
    value: t.String(),
  }),
  protocol_tftp_session_set_parameterResponse200: t.String(),
  protocol_tftp_session_startParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sessionID: t.String(),
  }),
  protocol_tftp_session_startResponse200: t.String(),
  protocol_tftp_session_statusParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sessionID: t.String(),
  }),
  protocol_tftp_session_statusResponse200: t.String(),
  protocol_tftp_session_stopParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sessionID: t.String(),
  }),
  protocol_tftp_session_stopResponse200: t.String(),
  protocol_tod_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tod_get_argsResponse200: t.Object({}),
  protocol_tod_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tod_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tod_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_tod_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tod_gettimeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    serverAddr: t.String(),
    portNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    scriptName: t.String(),
    timeSec: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    numRetries: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_tod_gettimeResponse200: t.Array(t.String()),
  protocol_tod_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_tod_set_configResponse200: t.String(),
  protocol_tod_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_tod_set_traceResponse200: t.String(),
  protocol_web_get_argsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_get_argsResponse200: t.Object({}),
  protocol_web_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_get_statisticsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_get_statisticsResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  protocol_web_get_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_addResponse200: t.String(),
  protocol_web_port_existsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_existsResponse200: t.Array(t.String()),
  protocol_web_port_removeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_removeResponse200: t.String(),
  protocol_web_port_setParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    protocol: t.String(),
    version: t.String(),
  }),
  protocol_web_port_setResponse200: t.String(),
  protocol_web_port_startParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_startResponse200: t.String(),
  protocol_web_port_stopParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  protocol_web_port_stopResponse200: t.String(),
  protocol_web_set_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    argument: t.String(),
    value: t.String(),
  }),
  protocol_web_set_configResponse200: t.String(),
  protocol_web_set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    enableOrNot: t.String(),
  }),
  protocol_web_set_traceResponse200: t.String(),
  protocol_get_configParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    prot: t.String(),
  }),
  protocol_get_configResponse200: t.Object({}),
  reloadParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  reloadResponse200: t.String(),
  agent_removeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  agent_removeResponse200: t.String(),
  resumeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  resumeResponse200: t.String(),
  saveParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  saveResponse200: t.String(),
  set_delayParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    delay: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_delayResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  set_dropsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    drops: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_dropsResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  set_hostParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
    host: t.String(),
  }),
  set_hostResponse200: t.String(),
  set_inform_timeoutParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    inform_timeout: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_inform_timeoutResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  set_interfaceParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
    interface: t.String(),
  }),
  set_interfaceResponse200: t.String(),
  set_maskParams: t.Object({
    agentNum: t.Integer({ format: 'string', maximum: 9007199254740991 }),
    mask: t.String(),
  }),
  set_maskResponse200: t.String(),
  set_mibsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_mibsBody: t.Array(TripletSchema, { description: 'Triplet array' }),
  set_mibsResponse200: t.String(),
  set_oiddirParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    oiddir: t.String(),
  }),
  set_oiddirResponse200: t.String(),
  set_ownerParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    owner: t.String(),
  }),
  set_ownerResponse200: t.String(),
  set_pdusizeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pdusize: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_pdusizeResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  set_portParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_portResponse200: t.String(),
  set_privdirParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    privdir: t.String(),
  }),
  set_privdirResponse200: t.String(),
  set_protocolsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_protocolsBody: t.Array(t.String({ description: 'Protocol string' })),
  set_protocolsResponse200: t.Array(t.Integer({ format: 'string', maximum: 9007199254740991 })),
  set_read_communityParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    read: t.String(),
  }),
  set_read_communityResponse200: t.String(),
  set_starttimeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    start: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_starttimeResponse200: t.String(),
  set_traceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    trace: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_traceResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  set_validateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    validate: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_validateResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  set_write_communityParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    write: t.String(),
  }),
  set_write_communityResponse200: t.String(),
  startParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  startResponse200: t.String(),
  stopParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  stopResponse200: t.String(),
  agent_store_copyParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    otherAgent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  agent_store_copyResponse200: t.String(),
  agent_store_existsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
  }),
  agent_store_existsResponse200: t.String(),
  agent_store_getParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
  }),
  agent_store_getResponse200: t.String(),
  agent_store_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  agent_store_listResponse200: t.Array(t.String()),
  agent_store_lreplaceParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
    index: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  agent_store_lreplaceBody: t.String(),
  agent_store_lreplaceResponse200: t.String(),
  agent_store_persistsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
  }),
  agent_store_persistsResponse200: t.String(),
  agent_store_setParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
    persist: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  agent_store_setBody: t.String(),
  agent_store_setResponse200: t.String(),
  agent_store_unsetParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    var: t.String(),
  }),
  agent_store_unsetResponse200: t.String(),
  add_timer_scriptParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    script: t.String(),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    arg: t.String(),
  }),
  add_timer_scriptResponse200: t.String(),
  del_timer_scriptParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    script: t.String(),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    arg: t.String(),
  }),
  del_timer_scriptResponse200: t.String(),
  list_timer_scriptsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  list_timer_scriptsResponse200: t.Array(TimerScriptSchema),
  trap_config_addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  trap_config_addResponse200: t.String(),
  trap_config_delParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    IP: t.String(),
    port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  trap_config_delResponse200: t.String(),
  trap_config_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  trap_config_listResponse200: t.Array(TrapDestSchema),
  trap_listParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  trap_listResponse200: t.Array(t.String(), { description: 'array of OID or Object strings' }),
  addParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
  }),
  addResponse200: t.String(),
  eval_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
  }),
  eval_valueResponse200: t.String(),
  get_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
    variable: t.String(),
  }),
  get_valueResponse200: t.String(),
  get_infoParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
  }),
  get_infoResponse200: t.String(),
  get_instancesParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
  }),
  get_instancesResponse200: t.Array(t.String()),
  get_objectsParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    OID: t.String(),
  }),
  get_objectsResponse200: t.Array(t.String()),
  meval_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    objInsArray: t.Array(t.Array(t.String())),
  }),
  meval_valueResponse200: t.Array(t.String()),
  mget_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    objInsVarArray: t.Array(t.Array(t.String())),
  }),
  mget_valueResponse200: t.Array(t.String()),
  get_mibParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
  }),
  get_mibResponse200: t.String(),
  mset_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  mset_valueBody: t.Array(t.Array(t.String())),
  mset_valueResponse200: t.String(),
  munset_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  munset_valueBody: t.Array(t.Array(t.String())),
  munset_valueResponse200: t.String(),
  get_nameParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    OID: t.String(),
  }),
  get_nameResponse200: t.String(),
  get_oidParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
  }),
  get_oidResponse200: t.String(),
  removeParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
  }),
  removeResponse200: t.String(),
  set_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
    variable: t.String(),
  }),
  set_valueBody: t.String(),
  set_valueResponse200: t.String(),
  split_oidParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    OID: t.String(),
  }),
  split_oidResponse200: t.Array(t.String()),
  get_stateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
  }),
  get_stateResponse200: t.String(),
  set_stateParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    state: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  set_stateResponse200: t.String(),
  unset_valueParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
    variable: t.String(),
  }),
  unset_valueResponse200: t.String(),
  get_variablesParams: t.Object({
    agentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    object: t.String(),
    instance: t.String(),
  }),
  get_variablesResponse200: t.Array(t.String()),
  cfg_newParams: t.Object({
    firstAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lastAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  cfg_newResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_active_data_listResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_active_listResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_cfgfileResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_cfg_file_changedResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_changed_config_listResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_changed_state_listResponse200: t.Array(AgentStateSchema),
  get_clientsResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_configured_listResponse200: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_interfacesResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_lastResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_logResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_maxResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  get_netaddrResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_netdevResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_productResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_daemon_protocolsResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_returnResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  get_versionResponse200: t.String(),
  cfg_loadParams: t.Object({
    cfgFile: t.String(),
    firstAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lastAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    startAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  cfg_loadResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  mget_infoParams: t.Object({ infoArray: t.Array(t.String()) }),
  mget_infoResponse200: t.Array(t.Object({})),
  protocol_coap_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_dhcp_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_ipmi_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_mqtt_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_netflow_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_proxy_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_sflow_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_snmptcp_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_ssh_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_syslog_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_telnet_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_tftp_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_tod_get_stats_hdrResponse200: t.Array(t.String()),
  protocol_web_get_stats_hdrResponse200: t.Array(t.String()),
  cfg_saveResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  cfg_saveasParams: t.Object({
    cfgFile: t.String(),
    firstAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    lastAgentNum: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  cfg_saveasResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  set_logBody: t.String(),
  set_logResponse200: t.String(),
  set_netdevResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  store_saveResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  start_all_agentsResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  stop_all_agentsResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  store_existsParams: t.Object({ var: t.String() }),
  store_existsResponse200: t.String(),
  store_getParams: t.Object({ var: t.String() }),
  store_getResponse200: t.String(),
  store_listResponse200: t.Array(t.String()),
  store_lreplaceParams: t.Object({
    var: t.String(),
    index: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  store_lreplaceBody: t.String(),
  store_lreplaceResponse200: t.String(),
  store_persistsParams: t.Object({ var: t.String() }),
  store_persistsResponse200: t.String(),
  store_setParams: t.Object({
    var: t.String(),
    persist: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  store_setBody: t.String(),
  store_setResponse200: t.String(),
  store_unsetParams: t.Object({ var: t.String() }),
  store_unsetResponse200: t.String(),
  terminateResponse200: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  add_daemon_timer_scriptParams: t.Object({
    script: t.String(),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    arg: t.String(),
  }),
  add_daemon_timer_scriptResponse200: t.String(),
  del_daemon_timer_scriptParams: t.Object({
    script: t.String(),
    interval: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    arg: t.String(),
  }),
  del_daemon_timer_scriptResponse200: t.String(),
  list_daemon_timer_scriptsResponse200: t.Array(TimerScriptSchema),
} as const

export type MimicModel = { [k in keyof typeof MimicModel]: UnwrapSchema<(typeof MimicModel)[k]> }
