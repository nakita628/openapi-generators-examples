import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  HostArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  TlsCertificateSchema,
  UnsupportedOperationExceptionSchema,
  UpdateHostInputSchema,
  UpdateHostOutputSchema,
  UrlSchema,
  VpcConfigurationSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201UpdatehostModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Updatehost =
  new Elysia()
    .model({
      ConflictException: ConflictExceptionSchema,
      HostArn: HostArnSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      ResourceUnavailableException: ResourceUnavailableExceptionSchema,
      SecurityGroupId: SecurityGroupIdSchema,
      SecurityGroupIds: SecurityGroupIdsSchema,
      SubnetId: SubnetIdSchema,
      SubnetIds: SubnetIdsSchema,
      TlsCertificate: TlsCertificateSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
      UpdateHostInput: UpdateHostInputSchema,
      UpdateHostOutput: UpdateHostOutputSchema,
      Url: UrlSchema,
      VpcConfiguration: VpcConfigurationSchema,
      VpcId: VpcIdSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201UpdatehostModel.UpdateHostHeaders,
        body: 'UpdateHostInput',
        response: {
          200: 'UpdateHostOutput',
          480: 'ConflictException',
          481: 'ResourceNotFoundException',
          482: 'ResourceUnavailableException',
          483: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description: 'Updates a specified host with the provided configurations.',
          operationId: 'UpdateHost',
        },
      },
    )
