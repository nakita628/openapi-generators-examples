import { Elysia } from 'elysia'
import {
  CreateHostInputSchema,
  CreateHostOutputSchema,
  HostArnSchema,
  HostNameSchema,
  LimitExceededExceptionSchema,
  ProviderTypeSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TlsCertificateSchema,
  UrlSchema,
  VpcConfigurationSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201CreatehostModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Createhost =
  new Elysia()
    .model({
      CreateHostInput: CreateHostInputSchema,
      CreateHostOutput: CreateHostOutputSchema,
      HostArn: HostArnSchema,
      HostName: HostNameSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      ProviderType: ProviderTypeSchema,
      SecurityGroupId: SecurityGroupIdSchema,
      SecurityGroupIds: SecurityGroupIdsSchema,
      SubnetId: SubnetIdSchema,
      SubnetIds: SubnetIdsSchema,
      Tag: TagSchema,
      TagKey: TagKeySchema,
      TagList: TagListSchema,
      TagValue: TagValueSchema,
      TlsCertificate: TlsCertificateSchema,
      Url: UrlSchema,
      VpcConfiguration: VpcConfigurationSchema,
      VpcId: VpcIdSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201CreatehostModel.CreateHostHeaders,
        body: 'CreateHostInput',
        response: { 200: 'CreateHostOutput', 480: 'LimitExceededException' },
        detail: {
          tags: [],
          description:
            '<p>Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
          operationId: 'CreateHost',
        },
      },
    )
