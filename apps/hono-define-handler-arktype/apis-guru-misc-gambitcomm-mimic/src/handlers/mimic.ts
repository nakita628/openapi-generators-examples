import { Hono } from 'hono'
import {
  postMimicAccessAddUserAgentsMaskHandler,
  deleteMimicAccessDelUserHandler,
  getMimicAccessGetAcldbHandler,
  getMimicAccessGetAdmindirHandler,
  getMimicAccessGetAdminuserHandler,
  getMimicAccessGetEnabledHandler,
  getMimicAccessListHandler,
  putMimicAccessLoadFilenameHandler,
  putMimicAccessSaveFilenameHandler,
  putMimicAccessSetAcldbDatabaseNameHandler,
  putMimicAccessSetEnabledEnabledOrNotHandler,
  postMimicAgentAgentNumAddIPHandler,
  postMimicAgentAgentNumFromAddIPPortHandler,
  deleteMimicAgentAgentNumFromDeleteIPPortHandler,
  getMimicAgentAgentNumFromListHandler,
  getMimicAgentAgentNumGetChangedHandler,
  getMimicAgentAgentNumGetConfigChangedHandler,
  getMimicAgentAgentNumGetDelayHandler,
  getMimicAgentAgentNumGetDropsHandler,
  getMimicAgentAgentNumGetHostHandler,
  getMimicAgentAgentNumGetInformTimeoutHandler,
  getMimicAgentAgentNumGetInterfaceHandler,
  getMimicAgentAgentNumGetMaskHandler,
  getMimicAgentAgentNumGetMibsHandler,
  getMimicAgentAgentNumGetNumStartsHandler,
  getMimicAgentAgentNumGetOiddirHandler,
  getMimicAgentAgentNumGetOwnerHandler,
  getMimicAgentAgentNumGetPdusizeHandler,
  getMimicAgentAgentNumGetPortHandler,
  getMimicAgentAgentNumGetPrivdirHandler,
  getMimicAgentAgentNumGetProtocolHandler,
  getMimicAgentAgentNumGetReadHandler,
  getMimicAgentAgentNumGetScenHandler,
  getMimicAgentAgentNumGetSimHandler,
  getMimicAgentAgentNumGetStartHandler,
  getMimicAgentAgentNumGetStateHandler,
  getMimicAgentAgentNumGetStateChangedHandler,
  getMimicAgentAgentNumGetStatisticsHandler,
  getMimicAgentAgentNumGetTraceHandler,
  getMimicAgentAgentNumGetValidateHandler,
  getMimicAgentAgentNumGetWriteHandler,
  putMimicAgentAgentNumHaltHandler,
  postMimicAgentAgentNumIpaliasAddIPPortMaskInterfaceHandler,
  deleteMimicAgentAgentNumIpaliasDeleteIPPortHandler,
  getMimicAgentAgentNumIpaliasListHandler,
  putMimicAgentAgentNumIpaliasStartIPPortHandler,
  getMimicAgentAgentNumIpaliasStatusIPPortHandler,
  putMimicAgentAgentNumIpaliasStopIPPortHandler,
  putMimicAgentAgentNumPauseHandler,
  getMimicAgentAgentNumProtocolMsgCoapGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgCoapGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgCoapGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgCoapGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgDhcpGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgDhcpGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgDhcpGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgDhcpGetTraceHandler,
  getMimicAgentAgentNumProtocolMsgDhcpParamsHandler,
  putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgIpmiGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgIpmiGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgIpmiGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgIpmiGetTraceHandler,
  getMimicAgentAgentNumProtocolMsgIpmiGetAttrHandler,
  putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNotHandler,
  putMimicAgentAgentNumProtocolMsgIpmiSetAttrValueHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientGetProtstateHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientGetStateHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientMessageCardHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttrHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValueHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNumHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbortHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnectHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnectHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddrHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNotHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientIDHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTimeHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectActionHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPasswordHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetPortPortHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsernameHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsgHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQosHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetainHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopicHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCardHandler,
  getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttrHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValueHandler,
  putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNumHandler,
  getMimicAgentAgentNumProtocolMsgMqttGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgMqttGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgMqttGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgMqttGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNotHandler,
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalIntervalHandler,
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalIntervalHandler,
  putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValueHandler,
  getMimicAgentAgentNumProtocolMsgNetflowFlowListHandler,
  getMimicAgentAgentNumProtocolMsgNetflowGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgNetflowGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgNetflowGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgNetflowGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgNetflowHaltHandler,
  putMimicAgentAgentNumProtocolMsgNetflowReloadHandler,
  putMimicAgentAgentNumProtocolMsgNetflowResumeHandler,
  putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIPHandler,
  putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileNameHandler,
  putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgProxyGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgProxyGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgProxyGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgProxyGetTraceHandler,
  postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPortHandler,
  getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPortHandler,
  getMimicAgentAgentNumProtocolMsgProxyPortListHandler,
  deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePortHandler,
  putMimicAgentAgentNumProtocolMsgProxyPortStartPortHandler,
  putMimicAgentAgentNumProtocolMsgProxyPortStopPortHandler,
  putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgSflowGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgSflowGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgSflowGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgSflowGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgSflowHaltHandler,
  putMimicAgentAgentNumProtocolMsgSflowReloadHandler,
  putMimicAgentAgentNumProtocolMsgSflowResumeHandler,
  putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPortHandler,
  putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasListHandler,
  putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNotHandler,
  postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyViewHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClearHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessNameHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3AccessListHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GetConfigHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineidHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginebootsHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineidHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetimeHandler,
  postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityNameHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClearHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupNameHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3GroupListHandler,
  putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValueHandler,
  postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKeyHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClearHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserNameHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3UserListHandler,
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveHandler,
  putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilenameHandler,
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveHandler,
  putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilenameHandler,
  postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMaskHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClearHandler,
  deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewNameHandler,
  getMimicAgentAgentNumProtocolMsgSnmpv3ViewListHandler,
  getMimicAgentAgentNumProtocolMsgSshGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgSshGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgSshGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgSshGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPortHandler,
  putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgSshIpaliasListHandler,
  putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgSyslogGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgSyslogGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgSyslogGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgSyslogGetTraceHandler,
  getMimicAgentAgentNumProtocolMsgSyslogGetAttrHandler,
  postMimicAgentAgentNumProtocolMsgSyslogSendPriHandler,
  putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNotHandler,
  putMimicAgentAgentNumProtocolMsgSyslogSetAttrValueHandler,
  putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPasswordHandler,
  putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommandHandler,
  putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalNameHandler,
  getMimicAgentAgentNumProtocolMsgTelnetGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgTelnetGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgTelnetGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgTelnetGetTraceHandler,
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPortHandler,
  putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPortHandler,
  getMimicAgentAgentNumProtocolMsgTelnetIpaliasListHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetConnectionsHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymapHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdbHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetStateHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdbHandler,
  getMimicAgentAgentNumProtocolMsgTelnetServerGetUsersHandler,
  putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgTftpGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgTftpGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgTftpGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgTftpGetTraceHandler,
  postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfileHandler,
  postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfileHandler,
  putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameterHandler,
  putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValueHandler,
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStartHandler,
  getMimicAgentAgentNumProtocolMsgTftpSessionIDStatusHandler,
  putMimicAgentAgentNumProtocolMsgTftpSessionIDStopHandler,
  getMimicAgentAgentNumProtocolMsgTodGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgTodGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgTodGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgTodGetTraceHandler,
  getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetriesHandler,
  putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolMsgWebGetArgsHandler,
  getMimicAgentAgentNumProtocolMsgWebGetConfigHandler,
  getMimicAgentAgentNumProtocolMsgWebGetStatisticsHandler,
  getMimicAgentAgentNumProtocolMsgWebGetTraceHandler,
  postMimicAgentAgentNumProtocolMsgWebPortAddPortHandler,
  getMimicAgentAgentNumProtocolMsgWebPortExistsPortHandler,
  deleteMimicAgentAgentNumProtocolMsgWebPortRemovePortHandler,
  putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersionHandler,
  putMimicAgentAgentNumProtocolMsgWebPortStartPortHandler,
  putMimicAgentAgentNumProtocolMsgWebPortStopPortHandler,
  putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValueHandler,
  putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNotHandler,
  getMimicAgentAgentNumProtocolProtGetConfigHandler,
  putMimicAgentAgentNumReloadHandler,
  deleteMimicAgentAgentNumRemoveHandler,
  putMimicAgentAgentNumResumeHandler,
  putMimicAgentAgentNumSaveHandler,
  putMimicAgentAgentNumSetDelayDelayHandler,
  putMimicAgentAgentNumSetDropsDropsHandler,
  putMimicAgentAgentNumSetHostHostHandler,
  putMimicAgentAgentNumSetInformTimeoutInformTimeoutHandler,
  putMimicAgentAgentNumSetInterfaceInterfaceHandler,
  putMimicAgentAgentNumSetMaskMaskHandler,
  putMimicAgentAgentNumSetMibsHandler,
  putMimicAgentAgentNumSetOiddirOiddirHandler,
  putMimicAgentAgentNumSetOwnerOwnerHandler,
  putMimicAgentAgentNumSetPdusizePdusizeHandler,
  putMimicAgentAgentNumSetPortPortHandler,
  putMimicAgentAgentNumSetPrivdirPrivdirHandler,
  putMimicAgentAgentNumSetProtocolHandler,
  putMimicAgentAgentNumSetReadReadHandler,
  putMimicAgentAgentNumSetStartStartHandler,
  putMimicAgentAgentNumSetTraceTraceHandler,
  putMimicAgentAgentNumSetValidateValidateHandler,
  putMimicAgentAgentNumSetWriteWriteHandler,
  putMimicAgentAgentNumStartHandler,
  putMimicAgentAgentNumStopHandler,
  putMimicAgentAgentNumStoreCopyOtherAgentHandler,
  getMimicAgentAgentNumStoreExistsVarHandler,
  getMimicAgentAgentNumStoreGetVarHandler,
  getMimicAgentAgentNumStoreListHandler,
  putMimicAgentAgentNumStoreLreplaceVarIndexHandler,
  getMimicAgentAgentNumStorePersistsVarHandler,
  putMimicAgentAgentNumStoreSetVarPersistHandler,
  putMimicAgentAgentNumStoreUnsetVarHandler,
  postMimicAgentAgentNumTimerScriptAddScriptIntervalArgHandler,
  deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArgHandler,
  getMimicAgentAgentNumTimerScriptListHandler,
  postMimicAgentAgentNumTrapConfigAddIPPortHandler,
  deleteMimicAgentAgentNumTrapConfigDeleteIPPortHandler,
  getMimicAgentAgentNumTrapConfigListHandler,
  getMimicAgentAgentNumTrapListHandler,
  postMimicAgentAgentNumValueAddObjectInstanceHandler,
  getMimicAgentAgentNumValueEvalObjectInstanceHandler,
  getMimicAgentAgentNumValueGetObjectInstanceVariableHandler,
  getMimicAgentAgentNumValueInfoObjectHandler,
  getMimicAgentAgentNumValueInstancesObjectHandler,
  getMimicAgentAgentNumValueListOIDHandler,
  getMimicAgentAgentNumValueMevalObjInsArrayHandler,
  getMimicAgentAgentNumValueMgetObjInsVarArrayHandler,
  getMimicAgentAgentNumValueMibObjectHandler,
  putMimicAgentAgentNumValueMsetHandler,
  putMimicAgentAgentNumValueMunsetHandler,
  getMimicAgentAgentNumValueNameOIDHandler,
  getMimicAgentAgentNumValueOidObjectHandler,
  deleteMimicAgentAgentNumValueRemoveObjectInstanceHandler,
  putMimicAgentAgentNumValueSetObjectInstanceVariableHandler,
  getMimicAgentAgentNumValueSplitOIDHandler,
  getMimicAgentAgentNumValueStateGetObjectHandler,
  putMimicAgentAgentNumValueStateSetObjectStateHandler,
  putMimicAgentAgentNumValueUnsetObjectInstanceVariableHandler,
  getMimicAgentAgentNumValueVariablesObjectInstanceHandler,
  putMimicClearFirstAgentNumLastAgentNumHandler,
  getMimicGetActiveDataListHandler,
  getMimicGetActiveListHandler,
  getMimicGetCfgfileHandler,
  getMimicGetCfgfileChangedHandler,
  getMimicGetChangedConfigListHandler,
  getMimicGetChangedStateListHandler,
  getMimicGetClientsHandler,
  getMimicGetConfiguredListHandler,
  getMimicGetInterfacesHandler,
  getMimicGetLastHandler,
  getMimicGetLogHandler,
  getMimicGetMaxHandler,
  getMimicGetNetaddrHandler,
  getMimicGetNetdevHandler,
  getMimicGetProductHandler,
  getMimicGetProtocolsHandler,
  getMimicGetReturnHandler,
  getMimicGetVersionHandler,
  putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNumHandler,
  getMimicMgetInfoArrayHandler,
  getMimicProtocolMsgCoapGetStatsHdrHandler,
  getMimicProtocolMsgDhcpGetStatsHdrHandler,
  getMimicProtocolMsgIpmiGetStatsHdrHandler,
  getMimicProtocolMsgMqttGetStatsHdrHandler,
  getMimicProtocolMsgNetflowGetStatsHdrHandler,
  getMimicProtocolMsgProxyGetStatsHdrHandler,
  getMimicProtocolMsgSflowGetStatsHdrHandler,
  getMimicProtocolMsgSnmptcpGetStatsHdrHandler,
  getMimicProtocolMsgSshGetStatsHdrHandler,
  getMimicProtocolMsgSyslogGetStatsHdrHandler,
  getMimicProtocolMsgTelnetGetStatsHdrHandler,
  getMimicProtocolMsgTftpGetStatsHdrHandler,
  getMimicProtocolMsgTodGetStatsHdrHandler,
  getMimicProtocolMsgWebGetStatsHdrHandler,
  putMimicSaveHandler,
  putMimicSaveasCfgFileFirstAgentNumLastAgentNumHandler,
  putMimicSetLogHandler,
  putMimicSetNetdevHandler,
  putMimicSetPersistentHandler,
  putMimicStartHandler,
  putMimicStopHandler,
  getMimicStoreExistsVarHandler,
  getMimicStoreGetVarHandler,
  getMimicStoreListHandler,
  putMimicStoreLreplaceVarIndexHandler,
  getMimicStorePersistsVarHandler,
  putMimicStoreSetVarPersistHandler,
  putMimicStoreUnsetVarHandler,
  putMimicTerminateHandler,
  postMimicTimerScriptAddScriptIntervalArgHandler,
  deleteMimicTimerScriptDeleteScriptIntervalArgHandler,
  getMimicTimerScriptListHandler,
} from '../routes'

