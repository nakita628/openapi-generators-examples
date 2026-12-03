import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagValueSchema,
  InvalidRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  InternalServiceErrorExceptionSchema,
  TooManyTagsExceptionSchema,
  CreateMemberOutputSchema,
  NetworkMemberNameStringSchema,
  DescriptionStringSchema,
  MemberFrameworkConfigurationSchema,
  MemberLogPublishingConfigurationSchema,
  InputTagMapSchema,
  ArnStringSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotReadyExceptionSchema,
  CreateNetworkOutputSchema,
  NetworkFabricConfigurationSchema,
  ApprovalThresholdPolicySchema,
  CreateNodeOutputSchema,
  InstanceTypeStringSchema,
  AvailabilityZoneStringSchema,
  NodeLogPublishingConfigurationSchema,
  StateDBTypeSchema,
  CreateProposalOutputSchema,
  InviteActionListSchema,
  RemoveActionListSchema,
  DeleteMemberOutputSchema,
  DeleteNodeOutputSchema,
  GetMemberOutputSchema,
  GetNetworkOutputSchema,
  GetNodeOutputSchema,
  GetProposalOutputSchema,
  ListMembersOutputSchema,
  ListNetworksOutputSchema,
  ListNodesOutputSchema,
  ListProposalVotesOutputSchema,
  ListProposalsOutputSchema,
  IllegalActionExceptionSchema,
  UpdateMemberOutputSchema,
  MemberFabricLogPublishingConfigurationSchema,
  UpdateNodeOutputSchema,
  NodeFabricLogPublishingConfigurationSchema,
  VoteOnProposalOutputSchema,
} from '../components'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId/members',
    describeRoute({
      operationId: 'ListMembers',
      description:
        '<p>Returns a list of the members in a network and properties of their configurations.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListMembersOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        status: z
          .enum([
            'CREATING',
            'AVAILABLE',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ])
          .exactOptional(),
        isOwned: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/members',
    describeRoute({
      operationId: 'CreateMember',
      description:
        '<p>Creates a member within a Managed Blockchain network.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateMemberOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '484': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        InvitationId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              'The unique identifier of the invitation that is sent to the member to join the network.',
          }),
        MemberConfiguration: z
          .object({
            Name: z
              .intersection(
                NetworkMemberNameStringSchema,
                z.any().meta({ description: 'The name of the member.' }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                DescriptionStringSchema,
                z.any().meta({ description: 'An optional description of the member.' }),
              )
              .exactOptional(),
            FrameworkConfiguration: z
              .intersection(
                MemberFrameworkConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties of the blockchain framework relevant to the member.',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                MemberLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  }),
              )
              .exactOptional(),
            Tags: z
              .intersection(
                InputTagMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                ArnStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks',
    describeRoute({
      operationId: 'ListNetworks',
      description:
        '<p>Returns information about the networks in which the current Amazon Web Services account participates.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListNetworksOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        framework: z.enum(['HYPERLEDGER_FABRIC', 'ETHEREUM']).exactOptional(),
        status: z
          .enum(['CREATING', 'AVAILABLE', 'CREATE_FAILED', 'DELETING', 'DELETED'])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks',
    describeRoute({
      operationId: 'CreateNetwork',
      description:
        '<p>Creates a new blockchain network using Amazon Managed Blockchain.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateNetworkOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '486': {
          description: 'TooManyTagsException',
          content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
          }),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The name of the network.' }),
        Description: z
          .string()
          .max(128)
          .meta({ description: 'An optional description for the network.' })
          .exactOptional(),
        Framework: z
          .enum(['HYPERLEDGER_FABRIC', 'ETHEREUM'])
          .meta({ description: 'The blockchain framework that the network uses.' }),
        FrameworkVersion: z
          .string()
          .min(1)
          .max(8)
          .meta({ description: 'The version of the blockchain framework that the network uses.' }),
        FrameworkConfiguration: z
          .object({
            Fabric: z
              .intersection(
                NetworkFabricConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
          })
          .exactOptional(),
        VotingPolicy: z
          .object({
            ApprovalThresholdPolicy: z
              .intersection(
                ApprovalThresholdPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        MemberConfiguration: z
          .object({
            Name: z
              .intersection(
                NetworkMemberNameStringSchema,
                z.any().meta({ description: 'The name of the member.' }),
              )
              .exactOptional(),
            Description: z
              .intersection(
                DescriptionStringSchema,
                z.any().meta({ description: 'An optional description of the member.' }),
              )
              .exactOptional(),
            FrameworkConfiguration: z
              .intersection(
                MemberFrameworkConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties of the blockchain framework relevant to the member.',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                MemberLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                  }),
              )
              .exactOptional(),
            Tags: z
              .intersection(
                InputTagMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            KmsKeyArn: z
              .intersection(
                ArnStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/nodes',
    describeRoute({
      operationId: 'ListNodes',
      description:
        '<p>Returns information about the nodes within a network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListNodesOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'query',
      z.object({
        memberId: z.string().min(1).max(32).exactOptional(),
        status: z
          .enum([
            'CREATING',
            'AVAILABLE',
            'UNHEALTHY',
            'CREATE_FAILED',
            'UPDATING',
            'DELETING',
            'DELETED',
            'FAILED',
            'INACCESSIBLE_ENCRYPTION_KEY',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/nodes',
    describeRoute({
      operationId: 'CreateNode',
      description:
        '<p>Creates a node on the specified blockchain network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateNodeOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '484': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '488': {
          description: 'TooManyTagsException',
          content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          })
          .exactOptional(),
        NodeConfiguration: z
          .object({
            InstanceType: z
              .intersection(
                InstanceTypeStringSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Managed Blockchain instance type for the node.',
                  }),
              )
              .exactOptional(),
            AvailabilityZone: z
              .intersection(
                AvailabilityZoneStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
                  }),
              )
              .exactOptional(),
            LogPublishingConfiguration: z
              .intersection(
                NodeLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
                  }),
              )
              .exactOptional(),
            StateDB: z
              .intersection(
                StateDBTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration properties of a node.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals',
    describeRoute({
      operationId: 'ListProposals',
      description:
        '<p>Returns a list of proposals for the network.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListProposalsOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/proposals',
    describeRoute({
      operationId: 'CreateProposal',
      description:
        '<p>Creates a proposal for a change to the network that other members of the network can vote on, for example, a proposal to add a new member to the network. Any member can create a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateProposalOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
        '486': {
          description: 'TooManyTagsException',
          content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientRequestToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
          }),
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
          }),
        Actions: z
          .object({
            Invitations: z
              .intersection(
                InviteActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
                  }),
              )
              .exactOptional(),
            Removals: z
              .intersection(
                RemoveActionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        Description: z
          .string()
          .max(128)
          .meta({
            description:
              'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/members/:memberId',
    describeRoute({
      operationId: 'GetMember',
      description:
        '<p>Returns detailed information about a member.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetMemberOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/members/:memberId',
    describeRoute({
      operationId: 'DeleteMember',
      description:
        '<p>Deletes a member. Deleting a member removes the member and all associated resources from the network. <code>DeleteMember</code> can only be called for a specified <code>MemberId</code> if the principal performing the action is associated with the Amazon Web Services account that owns the member. In all other cases, the <code>DeleteMember</code> action is carried out as the result of an approved proposal to remove a member. If <code>MemberId</code> is the last member in a network specified by the last Amazon Web Services account, the network is deleted also.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteMemberOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networks/:networkId/members/:memberId',
    describeRoute({
      operationId: 'UpdateMember',
      description:
        '<p>Updates a member configuration with new parameters.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateMemberOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), memberId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        LogPublishingConfiguration: z
          .object({
            Fabric: z
              .intersection(
                MemberFabricLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/nodes/:nodeId',
    describeRoute({
      operationId: 'GetNode',
      description:
        '<p>Returns detailed information about a node.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetNodeOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
    ),
    validator('query', z.object({ memberId: z.string().min(1).max(32).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/nodes/:nodeId',
    describeRoute({
      operationId: 'DeleteNode',
      description:
        '<p>Deletes a node that your Amazon Web Services account owns. All data on the node is lost and cannot be recovered.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteNodeOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotReadyException',
          content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
    ),
    validator('query', z.object({ memberId: z.string().min(1).max(32).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networks/:networkId/nodes/:nodeId',
    describeRoute({
      operationId: 'UpdateNode',
      description:
        '<p>Updates a node configuration with new parameters.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateNodeOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), nodeId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        MemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          })
          .exactOptional(),
        LogPublishingConfiguration: z
          .object({
            Fabric: z
              .intersection(
                NodeFabricLogPublishingConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId',
    describeRoute({
      operationId: 'GetNetwork',
      description:
        '<p>Returns detailed information about a network.</p> <p>Applies to Hyperledger Fabric and Ethereum.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetNetworkOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().min(1).max(32) })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals/:proposalId',
    describeRoute({
      operationId: 'GetProposal',
      description:
        '<p>Returns detailed information about a proposal.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetProposalOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals/:proposalId/votes',
    describeRoute({
      operationId: 'ListProposalVotes',
      description:
        '<p>Returns the list of votes for a specified proposal, including the value of each vote and the unique identifier of the member that cast the vote.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListProposalVotesOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
    ),
    validator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().max(128).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/proposals/:proposalId/votes',
    describeRoute({
      operationId: 'VoteOnProposal',
      description:
        '<p>Casts a vote for a specified <code>ProposalId</code> on behalf of a member. The member to vote as, specified by <code>VoterMemberId</code>, must be in the same Amazon Web Services account as the principal that calls the action.</p> <p>Applies only to Hyperledger Fabric.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(VoteOnProposalOutputSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'IllegalActionException',
          content: { 'application/json': { schema: resolver(IllegalActionExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceErrorException',
          content: {
            'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ networkId: z.string().min(1).max(32), proposalId: z.string().min(1).max(32) }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        VoterMemberId: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The unique identifier of the member casting the vote. ' }),
        Vote: z.enum(['YES', 'NO']).meta({ description: ' The value of the vote. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
