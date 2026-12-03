import { Elysia, t } from 'elysia'
import {
  AccessScopePathRequestSchema,
  PacketHeaderStatementRequestSchema,
  PathStatementRequestSchema,
  ProtocolSchema,
  ProtocolListSchema,
  ResourceStatementRequestSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  ThroughResourcesStatementRequestSchema,
  ThroughResourcesStatementRequestListSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { ActionCreatenetworkinsightsaccessscopeModel } from './model'

export const actionCreatenetworkinsightsaccessscope = new Elysia()
  .model({
    AccessScopePathRequest: AccessScopePathRequestSchema,
    PacketHeaderStatementRequest: PacketHeaderStatementRequestSchema,
    PathStatementRequest: PathStatementRequestSchema,
    Protocol: ProtocolSchema,
    ProtocolList: ProtocolListSchema,
    ResourceStatementRequest: ResourceStatementRequestSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    ThroughResourcesStatementRequest: ThroughResourcesStatementRequestSchema,
    ThroughResourcesStatementRequestList: ThroughResourcesStatementRequestListSchema,
    ValueStringList: ValueStringListSchema,
  })
  .get('/#Action=CreateNetworkInsightsAccessScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinsightsaccessscopeModel.GET_CreateNetworkInsightsAccessScopeQuery,
    headers:
      ActionCreatenetworkinsightsaccessscopeModel.GET_CreateNetworkInsightsAccessScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
      operationId: 'GET_CreateNetworkInsightsAccessScope',
    },
  })
  .post('/#Action=CreateNetworkInsightsAccessScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatenetworkinsightsaccessscopeModel.POST_CreateNetworkInsightsAccessScopeQuery,
    headers:
      ActionCreatenetworkinsightsaccessscopeModel.POST_CreateNetworkInsightsAccessScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a Network Access Scope.</p> <p>Amazon Web Services Network Access Analyzer enables cloud networking and cloud operations teams to verify that their networks on Amazon Web Services conform to their network security and governance objectives. For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/">Amazon Web Services Network Access Analyzer Guide</a>.</p>',
      operationId: 'POST_CreateNetworkInsightsAccessScope',
    },
  })