export const mimicHandler = new Hono()
  .post(
    '/mimic/access/add/:user/:agents/:mask',
    postMimicAccessAddUserAgentsMaskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/access/del/:user',
    deleteMimicAccessDelUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/access/get/acldb',
    getMimicAccessGetAcldbHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/access/get/admindir',
    getMimicAccessGetAdmindirHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/access/get/adminuser',
    getMimicAccessGetAdminuserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/access/get/enabled',
    getMimicAccessGetEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/access/list',
    getMimicAccessListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/access/load/:filename',
    putMimicAccessLoadFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/access/save/:filename',
    putMimicAccessSaveFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/access/set/acldb/:databaseName',
    putMimicAccessSetAcldbDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/access/set/enabled/:enabledOrNot',
    putMimicAccessSetEnabledEnabledOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/add/:IP',
    postMimicAgentAgentNumAddIPHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/from/add/:IP/:port',
    postMimicAgentAgentNumFromAddIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/from/delete/:IP/:port',
    deleteMimicAgentAgentNumFromDeleteIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/from/list',
    getMimicAgentAgentNumFromListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/changed',
    getMimicAgentAgentNumGetChangedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/config_changed',
    getMimicAgentAgentNumGetConfigChangedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/delay',
    getMimicAgentAgentNumGetDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/drops',
    getMimicAgentAgentNumGetDropsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/host',
    getMimicAgentAgentNumGetHostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/inform_timeout',
    getMimicAgentAgentNumGetInformTimeoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/interface',
    getMimicAgentAgentNumGetInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/mask',
    getMimicAgentAgentNumGetMaskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/mibs',
    getMimicAgentAgentNumGetMibsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/num_starts',
    getMimicAgentAgentNumGetNumStartsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/oiddir',
    getMimicAgentAgentNumGetOiddirHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/owner',
    getMimicAgentAgentNumGetOwnerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/pdusize',
    getMimicAgentAgentNumGetPdusizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/port',
    getMimicAgentAgentNumGetPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/privdir',
    getMimicAgentAgentNumGetPrivdirHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/protocol',
    getMimicAgentAgentNumGetProtocolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/read',
    getMimicAgentAgentNumGetReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/scen',
    getMimicAgentAgentNumGetScenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/sim',
    getMimicAgentAgentNumGetSimHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/start',
    getMimicAgentAgentNumGetStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/state',
    getMimicAgentAgentNumGetStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/state_changed',
    getMimicAgentAgentNumGetStateChangedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/statistics',
    getMimicAgentAgentNumGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/trace',
    getMimicAgentAgentNumGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/validate',
    getMimicAgentAgentNumGetValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/get/write',
    getMimicAgentAgentNumGetWriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/halt',
    putMimicAgentAgentNumHaltHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/ipalias/add/:IP/:port/:mask/:interface',
    postMimicAgentAgentNumIpaliasAddIPPortMaskInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/ipalias/delete/:IP/:port',
    deleteMimicAgentAgentNumIpaliasDeleteIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/list',
    getMimicAgentAgentNumIpaliasListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/start/:IP/:port',
    putMimicAgentAgentNumIpaliasStartIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/ipalias/status/:IP/:port',
    getMimicAgentAgentNumIpaliasStatusIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/ipalias/stop/:IP/:port',
    putMimicAgentAgentNumIpaliasStopIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/pause',
    putMimicAgentAgentNumPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/args',
    getMimicAgentAgentNumProtocolMsgCoapGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/config',
    getMimicAgentAgentNumProtocolMsgCoapGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/statistics',
    getMimicAgentAgentNumProtocolMsgCoapGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/coap/get/trace',
    getMimicAgentAgentNumProtocolMsgCoapGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/coap/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/args',
    getMimicAgentAgentNumProtocolMsgDhcpGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/config',
    getMimicAgentAgentNumProtocolMsgDhcpGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/statistics',
    getMimicAgentAgentNumProtocolMsgDhcpGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/get/trace',
    getMimicAgentAgentNumProtocolMsgDhcpGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/params',
    getMimicAgentAgentNumProtocolMsgDhcpParamsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/dhcp/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/args',
    getMimicAgentAgentNumProtocolMsgIpmiGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/config',
    getMimicAgentAgentNumProtocolMsgIpmiGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/statistics',
    getMimicAgentAgentNumProtocolMsgIpmiGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/trace',
    getMimicAgentAgentNumProtocolMsgIpmiGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/get/:attr',
    getMimicAgentAgentNumProtocolMsgIpmiGetAttrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ipmi/set/:attr/:value',
    putMimicAgentAgentNumProtocolMsgIpmiSetAttrValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/protstate',
    getMimicAgentAgentNumProtocolMsgMqttClientGetProtstateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/get/state',
    getMimicAgentAgentNumProtocolMsgMqttClientGetStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/card',
    getMimicAgentAgentNumProtocolMsgMqttClientMessageCardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/get/:msgNum/:attr',
    getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttrHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/message/set/:msgNum/:attr/:value',
    putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/resubscribe/:subNum',
    putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/abort',
    putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/connect',
    putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/runtime/disconnect',
    putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/broker/:brokerAddr',
    putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddrHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/cleansession/:cleanOrNot',
    putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNotHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/clientid/:clientID',
    putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientIDHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/keepalive/:aliveTime',
    putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTimeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/on_disconnect/:action',
    putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectActionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/password/:password',
    putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPasswordHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/port/:port',
    putMimicAgentAgentNumProtocolMsgMqttClientSetPortPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/username/:username',
    putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsernameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willmsg/:msg',
    putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willqos/:qos',
    putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willretain/:retain',
    putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetainHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/set/willtopic/:topic',
    putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/card',
    getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/get/:subNum/:attr',
    getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttrHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/subscribe/set/:subNum/:attr/:value',
    putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/client/unsubscribe/:subNum',
    putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/args',
    getMimicAgentAgentNumProtocolMsgMqttGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/config',
    getMimicAgentAgentNumProtocolMsgMqttGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/statistics',
    getMimicAgentAgentNumProtocolMsgMqttGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/get/trace',
    getMimicAgentAgentNumProtocolMsgMqttGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/mqtt/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/dfs_interval/:interval',
    putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalIntervalHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/tfs_interval/:interval',
    putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalIntervalHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/change/:flowset-uid/:field-num/:attr/:value',
    putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/flow/list',
    getMimicAgentAgentNumProtocolMsgNetflowFlowListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/args',
    getMimicAgentAgentNumProtocolMsgNetflowGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/config',
    getMimicAgentAgentNumProtocolMsgNetflowGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/statistics',
    getMimicAgentAgentNumProtocolMsgNetflowGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/netflow/get/trace',
    getMimicAgentAgentNumProtocolMsgNetflowGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/halt',
    putMimicAgentAgentNumProtocolMsgNetflowHaltHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/reload',
    putMimicAgentAgentNumProtocolMsgNetflowReloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/resume',
    putMimicAgentAgentNumProtocolMsgNetflowResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/collector/:collectorIP',
    putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIPHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/filename/:fileName',
    putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/netflow/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/args',
    getMimicAgentAgentNumProtocolMsgProxyGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/config',
    getMimicAgentAgentNumProtocolMsgProxyGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/statistics',
    getMimicAgentAgentNumProtocolMsgProxyGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/get/trace',
    getMimicAgentAgentNumProtocolMsgProxyGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/add/:port/:target/:targetPort',
    postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/isStarted/:port',
    getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/list',
    getMimicAgentAgentNumProtocolMsgProxyPortListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/remove/:port',
    deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/start/:port',
    putMimicAgentAgentNumProtocolMsgProxyPortStartPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/port/stop/:port',
    putMimicAgentAgentNumProtocolMsgProxyPortStopPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/proxy/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/args',
    getMimicAgentAgentNumProtocolMsgSflowGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/config',
    getMimicAgentAgentNumProtocolMsgSflowGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/statistics',
    getMimicAgentAgentNumProtocolMsgSflowGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/sflow/get/trace',
    getMimicAgentAgentNumProtocolMsgSflowGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/halt',
    putMimicAgentAgentNumProtocolMsgSflowHaltHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/reload',
    putMimicAgentAgentNumProtocolMsgSflowReloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/resume',
    putMimicAgentAgentNumProtocolMsgSflowResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/sflow/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/args',
    getMimicAgentAgentNumProtocolMsgSnmptcpGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/config',
    getMimicAgentAgentNumProtocolMsgSnmptcpGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/statistics',
    getMimicAgentAgentNumProtocolMsgSnmptcpGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/get/trace',
    getMimicAgentAgentNumProtocolMsgSnmptcpGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/disable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/enable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/isenabled/:ipaddress/:port',
    getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/ipalias/list',
    getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmptcp/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/add/:groupName/:prefix/:securityModel/:securityLevel/:contextMatch/:readView/:writeView/:notifyView',
    postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyViewHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/clear',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/del/:accessName',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/access/list',
    getMimicAgentAgentNumProtocolMsgSnmpv3AccessListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/config',
    getMimicAgentAgentNumProtocolMsgSnmpv3GetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/context_engineid',
    getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineboots',
    getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginebootsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/engineid',
    getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/get/enginetime',
    getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetimeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/add/:groupName/:securityModel/:securityName',
    postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/clear',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/del/:groupName',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/group/list',
    getMimicAgentAgentNumProtocolMsgSnmpv3GroupListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/set/config/:parameter/:value',
    putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/add/:userName/:securityName/:authProtocol/:authKey/:privProtocol/:privKey',
    postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/clear',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/del/:userName',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/user/list',
    getMimicAgentAgentNumProtocolMsgSnmpv3UserListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/save',
    putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/usm/saveas/:filename',
    putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/save',
    putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/vacm/saveas/:filename',
    putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/add/:viewName/:viewType/:subtree/:mask',
    postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMaskHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/clear',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClearHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/del/:viewName',
    deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/snmpv3/view/list',
    getMimicAgentAgentNumProtocolMsgSnmpv3ViewListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/args',
    getMimicAgentAgentNumProtocolMsgSshGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/config',
    getMimicAgentAgentNumProtocolMsgSshGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/statistics',
    getMimicAgentAgentNumProtocolMsgSshGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/get/trace',
    getMimicAgentAgentNumProtocolMsgSshGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/disable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/enable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/isenabled/:ipaddress/:port',
    getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/ssh/ipalias/list',
    getMimicAgentAgentNumProtocolMsgSshIpaliasListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/ssh/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/args',
    getMimicAgentAgentNumProtocolMsgSyslogGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/config',
    getMimicAgentAgentNumProtocolMsgSyslogGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/statistics',
    getMimicAgentAgentNumProtocolMsgSyslogGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/trace',
    getMimicAgentAgentNumProtocolMsgSyslogGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/syslog/get/:attr',
    getMimicAgentAgentNumProtocolMsgSyslogGetAttrHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/syslog/send/:pri',
    postMimicAgentAgentNumProtocolMsgSyslogSendPriHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/syslog/set/:attr/:value',
    putMimicAgentAgentNumProtocolMsgSyslogSetAttrValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/logon/:connectionID/:user/:password',
    putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPasswordHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/request/:connectionID/:command',
    putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommandHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/connection/signal/:connectionID/:signalName',
    putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/args',
    getMimicAgentAgentNumProtocolMsgTelnetGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/config',
    getMimicAgentAgentNumProtocolMsgTelnetGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/statistics',
    getMimicAgentAgentNumProtocolMsgTelnetGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/get/trace',
    getMimicAgentAgentNumProtocolMsgTelnetGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/disable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/enable/:ipaddress/:port',
    putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/isenabled/:ipaddress/:port',
    getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPortHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/ipalias/list',
    getMimicAgentAgentNumProtocolMsgTelnetIpaliasListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/connections',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetConnectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/keymap',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/rulesdb',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdbHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/state',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/userdb',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdbHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/telnet/server/get/users',
    getMimicAgentAgentNumProtocolMsgTelnetServerGetUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/telnet/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/args',
    getMimicAgentAgentNumProtocolMsgTftpGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/config',
    getMimicAgentAgentNumProtocolMsgTftpGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/statistics',
    getMimicAgentAgentNumProtocolMsgTftpGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/get/trace',
    getMimicAgentAgentNumProtocolMsgTftpGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/read/server/:srcfile',
    postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfileHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/tftp/session/write/server/:srcfile',
    postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfileHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/get/:parameter',
    getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/set/:parameter/:value',
    putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/start',
    putMimicAgentAgentNumProtocolMsgTftpSessionIDStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/status',
    getMimicAgentAgentNumProtocolMsgTftpSessionIDStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tftp/:sessionID/stop',
    putMimicAgentAgentNumProtocolMsgTftpSessionIDStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/args',
    getMimicAgentAgentNumProtocolMsgTodGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/config',
    getMimicAgentAgentNumProtocolMsgTodGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/statistics',
    getMimicAgentAgentNumProtocolMsgTodGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/get/trace',
    getMimicAgentAgentNumProtocolMsgTodGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/tod/gettime/server/:serverAddr/port/:portNum/script/:scriptName/timeout/:timeSec/retries/:numRetries',
    getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetriesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/tod/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/args',
    getMimicAgentAgentNumProtocolMsgWebGetArgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/config',
    getMimicAgentAgentNumProtocolMsgWebGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/statistics',
    getMimicAgentAgentNumProtocolMsgWebGetStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/get/trace',
    getMimicAgentAgentNumProtocolMsgWebGetTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/protocol/msg/web/port/add/:port',
    postMimicAgentAgentNumProtocolMsgWebPortAddPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/msg/web/port/exists/:port',
    getMimicAgentAgentNumProtocolMsgWebPortExistsPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/protocol/msg/web/port/remove/:port',
    deleteMimicAgentAgentNumProtocolMsgWebPortRemovePortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/set/:port/:protocol/:version',
    putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/start/:port',
    putMimicAgentAgentNumProtocolMsgWebPortStartPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/port/stop/:port',
    putMimicAgentAgentNumProtocolMsgWebPortStopPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/config/:argument/:value',
    putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/protocol/msg/web/set/trace/:enableOrNot',
    putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/protocol/:prot/get/config',
    getMimicAgentAgentNumProtocolProtGetConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/reload',
    putMimicAgentAgentNumReloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/remove',
    deleteMimicAgentAgentNumRemoveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/resume',
    putMimicAgentAgentNumResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/save',
    putMimicAgentAgentNumSaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/delay/:delay',
    putMimicAgentAgentNumSetDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/drops/:drops',
    putMimicAgentAgentNumSetDropsDropsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/host/:host',
    putMimicAgentAgentNumSetHostHostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/inform_timeout/:inform_timeout',
    putMimicAgentAgentNumSetInformTimeoutInformTimeoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/interface/:interface',
    putMimicAgentAgentNumSetInterfaceInterfaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/mask/:mask',
    putMimicAgentAgentNumSetMaskMaskHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/mibs',
    putMimicAgentAgentNumSetMibsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/oiddir/:oiddir',
    putMimicAgentAgentNumSetOiddirOiddirHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/owner/:owner',
    putMimicAgentAgentNumSetOwnerOwnerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/pdusize/:pdusize',
    putMimicAgentAgentNumSetPdusizePdusizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/port/:port',
    putMimicAgentAgentNumSetPortPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/privdir/:privdir',
    putMimicAgentAgentNumSetPrivdirPrivdirHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/protocol',
    putMimicAgentAgentNumSetProtocolHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/read/:read',
    putMimicAgentAgentNumSetReadReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/start/:start',
    putMimicAgentAgentNumSetStartStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/trace/:trace',
    putMimicAgentAgentNumSetTraceTraceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/validate/:validate',
    putMimicAgentAgentNumSetValidateValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/set/write/:write',
    putMimicAgentAgentNumSetWriteWriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/start',
    putMimicAgentAgentNumStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/stop',
    putMimicAgentAgentNumStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/store/copy/:otherAgent',
    putMimicAgentAgentNumStoreCopyOtherAgentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/store/exists/:var',
    getMimicAgentAgentNumStoreExistsVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/store/get/:var',
    getMimicAgentAgentNumStoreGetVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/store/list',
    getMimicAgentAgentNumStoreListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/store/lreplace/:var/:index',
    putMimicAgentAgentNumStoreLreplaceVarIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/store/persists/:var',
    getMimicAgentAgentNumStorePersistsVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/store/set/:var/:persist',
    putMimicAgentAgentNumStoreSetVarPersistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/store/unset/:var',
    putMimicAgentAgentNumStoreUnsetVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/timer/script/add/:script/:interval/:arg',
    postMimicAgentAgentNumTimerScriptAddScriptIntervalArgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/timer/script/delete/:script/:interval/:arg',
    deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/timer/script/list',
    getMimicAgentAgentNumTimerScriptListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/trap/config/add/:IP/:port',
    postMimicAgentAgentNumTrapConfigAddIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/trap/config/delete/:IP/:port',
    deleteMimicAgentAgentNumTrapConfigDeleteIPPortHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/trap/config/list',
    getMimicAgentAgentNumTrapConfigListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/trap/list',
    getMimicAgentAgentNumTrapListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/agent/:agentNum/value/add/:object/:instance',
    postMimicAgentAgentNumValueAddObjectInstanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/eval/:object/:instance',
    getMimicAgentAgentNumValueEvalObjectInstanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/get/:object/:instance/:variable',
    getMimicAgentAgentNumValueGetObjectInstanceVariableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/info/:object',
    getMimicAgentAgentNumValueInfoObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/instances/:object',
    getMimicAgentAgentNumValueInstancesObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/list/:OID',
    getMimicAgentAgentNumValueListOIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/meval/:objInsArray',
    getMimicAgentAgentNumValueMevalObjInsArrayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/mget/:objInsVarArray',
    getMimicAgentAgentNumValueMgetObjInsVarArrayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/mib/:object',
    getMimicAgentAgentNumValueMibObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/value/mset',
    putMimicAgentAgentNumValueMsetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/value/munset',
    putMimicAgentAgentNumValueMunsetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/name/:OID',
    getMimicAgentAgentNumValueNameOIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/oid/:object',
    getMimicAgentAgentNumValueOidObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/agent/:agentNum/value/remove/:object/:instance',
    deleteMimicAgentAgentNumValueRemoveObjectInstanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/value/set/:object/:instance/:variable',
    putMimicAgentAgentNumValueSetObjectInstanceVariableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/split/:OID',
    getMimicAgentAgentNumValueSplitOIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/state/get/:object',
    getMimicAgentAgentNumValueStateGetObjectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/value/state/set/:object/:state',
    putMimicAgentAgentNumValueStateSetObjectStateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/agent/:agentNum/value/unset/:object/:instance/:variable',
    putMimicAgentAgentNumValueUnsetObjectInstanceVariableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/agent/:agentNum/value/variables/:object/:instance',
    getMimicAgentAgentNumValueVariablesObjectInstanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/clear/:firstAgentNum/:lastAgentNum',
    putMimicClearFirstAgentNumLastAgentNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/active_data_list',
    getMimicGetActiveDataListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/active_list',
    getMimicGetActiveListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/cfgfile',
    getMimicGetCfgfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/cfgfile_changed',
    getMimicGetCfgfileChangedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/changed_config_list',
    getMimicGetChangedConfigListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/changed_state_list',
    getMimicGetChangedStateListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/clients',
    getMimicGetClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/configured_list',
    getMimicGetConfiguredListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/interfaces',
    getMimicGetInterfacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/last',
    getMimicGetLastHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/log',
    getMimicGetLogHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/max',
    getMimicGetMaxHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/netaddr',
    getMimicGetNetaddrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/netdev',
    getMimicGetNetdevHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/product',
    getMimicGetProductHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/protocols',
    getMimicGetProtocolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/return',
    getMimicGetReturnHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/get/version',
    getMimicGetVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/load/:cfgFile/:firstAgentNum/:lastAgentNum/:startAgentNum',
    putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/mget/:infoArray',
    getMimicMgetInfoArrayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/coap/get/stats_hdr',
    getMimicProtocolMsgCoapGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/dhcp/get/stats_hdr',
    getMimicProtocolMsgDhcpGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/ipmi/get/stats_hdr',
    getMimicProtocolMsgIpmiGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/mqtt/get/stats_hdr',
    getMimicProtocolMsgMqttGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/netflow/get/stats_hdr',
    getMimicProtocolMsgNetflowGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/proxy/get/stats_hdr',
    getMimicProtocolMsgProxyGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/sflow/get/stats_hdr',
    getMimicProtocolMsgSflowGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/snmptcp/get/stats_hdr',
    getMimicProtocolMsgSnmptcpGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/ssh/get/stats_hdr',
    getMimicProtocolMsgSshGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/syslog/get/stats_hdr',
    getMimicProtocolMsgSyslogGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/telnet/get/stats_hdr',
    getMimicProtocolMsgTelnetGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/tftp/get/stats_hdr',
    getMimicProtocolMsgTftpGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/tod/get/stats_hdr',
    getMimicProtocolMsgTodGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/protocol/msg/web/get/stats_hdr',
    getMimicProtocolMsgWebGetStatsHdrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/save',
    putMimicSaveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/saveas/:cfgFile/:firstAgentNum/:lastAgentNum',
    putMimicSaveasCfgFileFirstAgentNumLastAgentNumHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/set/log',
    putMimicSetLogHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/set/netdev',
    putMimicSetNetdevHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/set/persistent',
    putMimicSetPersistentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/start',
    putMimicStartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/stop',
    putMimicStopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/store/exists/:var',
    getMimicStoreExistsVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/store/get/:var',
    getMimicStoreGetVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/store/list',
    getMimicStoreListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/store/lreplace/:var/:index',
    putMimicStoreLreplaceVarIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/store/persists/:var',
    getMimicStorePersistsVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/store/set/:var/:persist',
    putMimicStoreSetVarPersistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/store/unset/:var',
    putMimicStoreUnsetVarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mimic/terminate',
    putMimicTerminateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mimic/timer/script/add/:script/:interval/:arg',
    postMimicTimerScriptAddScriptIntervalArgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mimic/timer/script/delete/:script/:interval/:arg',
    deleteMimicTimerScriptDeleteScriptIntervalArgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mimic/timer/script/list',
    getMimicTimerScriptListHandler(async (c) => { throw new Error('Not implemented') }),
  )
