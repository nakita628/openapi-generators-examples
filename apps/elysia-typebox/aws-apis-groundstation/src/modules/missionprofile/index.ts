import { Elysia } from 'elysia'
import {
  AWSRegionSchema,
  ConfigArnSchema,
  DataflowEdgeSchema,
  DataflowEdgeListSchema,
  DependencyExceptionSchema,
  DurationInSecondsSchema,
  GetMissionProfileResponseSchema,
  InvalidParameterExceptionSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  KmsKeySchema,
  ListMissionProfilesResponseSchema,
  MissionProfileArnSchema,
  MissionProfileIdResponseSchema,
  MissionProfileListSchema,
  MissionProfileListItemSchema,
  PaginationTokenSchema,
  PositiveDurationInSecondsSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  SafeNameSchema,
  StringSchema,
  TagsMapSchema,
  UuidSchema,
} from '../../components/schemas'
import { MissionprofileModel } from './model'

export const missionprofile = new Elysia()
  .model({
    AWSRegion: AWSRegionSchema,
    ConfigArn: ConfigArnSchema,
    DataflowEdge: DataflowEdgeSchema,
    DataflowEdgeList: DataflowEdgeListSchema,
    DependencyException: DependencyExceptionSchema,
    DurationInSeconds: DurationInSecondsSchema,
    GetMissionProfileResponse: GetMissionProfileResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    KeyAliasArn: KeyAliasArnSchema,
    KeyArn: KeyArnSchema,
    KmsKey: KmsKeySchema,
    ListMissionProfilesResponse: ListMissionProfilesResponseSchema,
    MissionProfileArn: MissionProfileArnSchema,
    MissionProfileIdResponse: MissionProfileIdResponseSchema,
    MissionProfileList: MissionProfileListSchema,
    MissionProfileListItem: MissionProfileListItemSchema,
    PaginationToken: PaginationTokenSchema,
    PositiveDurationInSeconds: PositiveDurationInSecondsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    SafeName: SafeNameSchema,
    String: StringSchema,
    TagsMap: TagsMapSchema,
    Uuid: UuidSchema,
  })
  .get('/missionprofile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MissionprofileModel.ListMissionProfilesQuery,
    headers: MissionprofileModel.ListMissionProfilesHeaders,
    response: {
      200: 'ListMissionProfilesResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of mission profiles.',
      operationId: 'ListMissionProfiles',
    },
  })
  .post('/missionprofile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MissionprofileModel.CreateMissionProfileHeaders,
    body: MissionprofileModel.CreateMissionProfileBody,
    response: {
      200: 'MissionProfileIdResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a mission profile.</p> <p> <code>dataflowEdges</code> is a list of lists of strings. Each lower level list of strings has two elements: a <i>from</i> ARN and a <i>to</i> ARN.</p>',
      operationId: 'CreateMissionProfile',
    },
  })
  .get('/missionprofile/:missionProfileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MissionprofileModel.GetMissionProfileParams,
    headers: MissionprofileModel.GetMissionProfileHeaders,
    response: {
      200: 'GetMissionProfileResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a mission profile.',
      operationId: 'GetMissionProfile',
    },
  })
  .put('/missionprofile/:missionProfileId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MissionprofileModel.UpdateMissionProfileParams,
    headers: MissionprofileModel.UpdateMissionProfileHeaders,
    body: MissionprofileModel.UpdateMissionProfileBody,
    response: {
      200: 'MissionProfileIdResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates a mission profile.</p> <p>Updating a mission profile will not update the execution parameters for existing future contacts.</p>',
      operationId: 'UpdateMissionProfile',
    },
  })
  .delete('/missionprofile/:missionProfileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MissionprofileModel.DeleteMissionProfileParams,
    headers: MissionprofileModel.DeleteMissionProfileHeaders,
    response: {
      200: 'MissionProfileIdResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes a mission profile.',
      operationId: 'DeleteMissionProfile',
    },
  })
