import { t, type UnwrapSchema } from 'elysia'
import {
  ActiveDirectoryConfigurationSchema,
  AutomaticTerminationModeSchema,
  ComputeFarmConfigurationSchema,
  EC2SubnetIdSchema,
  LaunchProfileProtocolVersionSchema,
  LicenseServiceConfigurationSchema,
  NewLaunchProfileMemberSchema,
  NewStudioMemberSchema,
  ScriptParameterKeyValueSchema,
  SecurityGroupIdSchema,
  SessionPersistenceModeSchema,
  SharedFileSystemConfigurationSchema,
  StreamConfigurationMaxSessionLengthInMinutesSchema,
  StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  StreamConfigurationSessionBackupSchema,
  StreamConfigurationSessionStorageSchema,
  StreamingClipboardModeSchema,
  StreamingImageIdListSchema,
  StreamingInstanceTypeListSchema,
  StringSchema,
  StudioComponentInitializationScriptSchema,
  StudioEncryptionConfigurationKeyArnSchema,
  StudioEncryptionConfigurationKeyTypeSchema,
  VolumeConfigurationSchema,
} from '../../components/schemas'

export const _20200801Model = {
  ListEulaAcceptancesParams: t.Object({ studioId: t.String() }),
  ListEulaAcceptancesQuery: t.Object({
    eulaIds: t.Optional(t.Array(t.String())),
    nextToken: t.Optional(t.String()),
  }),
  ListEulaAcceptancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptEulasParams: t.Object({ studioId: t.String() }),
  AcceptEulasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  AcceptEulasBody: t.Object({
    eulaIds: t.Optional(t.Array(StringSchema, { description: 'The EULA ID.' })),
  }),
  ListLaunchProfilesParams: t.Object({ studioId: t.String() }),
  ListLaunchProfilesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    principalId: t.Optional(t.String()),
    states: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CREATE_IN_PROGRESS',
            'READY',
            'UPDATE_IN_PROGRESS',
            'DELETE_IN_PROGRESS',
            'DELETED',
            'DELETE_FAILED',
            'CREATE_FAILED',
            'UPDATE_FAILED',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  ListLaunchProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLaunchProfileParams: t.Object({ studioId: t.String() }),
  CreateLaunchProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateLaunchProfileBody: t.Object({
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description: 'A human-readable description of the launch profile.',
      }),
    ),
    ec2SubnetIds: t.Array(EC2SubnetIdSchema, {
      minItems: 0,
      maxItems: 6,
      description:
        'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
    }),
    launchProfileProtocolVersions: t.Array(LaunchProfileProtocolVersionSchema, {
      description:
        'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 64,
      description: 'The name for the launch profile.',
    }),
    streamConfiguration: t.Object(
      {
        automaticTerminationMode: t.Optional(
          t.Intersect([AutomaticTerminationModeSchema, t.Unknown()]),
        ),
        clipboardMode: t.Optional(t.Intersect([StreamingClipboardModeSchema, t.Unknown()])),
        ec2InstanceTypes: t.Optional(t.Intersect([StreamingInstanceTypeListSchema, t.Unknown()])),
        maxSessionLengthInMinutes: t.Optional(
          t.Intersect([StreamConfigurationMaxSessionLengthInMinutesSchema, t.Unknown()]),
        ),
        maxStoppedSessionLengthInMinutes: t.Optional(
          t.Intersect([StreamConfigurationMaxStoppedSessionLengthInMinutesSchema, t.Unknown()]),
        ),
        sessionBackup: t.Optional(
          t.Intersect([StreamConfigurationSessionBackupSchema, t.Unknown()]),
        ),
        sessionPersistenceMode: t.Optional(
          t.Intersect([SessionPersistenceModeSchema, t.Unknown()]),
        ),
        sessionStorage: t.Optional(
          t.Intersect([StreamConfigurationSessionStorageSchema, t.Unknown()]),
        ),
        streamingImageIds: t.Optional(t.Intersect([StreamingImageIdListSchema, t.Unknown()])),
        volumeConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
      },
      {
        description: 'Configuration for streaming workstations created using this launch profile.',
      },
    ),
    studioComponentIds: t.Array(StringSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'Unique identifiers for a collection of studio components that can be used with this launch profile.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
  }),
  ListStreamingImagesParams: t.Object({ studioId: t.String() }),
  ListStreamingImagesQuery: t.Object({
    nextToken: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  }),
  ListStreamingImagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStreamingImageParams: t.Object({ studioId: t.String() }),
  CreateStreamingImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateStreamingImageBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
    ),
    ec2ImageId: t.String({
      pattern: '^ami-[0-9A-z]+$',
      description: 'The ID of an EC2 machine image with which to create this streaming image.',
    }),
    name: t.String({
      minLength: 0,
      maxLength: 64,
      description: 'A friendly name for a streaming image resource.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
  }),
  ListStreamingSessionsParams: t.Object({ studioId: t.String() }),
  ListStreamingSessionsQuery: t.Object({
    createdBy: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    ownedBy: t.Optional(t.String()),
    sessionIds: t.Optional(t.String()),
  }),
  ListStreamingSessionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStreamingSessionParams: t.Object({ studioId: t.String() }),
  CreateStreamingSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateStreamingSessionBody: t.Object({
    ec2InstanceType: t.Optional(
      t.UnionEnum(
        [
          'g4dn.xlarge',
          'g4dn.2xlarge',
          'g4dn.4xlarge',
          'g4dn.8xlarge',
          'g4dn.12xlarge',
          'g4dn.16xlarge',
          'g3.4xlarge',
          'g3s.xlarge',
          'g5.xlarge',
          'g5.2xlarge',
          'g5.4xlarge',
          'g5.8xlarge',
          'g5.16xlarge',
        ],
        {
          description: 'The EC2 Instance type used for the streaming session.',
          default: undefined,
        },
      ),
    ),
    launchProfileId: t.String({
      description:
        'The ID of the launch profile used to control access from the streaming session.',
    }),
    ownedBy: t.Optional(
      t.String({
        description:
          'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
      }),
    ),
    streamingImageId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]*$',
        minLength: 0,
        maxLength: 22,
        description: 'The ID of the streaming image.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
  }),
  CreateStreamingSessionStreamParams: t.Object({ sessionId: t.String(), studioId: t.String() }),
  CreateStreamingSessionStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateStreamingSessionStreamBody: t.Object({
    expirationInSeconds: t.Optional(
      t.Integer({ minimum: 60, maximum: 3600, description: 'The expiration time in seconds.' }),
    ),
  }),
  ListStudiosQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListStudiosHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStudioHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateStudioBody: t.Object({
    adminRoleArn: t.String({
      minLength: 0,
      maxLength: 2048,
      description:
        'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
    }),
    displayName: t.String({
      minLength: 0,
      maxLength: 64,
      description: 'A friendly name for the studio.',
    }),
    studioEncryptionConfiguration: t.Optional(
      t.Object(
        {
          keyArn: t.Optional(t.Intersect([StudioEncryptionConfigurationKeyArnSchema, t.Unknown()])),
          keyType: t.Optional(
            t.Intersect([StudioEncryptionConfigurationKeyTypeSchema, t.Unknown()]),
          ),
        },
        { description: 'Configuration of the encryption method that is used for the studio.' },
      ),
    ),
    studioName: t.String({
      pattern: '^[a-z0-9]*$',
      minLength: 3,
      maxLength: 64,
      description:
        'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
    userRoleArn: t.String({
      minLength: 0,
      maxLength: 2048,
      description:
        'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
    }),
  }),
  ListStudioComponentsParams: t.Object({ studioId: t.String() }),
  ListStudioComponentsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    states: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'CREATE_IN_PROGRESS',
            'READY',
            'UPDATE_IN_PROGRESS',
            'DELETE_IN_PROGRESS',
            'DELETED',
            'DELETE_FAILED',
            'CREATE_FAILED',
            'UPDATE_FAILED',
          ],
          {
            description:
              '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
            default: undefined,
          },
        ),
      ),
    ),
    types: t.Optional(
      t.Array(
        t.UnionEnum(
          ['ACTIVE_DIRECTORY', 'SHARED_FILE_SYSTEM', 'COMPUTE_FARM', 'LICENSE_SERVICE', 'CUSTOM'],
          { default: undefined },
        ),
      ),
    ),
  }),
  ListStudioComponentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateStudioComponentParams: t.Object({ studioId: t.String() }),
  CreateStudioComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  CreateStudioComponentBody: t.Object({
    configuration: t.Optional(
      t.Object(
        {
          activeDirectoryConfiguration: t.Optional(
            t.Intersect([ActiveDirectoryConfigurationSchema, t.Unknown()]),
          ),
          computeFarmConfiguration: t.Optional(
            t.Intersect([ComputeFarmConfigurationSchema, t.Unknown()]),
          ),
          licenseServiceConfiguration: t.Optional(
            t.Intersect([LicenseServiceConfigurationSchema, t.Unknown()]),
          ),
          sharedFileSystemConfiguration: t.Optional(
            t.Intersect([SharedFileSystemConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'The configuration of the studio component, based on component type.' },
      ),
    ),
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
    ),
    ec2SecurityGroupIds: t.Optional(
      t.Array(SecurityGroupIdSchema, {
        minItems: 0,
        maxItems: 30,
        description: 'The EC2 security groups that control access to the studio component.',
      }),
    ),
    initializationScripts: t.Optional(
      t.Array(StudioComponentInitializationScriptSchema, {
        description: 'Initialization scripts for studio components.',
      }),
    ),
    name: t.String({
      minLength: 0,
      maxLength: 64,
      description: 'The name for the studio component.',
    }),
    runtimeRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
      }),
    ),
    scriptParameters: t.Optional(
      t.Array(ScriptParameterKeyValueSchema, {
        minItems: 0,
        maxItems: 30,
        description: 'Parameters for the studio component scripts.',
      }),
    ),
    secureInitializationRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
      }),
    ),
    subtype: t.Optional(
      t.UnionEnum(
        ['AWS_MANAGED_MICROSOFT_AD', 'AMAZON_FSX_FOR_WINDOWS', 'AMAZON_FSX_FOR_LUSTRE', 'CUSTOM'],
        { description: 'The specific subtype of a studio component.', default: undefined },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
    type: t.UnionEnum(
      ['ACTIVE_DIRECTORY', 'SHARED_FILE_SYSTEM', 'COMPUTE_FARM', 'LICENSE_SERVICE', 'CUSTOM'],
      { description: 'The type of the studio component.', default: undefined },
    ),
  }),
  GetLaunchProfileParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  GetLaunchProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLaunchProfileParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  DeleteLaunchProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateLaunchProfileParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  UpdateLaunchProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateLaunchProfileBody: t.Object({
    description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 256,
        description: 'A human-readable description of the launch profile.',
      }),
    ),
    launchProfileProtocolVersions: t.Optional(
      t.Array(LaunchProfileProtocolVersionSchema, {
        description:
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
      }),
    ),
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 64, description: 'The name for the launch profile.' }),
    ),
    streamConfiguration: t.Optional(
      t.Object(
        {
          automaticTerminationMode: t.Optional(
            t.Intersect([AutomaticTerminationModeSchema, t.Unknown()]),
          ),
          clipboardMode: t.Optional(t.Intersect([StreamingClipboardModeSchema, t.Unknown()])),
          ec2InstanceTypes: t.Optional(t.Intersect([StreamingInstanceTypeListSchema, t.Unknown()])),
          maxSessionLengthInMinutes: t.Optional(
            t.Intersect([StreamConfigurationMaxSessionLengthInMinutesSchema, t.Unknown()]),
          ),
          maxStoppedSessionLengthInMinutes: t.Optional(
            t.Intersect([StreamConfigurationMaxStoppedSessionLengthInMinutesSchema, t.Unknown()]),
          ),
          sessionBackup: t.Optional(
            t.Intersect([StreamConfigurationSessionBackupSchema, t.Unknown()]),
          ),
          sessionPersistenceMode: t.Optional(
            t.Intersect([SessionPersistenceModeSchema, t.Unknown()]),
          ),
          sessionStorage: t.Optional(
            t.Intersect([StreamConfigurationSessionStorageSchema, t.Unknown()]),
          ),
          streamingImageIds: t.Optional(t.Intersect([StreamingImageIdListSchema, t.Unknown()])),
          volumeConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
        },
        {
          description:
            'Configuration for streaming workstations created using this launch profile.',
        },
      ),
    ),
    studioComponentIds: t.Optional(
      t.Array(StringSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
      }),
    ),
  }),
  GetLaunchProfileMemberParams: t.Object({
    launchProfileId: t.String(),
    principalId: t.String(),
    studioId: t.String(),
  }),
  GetLaunchProfileMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteLaunchProfileMemberParams: t.Object({
    launchProfileId: t.String(),
    principalId: t.String(),
    studioId: t.String(),
  }),
  DeleteLaunchProfileMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateLaunchProfileMemberParams: t.Object({
    launchProfileId: t.String(),
    principalId: t.String(),
    studioId: t.String(),
  }),
  UpdateLaunchProfileMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateLaunchProfileMemberBody: t.Object({
    persona: t.Literal('USER', { description: 'The persona.' }),
  }),
  GetStreamingImageParams: t.Object({ streamingImageId: t.String(), studioId: t.String() }),
  GetStreamingImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStreamingImageParams: t.Object({ streamingImageId: t.String(), studioId: t.String() }),
  DeleteStreamingImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStreamingImageParams: t.Object({ streamingImageId: t.String(), studioId: t.String() }),
  UpdateStreamingImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStreamingImageBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
    ),
    name: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description: 'A friendly name for a streaming image resource.',
      }),
    ),
  }),
  GetStreamingSessionParams: t.Object({ sessionId: t.String(), studioId: t.String() }),
  GetStreamingSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStreamingSessionParams: t.Object({ sessionId: t.String(), studioId: t.String() }),
  DeleteStreamingSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  GetStudioParams: t.Object({ studioId: t.String() }),
  GetStudioHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStudioParams: t.Object({ studioId: t.String() }),
  DeleteStudioHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStudioParams: t.Object({ studioId: t.String() }),
  UpdateStudioHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStudioBody: t.Object({
    adminRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
      }),
    ),
    displayName: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'A friendly name for the studio.' }),
    ),
    userRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
      }),
    ),
  }),
  GetStudioComponentParams: t.Object({ studioComponentId: t.String(), studioId: t.String() }),
  GetStudioComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStudioComponentParams: t.Object({ studioComponentId: t.String(), studioId: t.String() }),
  DeleteStudioComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStudioComponentParams: t.Object({ studioComponentId: t.String(), studioId: t.String() }),
  UpdateStudioComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  UpdateStudioComponentBody: t.Object({
    configuration: t.Optional(
      t.Object(
        {
          activeDirectoryConfiguration: t.Optional(
            t.Intersect([ActiveDirectoryConfigurationSchema, t.Unknown()]),
          ),
          computeFarmConfiguration: t.Optional(
            t.Intersect([ComputeFarmConfigurationSchema, t.Unknown()]),
          ),
          licenseServiceConfiguration: t.Optional(
            t.Intersect([LicenseServiceConfigurationSchema, t.Unknown()]),
          ),
          sharedFileSystemConfiguration: t.Optional(
            t.Intersect([SharedFileSystemConfigurationSchema, t.Unknown()]),
          ),
        },
        { description: 'The configuration of the studio component, based on component type.' },
      ),
    ),
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
    ),
    ec2SecurityGroupIds: t.Optional(
      t.Array(SecurityGroupIdSchema, {
        minItems: 0,
        maxItems: 30,
        description: 'The EC2 security groups that control access to the studio component.',
      }),
    ),
    initializationScripts: t.Optional(
      t.Array(StudioComponentInitializationScriptSchema, {
        description: 'Initialization scripts for studio components.',
      }),
    ),
    name: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name for the studio component.' }),
    ),
    runtimeRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
      }),
    ),
    scriptParameters: t.Optional(
      t.Array(ScriptParameterKeyValueSchema, {
        minItems: 0,
        maxItems: 30,
        description: 'Parameters for the studio component scripts.',
      }),
    ),
    secureInitializationRoleArn: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description:
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
      }),
    ),
    subtype: t.Optional(
      t.UnionEnum(
        ['AWS_MANAGED_MICROSOFT_AD', 'AMAZON_FSX_FOR_WINDOWS', 'AMAZON_FSX_FOR_LUSTRE', 'CUSTOM'],
        { description: 'The specific subtype of a studio component.', default: undefined },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['ACTIVE_DIRECTORY', 'SHARED_FILE_SYSTEM', 'COMPUTE_FARM', 'LICENSE_SERVICE', 'CUSTOM'],
        { description: 'The type of the studio component.', default: undefined },
      ),
    ),
  }),
  GetStudioMemberParams: t.Object({ principalId: t.String(), studioId: t.String() }),
  GetStudioMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStudioMemberParams: t.Object({ principalId: t.String(), studioId: t.String() }),
  DeleteStudioMemberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  GetEulaParams: t.Object({ eulaId: t.String() }),
  GetEulaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetLaunchProfileDetailsParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  GetLaunchProfileDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetLaunchProfileInitializationParams: t.Object({
    launchProfileId: t.String(),
    studioId: t.String(),
  }),
  GetLaunchProfileInitializationQuery: t.Object({
    launchProfileProtocolVersions: t.Array(t.String()),
    launchPurpose: t.String(),
    platform: t.String(),
  }),
  GetLaunchProfileInitializationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStreamingSessionBackupParams: t.Object({ backupId: t.String(), studioId: t.String() }),
  GetStreamingSessionBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetStreamingSessionStreamParams: t.Object({
    sessionId: t.String(),
    streamId: t.String(),
    studioId: t.String(),
  }),
  GetStreamingSessionStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEulasQuery: t.Object({
    eulaIds: t.Optional(t.Array(t.String())),
    nextToken: t.Optional(t.String()),
  }),
  ListEulasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLaunchProfileMembersParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  ListLaunchProfileMembersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListLaunchProfileMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutLaunchProfileMembersParams: t.Object({ launchProfileId: t.String(), studioId: t.String() }),
  PutLaunchProfileMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  PutLaunchProfileMembersBody: t.Object({
    identityStoreId: t.String({ description: 'The ID of the identity store.' }),
    members: t.Array(NewLaunchProfileMemberSchema, {
      minItems: 1,
      maxItems: 20,
      description: 'A list of members.',
    }),
  }),
  ListStreamingSessionBackupsParams: t.Object({ studioId: t.String() }),
  ListStreamingSessionBackupsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    ownedBy: t.Optional(t.String()),
  }),
  ListStreamingSessionBackupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListStudioMembersParams: t.Object({ studioId: t.String() }),
  ListStudioMembersQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
  }),
  ListStudioMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutStudioMembersParams: t.Object({ studioId: t.String() }),
  PutStudioMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  PutStudioMembersBody: t.Object({
    identityStoreId: t.String({ description: 'The ID of the identity store.' }),
    members: t.Array(NewStudioMemberSchema, {
      minItems: 1,
      maxItems: 20,
      description: 'A list of members.',
    }),
  }),
  ListTagsForResourceParams: t.Object({ resourceArn: t.String() }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({ resourceArn: t.String() }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
      }),
    ),
  }),
  StartStreamingSessionParams: t.Object({ sessionId: t.String(), studioId: t.String() }),
  StartStreamingSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  StartStreamingSessionBody: t.Object({
    backupId: t.Optional(t.String({ description: 'The ID of the backup.' })),
  }),
  StartStudioSSOConfigurationRepairParams: t.Object({ studioId: t.String() }),
  StartStudioSSOConfigurationRepairHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  StopStreamingSessionParams: t.Object({ sessionId: t.String(), studioId: t.String() }),
  StopStreamingSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-token': t.Optional(t.String({ minLength: 1, maxLength: 64 })),
  }),
  StopStreamingSessionBody: t.Object({
    volumeRetentionMode: t.Optional(
      t.UnionEnum(['RETAIN', 'DELETE'], {
        description:
          'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        default: undefined,
      }),
    ),
  }),
} as const

export type _20200801Model = {
  [k in keyof typeof _20200801Model]: UnwrapSchema<(typeof _20200801Model)[k]>
}
