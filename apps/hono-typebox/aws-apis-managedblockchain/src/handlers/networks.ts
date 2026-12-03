import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagValueSchema,
  NetworkMemberNameStringSchema,
  DescriptionStringSchema,
  MemberFrameworkConfigurationSchema,
  MemberLogPublishingConfigurationSchema,
  InputTagMapSchema,
  ArnStringSchema,
  NetworkFabricConfigurationSchema,
  ApprovalThresholdPolicySchema,
  InstanceTypeStringSchema,
  AvailabilityZoneStringSchema,
  NodeLogPublishingConfigurationSchema,
  StateDBTypeSchema,
  InviteActionListSchema,
  RemoveActionListSchema,
  MemberFabricLogPublishingConfigurationSchema,
  NodeFabricLogPublishingConfigurationSchema,
} from '../components'

export const networksHandler = new Hono()
  .get(
    '/networks/:networkId/members',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('CREATING'),
            Type.Literal('AVAILABLE'),
            Type.Literal('CREATE_FAILED'),
            Type.Literal('UPDATING'),
            Type.Literal('DELETING'),
            Type.Literal('DELETED'),
            Type.Literal('INACCESSIBLE_ENCRYPTION_KEY'),
          ]),
        ),
        isOwned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 128 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/members',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientRequestToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        }),
        InvitationId: Type.String({
          minLength: 1,
          maxLength: 32,
          description:
            'The unique identifier of the invitation that is sent to the member to join the network.',
        }),
        MemberConfiguration: Type.Object(
          {
            Name: Type.Optional(
              Type.Intersect([
                NetworkMemberNameStringSchema,
                Type.Any({ description: 'The name of the member.' }),
              ]),
            ),
            Description: Type.Optional(
              Type.Intersect([
                DescriptionStringSchema,
                Type.Any({ description: 'An optional description of the member.' }),
              ]),
            ),
            FrameworkConfiguration: Type.Optional(
              Type.Intersect([
                MemberFrameworkConfigurationSchema,
                Type.Any({
                  description:
                    'Configuration properties of the blockchain framework relevant to the member.',
                }),
              ]),
            ),
            LogPublishingConfiguration: Type.Optional(
              Type.Intersect([
                MemberLogPublishingConfigurationSchema,
                Type.Any({
                  description:
                    'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                }),
              ]),
            ),
            Tags: Type.Optional(
              Type.Intersect([
                InputTagMapSchema,
                Type.Any({
                  description:
                    '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                }),
              ]),
            ),
            KmsKeyArn: Type.Optional(
              Type.Intersect([
                ArnStringSchema,
                Type.Any({
                  description:
                    '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        framework: Type.Optional(
          Type.Union([Type.Literal('HYPERLEDGER_FABRIC'), Type.Literal('ETHEREUM')]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('CREATING'),
            Type.Literal('AVAILABLE'),
            Type.Literal('CREATE_FAILED'),
            Type.Literal('DELETING'),
            Type.Literal('DELETED'),
          ]),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 128 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientRequestToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'This is a unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than once. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the Amazon Web Services CLI. ',
        }),
        Name: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 64,
          description: 'The name of the network.',
        }),
        Description: Type.Optional(
          Type.String({ maxLength: 128, description: 'An optional description for the network.' }),
        ),
        Framework: Type.Union([Type.Literal('HYPERLEDGER_FABRIC'), Type.Literal('ETHEREUM')], {
          description: 'The blockchain framework that the network uses.',
        }),
        FrameworkVersion: Type.String({
          minLength: 1,
          maxLength: 8,
          description: 'The version of the blockchain framework that the network uses.',
        }),
        FrameworkConfiguration: Type.Optional(
          Type.Object(
            {
              Fabric: Type.Optional(
                Type.Intersect([
                  NetworkFabricConfigurationSchema,
                  Type.Any({
                    description:
                      ' Hyperledger Fabric configuration properties for a Managed Blockchain network that uses Hyperledger Fabric. ',
                  }),
                ]),
              ),
            },
            {
              description:
                ' Configuration properties relevant to the network for the blockchain framework that the network uses. ',
            },
          ),
        ),
        VotingPolicy: Type.Object(
          {
            ApprovalThresholdPolicy: Type.Optional(
              Type.Intersect([
                ApprovalThresholdPolicySchema,
                Type.Any({
                  description:
                    'Defines the rules for the network for voting on proposals, such as the percentage of <code>YES</code> votes required for the proposal to be approved and the duration of the proposal. The policy applies to all proposals and is specified when the network is created.',
                }),
              ]),
            ),
          },
          {
            description:
              '<p> The voting rules for the network to decide if a proposal is accepted </p> <p>Applies only to Hyperledger Fabric.</p>',
          },
        ),
        MemberConfiguration: Type.Object(
          {
            Name: Type.Optional(
              Type.Intersect([
                NetworkMemberNameStringSchema,
                Type.Any({ description: 'The name of the member.' }),
              ]),
            ),
            Description: Type.Optional(
              Type.Intersect([
                DescriptionStringSchema,
                Type.Any({ description: 'An optional description of the member.' }),
              ]),
            ),
            FrameworkConfiguration: Type.Optional(
              Type.Intersect([
                MemberFrameworkConfigurationSchema,
                Type.Any({
                  description:
                    'Configuration properties of the blockchain framework relevant to the member.',
                }),
              ]),
            ),
            LogPublishingConfiguration: Type.Optional(
              Type.Intersect([
                MemberLogPublishingConfigurationSchema,
                Type.Any({
                  description:
                    'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
                }),
              ]),
            ),
            Tags: Type.Optional(
              Type.Intersect([
                InputTagMapSchema,
                Type.Any({
                  description:
                    '<p>Tags assigned to the member. Tags consist of a key and optional value. </p> <p>When specifying tags during creation, you can specify multiple key-value pairs in a single request, with an overall maximum of 50 tags added to each resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
                }),
              ]),
            ),
            KmsKeyArn: Type.Optional(
              Type.Intersect([
                ArnStringSchema,
                Type.Any({
                  description:
                    '<p>The Amazon Resource Name (ARN) of the customer managed key in Key Management Service (KMS) to use for encryption at rest in the member. This parameter is inherited by any nodes that this member creates. For more information, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-encryption-at-rest.html">Encryption at Rest</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p> <p>Use one of the following options to specify this parameter:</p> <ul> <li> <p> <b>Undefined or empty string</b> - By default, use an KMS key that is owned and managed by Amazon Web Services on your behalf.</p> </li> <li> <p> <b>A valid symmetric customer managed KMS key</b> - Use the specified KMS key in your account that you create, own, and manage.</p> <p>Amazon Managed Blockchain doesn\'t support asymmetric keys. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symmetric-asymmetric.html">Using symmetric and asymmetric keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p>The following is an example of a KMS key ARN: <code>arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code> </p> </li> </ul>',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Configuration properties of the member.</p> <p>Applies only to Hyperledger Fabric.</p>',
          },
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              '<p>Tags to assign to the network.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/nodes',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'query',
      Type.Object({
        memberId: Type.Optional(Type.String({ minLength: 1, maxLength: 32 })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('CREATING'),
            Type.Literal('AVAILABLE'),
            Type.Literal('UNHEALTHY'),
            Type.Literal('CREATE_FAILED'),
            Type.Literal('UPDATING'),
            Type.Literal('DELETING'),
            Type.Literal('DELETED'),
            Type.Literal('FAILED'),
            Type.Literal('INACCESSIBLE_ENCRYPTION_KEY'),
          ]),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 20,
              () => 'must be <= 20',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 128 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/nodes',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientRequestToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        }),
        MemberId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description:
              '<p>The unique identifier of the member that owns this node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        ),
        NodeConfiguration: Type.Object(
          {
            InstanceType: Type.Optional(
              Type.Intersect([
                InstanceTypeStringSchema,
                Type.Any({
                  description: 'The Amazon Managed Blockchain instance type for the node.',
                }),
              ]),
            ),
            AvailabilityZone: Type.Optional(
              Type.Intersect([
                AvailabilityZoneStringSchema,
                Type.Any({
                  description:
                    'The Availability Zone in which the node exists. Required for Ethereum nodes. ',
                }),
              ]),
            ),
            LogPublishingConfiguration: Type.Optional(
              Type.Intersect([
                NodeLogPublishingConfigurationSchema,
                Type.Any({
                  description:
                    'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain. ',
                }),
              ]),
            ),
            StateDB: Type.Optional(
              Type.Intersect([
                StateDBTypeSchema,
                Type.Any({
                  description:
                    '<p>The state database that the node uses. Values are <code>LevelDB</code> or <code>CouchDB</code>. When using an Amazon Managed Blockchain network with Hyperledger Fabric version 1.4 or later, the default is <code>CouchDB</code>.</p> <p>Applies only to Hyperledger Fabric.</p>',
                }),
              ]),
            ),
          },
          { description: 'Configuration properties of a node.' },
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              '<p>Tags to assign to the node.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 128 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/proposals',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientRequestToken: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the operation. An idempotent operation completes no more than one time. This identifier is required only if you make a service request directly using an HTTP client. It is generated automatically if you use an Amazon Web Services SDK or the CLI.',
        }),
        MemberId: Type.String({
          minLength: 1,
          maxLength: 32,
          description:
            'The unique identifier of the member that is creating the proposal. This identifier is especially useful for identifying the member making the proposal when multiple members exist in a single Amazon Web Services account.',
        }),
        Actions: Type.Object(
          {
            Invitations: Type.Optional(
              Type.Intersect([
                InviteActionListSchema,
                Type.Any({
                  description:
                    ' The actions to perform for an <code>APPROVED</code> proposal to invite an Amazon Web Services account to create a member and join the network. ',
                }),
              ]),
            ),
            Removals: Type.Optional(
              Type.Intersect([
                RemoveActionListSchema,
                Type.Any({
                  description:
                    ' The actions to perform for an <code>APPROVED</code> proposal to remove a member from the network, which deletes the member and all associated member resources from the network. ',
                }),
              ]),
            ),
          },
          {
            description:
              '<p> The actions to carry out if a proposal is <code>APPROVED</code>. </p> <p>Applies only to Hyperledger Fabric.</p>',
          },
        ),
        Description: Type.Optional(
          Type.String({
            maxLength: 128,
            description:
              'A description for the proposal that is visible to voting members, for example, "Proposal to add Example Corp. as member."',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description:
              '<p>Tags to assign to the proposal.</p> <p> Each tag consists of a key and an optional value. You can specify multiple key-value pairs in a single request with an overall maximum of 50 tags allowed per resource.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/managed-blockchain/latest/ethereum-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Ethereum Developer Guide</i>, or <a href="https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/tagging-resources.html">Tagging Resources</a> in the <i>Amazon Managed Blockchain Hyperledger Fabric Developer Guide</i>.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        memberId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        memberId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networks/:networkId/members/:memberId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        memberId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LogPublishingConfiguration: Type.Optional(
          Type.Object(
            {
              Fabric: Type.Optional(
                Type.Intersect([
                  MemberFabricLogPublishingConfigurationSchema,
                  Type.Any({
                    description:
                      'Configuration properties for logging events associated with a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configuration properties for logging events associated with a member of a Managed Blockchain network.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        nodeId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ memberId: Type.Optional(Type.String({ minLength: 1, maxLength: 32 })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/networks/:networkId/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        nodeId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ memberId: Type.Optional(Type.String({ minLength: 1, maxLength: 32 })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/networks/:networkId/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        nodeId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MemberId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 32,
            description:
              '<p>The unique identifier of the member that owns the node.</p> <p>Applies only to Hyperledger Fabric.</p>',
          }),
        ),
        LogPublishingConfiguration: Type.Optional(
          Type.Object(
            {
              Fabric: Type.Optional(
                Type.Intersect([
                  NodeFabricLogPublishingConfigurationSchema,
                  Type.Any({
                    description:
                      'Configuration properties for logging events associated with a node that is owned by a member of a Managed Blockchain network using the Hyperledger Fabric framework.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configuration properties for logging events associated with a peer node on a Hyperledger Fabric network on Managed Blockchain.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId',
    tbValidator('param', Type.Object({ networkId: Type.String({ minLength: 1, maxLength: 32 }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals/:proposalId',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        proposalId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/networks/:networkId/proposals/:proposalId/votes',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        proposalId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 128 })),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/networks/:networkId/proposals/:proposalId/votes',
    tbValidator(
      'param',
      Type.Object({
        networkId: Type.String({ minLength: 1, maxLength: 32 }),
        proposalId: Type.String({ minLength: 1, maxLength: 32 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        VoterMemberId: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The unique identifier of the member casting the vote. ',
        }),
        Vote: Type.Union([Type.Literal('YES'), Type.Literal('NO')], {
          description: ' The value of the vote. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
