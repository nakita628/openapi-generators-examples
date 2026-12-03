import { Elysia } from 'elysia'
import {
  AgentCpuCoresListSchema,
  AgentStatusSchema,
  BooleanSchema,
  CapabilityArnSchema,
  CapabilityArnListSchema,
  ComponentStatusDataSchema,
  ComponentTypeStringSchema,
  ComponentVersionSchema,
  ComponentVersionListSchema,
  DependencyExceptionSchema,
  GetAgentConfigurationResponseSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  IpAddressListSchema,
  IpV4AddressSchema,
  LongSchema,
  RegisterAgentResponseSchema,
  ResourceNotFoundExceptionSchema,
  SignatureMapSchema,
  StringSchema,
  UpdateAgentStatusResponseSchema,
  UuidSchema,
  VersionStringSchema,
  VersionStringListSchema,
} from '../../components/schemas'
import { AgentModel } from './model'

export const agent = new Elysia()
  .model({
    AgentCpuCoresList: AgentCpuCoresListSchema,
    AgentStatus: AgentStatusSchema,
    Boolean: BooleanSchema,
    CapabilityArn: CapabilityArnSchema,
    CapabilityArnList: CapabilityArnListSchema,
    ComponentStatusData: ComponentStatusDataSchema,
    ComponentTypeString: ComponentTypeStringSchema,
    ComponentVersion: ComponentVersionSchema,
    ComponentVersionList: ComponentVersionListSchema,
    DependencyException: DependencyExceptionSchema,
    GetAgentConfigurationResponse: GetAgentConfigurationResponseSchema,
    InstanceId: InstanceIdSchema,
    InstanceType: InstanceTypeSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    IpAddressList: IpAddressListSchema,
    IpV4Address: IpV4AddressSchema,
    Long: LongSchema,
    RegisterAgentResponse: RegisterAgentResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SignatureMap: SignatureMapSchema,
    String: StringSchema,
    UpdateAgentStatusResponse: UpdateAgentStatusResponseSchema,
    Uuid: UuidSchema,
    VersionString: VersionStringSchema,
    VersionStringList: VersionStringListSchema,
  })
  .get('/agent/:agentId/configuration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AgentModel.GetAgentConfigurationParams,
    headers: AgentModel.GetAgentConfigurationHeaders,
    response: {
      200: 'GetAgentConfigurationResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Gets the latest configuration information for a registered agent.</p>",
      operationId: 'GetAgentConfiguration',
    },
  })
  .post('/agent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AgentModel.RegisterAgentHeaders,
    body: AgentModel.RegisterAgentBody,
    response: {
      200: 'RegisterAgentResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
      operationId: 'RegisterAgent',
    },
  })
  .put('/agent/:agentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AgentModel.UpdateAgentStatusParams,
    headers: AgentModel.UpdateAgentStatusHeaders,
    body: AgentModel.UpdateAgentStatusBody,
    response: {
      200: 'UpdateAgentStatusResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Update the status of the agent.</p>",
      operationId: 'UpdateAgentStatus',
    },
  })
