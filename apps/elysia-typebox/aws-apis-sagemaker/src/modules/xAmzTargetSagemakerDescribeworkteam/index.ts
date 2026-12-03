import { Elysia } from 'elysia'
import {
  ClientIdSchema,
  CognitoMemberDefinitionSchema,
  CognitoUserGroupSchema,
  CognitoUserPoolSchema,
  DescribeWorkteamRequestSchema,
  DescribeWorkteamResponseSchema,
  GroupSchema,
  GroupsSchema,
  MemberDefinitionSchema,
  MemberDefinitionsSchema,
  NotificationConfigurationSchema,
  NotificationTopicArnSchema,
  OidcMemberDefinitionSchema,
  ProductListingsSchema,
  StringSchema,
  String200Schema,
  TimestampSchema,
  WorkforceArnSchema,
  WorkteamSchema,
  WorkteamArnSchema,
  WorkteamNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeworkteamModel } from './model'

export const xAmzTargetSagemakerDescribeworkteam = new Elysia()
  .model({
    ClientId: ClientIdSchema,
    CognitoMemberDefinition: CognitoMemberDefinitionSchema,
    CognitoUserGroup: CognitoUserGroupSchema,
    CognitoUserPool: CognitoUserPoolSchema,
    DescribeWorkteamRequest: DescribeWorkteamRequestSchema,
    DescribeWorkteamResponse: DescribeWorkteamResponseSchema,
    Group: GroupSchema,
    Groups: GroupsSchema,
    MemberDefinition: MemberDefinitionSchema,
    MemberDefinitions: MemberDefinitionsSchema,
    NotificationConfiguration: NotificationConfigurationSchema,
    NotificationTopicArn: NotificationTopicArnSchema,
    OidcMemberDefinition: OidcMemberDefinitionSchema,
    ProductListings: ProductListingsSchema,
    String: StringSchema,
    String200: String200Schema,
    Timestamp: TimestampSchema,
    WorkforceArn: WorkforceArnSchema,
    Workteam: WorkteamSchema,
    WorkteamArn: WorkteamArnSchema,
    WorkteamName: WorkteamNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeWorkteam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeworkteamModel.DescribeWorkteamHeaders,
    body: 'DescribeWorkteamRequest',
    response: { 200: 'DescribeWorkteamResponse' },
    detail: {
      tags: [],
      description:
        "Gets information about a specific work team. You can see information such as the create date, the last updated date, membership information, and the work team's Amazon Resource Name (ARN).",
      operationId: 'DescribeWorkteam',
    },
  })
