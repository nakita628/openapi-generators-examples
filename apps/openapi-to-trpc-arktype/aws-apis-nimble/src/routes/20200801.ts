import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptEulasResponseSchema,
  ActiveDirectoryConfigurationSchema,
  AutomaticTerminationModeSchema,
  ComputeFarmConfigurationSchema,
  CreateLaunchProfileResponseSchema,
  CreateStreamingImageResponseSchema,
  CreateStreamingSessionResponseSchema,
  CreateStreamingSessionStreamResponseSchema,
  CreateStudioComponentResponseSchema,
  CreateStudioResponseSchema,
  DeleteLaunchProfileMemberResponseSchema,
  DeleteLaunchProfileResponseSchema,
  DeleteStreamingImageResponseSchema,
  DeleteStreamingSessionResponseSchema,
  DeleteStudioComponentResponseSchema,
  DeleteStudioMemberResponseSchema,
  DeleteStudioResponseSchema,
  EC2SubnetIdSchema,
  GetEulaResponseSchema,
  GetLaunchProfileDetailsResponseSchema,
  GetLaunchProfileInitializationResponseSchema,
  GetLaunchProfileMemberResponseSchema,
  GetLaunchProfileResponseSchema,
  GetStreamingImageResponseSchema,
  GetStreamingSessionBackupResponseSchema,
  GetStreamingSessionResponseSchema,
  GetStreamingSessionStreamResponseSchema,
  GetStudioComponentResponseSchema,
  GetStudioMemberResponseSchema,
  GetStudioResponseSchema,
  LaunchProfileProtocolVersionSchema,
  LaunchProfileStateSchema,
  LicenseServiceConfigurationSchema,
  ListEulaAcceptancesResponseSchema,
  ListEulasResponseSchema,
  ListLaunchProfileMembersResponseSchema,
  ListLaunchProfilesResponseSchema,
  ListStreamingImagesResponseSchema,
  ListStreamingSessionBackupsResponseSchema,
  ListStreamingSessionsResponseSchema,
  ListStudioComponentsResponseSchema,
  ListStudioMembersResponseSchema,
  ListStudiosResponseSchema,
  ListTagsForResourceResponseSchema,
  NewLaunchProfileMemberSchema,
  NewStudioMemberSchema,
  PutLaunchProfileMembersResponseSchema,
  PutStudioMembersResponseSchema,
  ScriptParameterKeyValueSchema,
  SecurityGroupIdSchema,
  SessionPersistenceModeSchema,
  SharedFileSystemConfigurationSchema,
  StartStreamingSessionResponseSchema,
  StartStudioSSOConfigurationRepairResponseSchema,
  StopStreamingSessionResponseSchema,
  StreamConfigurationMaxSessionLengthInMinutesSchema,
  StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  StreamConfigurationSessionBackupSchema,
  StreamConfigurationSessionStorageSchema,
  StreamingClipboardModeSchema,
  StreamingImageIdListSchema,
  StreamingInstanceTypeListSchema,
  StringSchema,
  StudioComponentInitializationScriptSchema,
  StudioComponentStateSchema,
  StudioComponentTypeSchema,
  StudioEncryptionConfigurationKeyArnSchema,
  StudioEncryptionConfigurationKeyTypeSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
  UpdateLaunchProfileMemberResponseSchema,
  UpdateLaunchProfileResponseSchema,
  UpdateStreamingImageResponseSchema,
  UpdateStudioComponentResponseSchema,
  UpdateStudioResponseSchema,
  VolumeConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const _20200801Router = t.router({
  get20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      type({ 'eulaIds?': type(StringSchema).array(), 'nextToken?': 'string', studioId: 'string' }),
    )
    .output(ListEulaAcceptancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdEulaAcceptances: t.procedure
    .input(
      type({ studioId: 'string', 'eulaIds?': type(StringSchema).array().describe('The EULA ID.') }),
    )
    .output(AcceptEulasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'principalId?': 'string',
        'states?': type(LaunchProfileStateSchema).array(),
        studioId: 'string',
      }),
    )
    .output(ListLaunchProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfiles: t.procedure
    .input(
      type({
        studioId: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A human-readable description of the launch profile.'),
        ec2SubnetIds: type(type(EC2SubnetIdSchema).array())
          .and(type('0 <= unknown[] <= 6'))
          .describe(
            'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
          ),
        launchProfileProtocolVersions: type(LaunchProfileProtocolVersionSchema)
          .array()
          .describe(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name for the launch profile.'),
        streamConfiguration: type({
          'automaticTerminationMode?': type(AutomaticTerminationModeSchema).and(
            type('unknown').describe(
              '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
            ),
          ),
          'clipboardMode?': type(StreamingClipboardModeSchema).and(
            type('unknown').describe(
              'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
            ),
          ),
          'ec2InstanceTypes?': type(StreamingInstanceTypeListSchema).and(
            type('unknown').describe(
              'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
            ),
          ),
          'maxSessionLengthInMinutes?': type(
            StreamConfigurationMaxSessionLengthInMinutesSchema,
          ).and(
            type('unknown').describe(
              'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
            ),
          ),
          'maxStoppedSessionLengthInMinutes?': type(
            StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
          ).and(
            type('unknown').describe(
              '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
            ),
          ),
          'sessionBackup?': type(StreamConfigurationSessionBackupSchema).and(
            type('unknown').describe(
              'Configures how streaming sessions are backed up when launched from this launch profile.',
            ),
          ),
          'sessionPersistenceMode?': type(SessionPersistenceModeSchema).and(
            type('unknown').describe(
              'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
            ),
          ),
          'sessionStorage?': type(StreamConfigurationSessionStorageSchema).and(
            type('unknown').describe(
              'The upload storage for a streaming workstation that is created using this launch profile.',
            ),
          ),
          'streamingImageIds?': type(StreamingImageIdListSchema).and(
            type('unknown').describe(
              'The streaming images that users can select from when launching a streaming session with this launch profile.',
            ),
          ),
          'volumeConfiguration?': type(VolumeConfigurationSchema).and(
            type('unknown').describe(
              '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
            ),
          ),
        }).describe('Configuration for streaming workstations created using this launch profile.'),
        studioComponentIds: type(type(StringSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      }),
    )
    .output(CreateLaunchProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImages: t.procedure
    .input(type({ 'nextToken?': 'string', 'owner?': 'string', studioId: 'string' }))
    .output(ListStreamingImagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingImages: t.procedure
    .input(
      type({
        studioId: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description.'),
        ec2ImageId: type('string')
          .and(/^ami-[0-9A-z]+$/)
          .describe('The ID of an EC2 machine image with which to create this streaming image.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A friendly name for a streaming image resource.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      }),
    )
    .output(CreateStreamingImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      type({
        'createdBy?': 'string',
        'nextToken?': 'string',
        'ownedBy?': 'string',
        'sessionIds?': 'string',
        studioId: 'string',
      }),
    )
    .output(ListStreamingSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessions: t.procedure
    .input(
      type({
        studioId: 'string',
        'ec2InstanceType?': type(
          "'g4dn.xlarge' | 'g4dn.2xlarge' | 'g4dn.4xlarge' | 'g4dn.8xlarge' | 'g4dn.12xlarge' | 'g4dn.16xlarge' | 'g3.4xlarge' | 'g3s.xlarge' | 'g5.xlarge' | 'g5.2xlarge' | 'g5.4xlarge' | 'g5.8xlarge' | 'g5.16xlarge'",
        ).describe('The EC2 Instance type used for the streaming session.'),
        launchProfileId: type('string').describe(
          'The ID of the launch profile used to control access from the streaming session.',
        ),
        'ownedBy?': type('string').describe(
          'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        ),
        'streamingImageId?': type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
          .describe('The ID of the streaming image.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      }),
    )
    .output(CreateStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStreams: t.procedure
    .input(
      type({
        sessionId: 'string',
        studioId: 'string',
        'expirationInSeconds?': type('number.integer >= 60 & number.integer <= 3600').describe(
          'The expiration time in seconds.',
        ),
      }),
    )
    .output(CreateStreamingSessionStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Studios: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListStudiosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801Studios: t.procedure
    .input(
      type({
        adminRoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
          ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A friendly name for the studio.'),
        'studioEncryptionConfiguration?': type({
          'keyArn?': type(StudioEncryptionConfigurationKeyArnSchema).and(
            type('unknown').describe('The ARN for a KMS key that is used to encrypt studio data.'),
          ),
          'keyType?': type(StudioEncryptionConfigurationKeyTypeSchema).and(
            type('unknown').describe('The type of KMS key that is used to encrypt studio data.'),
          ),
        }).describe('Configuration of the encryption method that is used for the studio.'),
        studioName: type('string')
          .and(/^[a-z0-9]*$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
        userRoleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
          ),
      }),
    )
    .output(CreateStudioResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        'states?': type(StudioComponentStateSchema).array(),
        studioId: 'string',
        'types?': type(StudioComponentTypeSchema).array(),
      }),
    )
    .output(ListStudioComponentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStudioComponents: t.procedure
    .input(
      type({
        studioId: 'string',
        'configuration?': type({
          'activeDirectoryConfiguration?': type(ActiveDirectoryConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
            ),
          ),
          'computeFarmConfiguration?': type(ComputeFarmConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a render farm that is associated with a studio resource.',
            ),
          ),
          'licenseServiceConfiguration?': type(LicenseServiceConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a license service that is associated with a studio resource.',
            ),
          ),
          'sharedFileSystemConfiguration?': type(SharedFileSystemConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a shared file storage system that is associated with a studio resource.',
            ),
          ),
        }).describe('The configuration of the studio component, based on component type.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description.'),
        'ec2SecurityGroupIds?': type(type(SecurityGroupIdSchema).array())
          .and(type('0 <= unknown[] <= 30'))
          .describe('The EC2 security groups that control access to the studio component.'),
        'initializationScripts?': type(StudioComponentInitializationScriptSchema)
          .array()
          .describe('Initialization scripts for studio components.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name for the studio component.'),
        'runtimeRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        'scriptParameters?': type(type(ScriptParameterKeyValueSchema).array())
          .and(type('0 <= unknown[] <= 30'))
          .describe('Parameters for the studio component scripts.'),
        'secureInitializationRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        'subtype?': type(
          "'AWS_MANAGED_MICROSOFT_AD' | 'AMAZON_FSX_FOR_WINDOWS' | 'AMAZON_FSX_FOR_LUSTRE' | 'CUSTOM'",
        ).describe('The specific subtype of a studio component.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
        type: type(
          "'ACTIVE_DIRECTORY' | 'SHARED_FILE_SYSTEM' | 'COMPUTE_FARM' | 'LICENSE_SERVICE' | 'CUSTOM'",
        ).describe('The type of the studio component.'),
      }),
    )
    .output(CreateStudioComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(type({ launchProfileId: 'string', studioId: 'string' }))
    .output(GetLaunchProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(type({ launchProfileId: 'string', studioId: 'string' }))
    .output(DeleteLaunchProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileId: t.procedure
    .input(
      type({
        launchProfileId: 'string',
        studioId: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A human-readable description of the launch profile.'),
        'launchProfileProtocolVersions?': type(LaunchProfileProtocolVersionSchema)
          .array()
          .describe(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name for the launch profile.'),
        'streamConfiguration?': type({
          'automaticTerminationMode?': type(AutomaticTerminationModeSchema).and(
            type('unknown').describe(
              '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
            ),
          ),
          'clipboardMode?': type(StreamingClipboardModeSchema).and(
            type('unknown').describe(
              'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
            ),
          ),
          'ec2InstanceTypes?': type(StreamingInstanceTypeListSchema).and(
            type('unknown').describe(
              'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
            ),
          ),
          'maxSessionLengthInMinutes?': type(
            StreamConfigurationMaxSessionLengthInMinutesSchema,
          ).and(
            type('unknown').describe(
              'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
            ),
          ),
          'maxStoppedSessionLengthInMinutes?': type(
            StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
          ).and(
            type('unknown').describe(
              '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
            ),
          ),
          'sessionBackup?': type(StreamConfigurationSessionBackupSchema).and(
            type('unknown').describe(
              'Configures how streaming sessions are backed up when launched from this launch profile.',
            ),
          ),
          'sessionPersistenceMode?': type(SessionPersistenceModeSchema).and(
            type('unknown').describe(
              'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
            ),
          ),
          'sessionStorage?': type(StreamConfigurationSessionStorageSchema).and(
            type('unknown').describe(
              'The upload storage for a streaming workstation that is created using this launch profile.',
            ),
          ),
          'streamingImageIds?': type(StreamingImageIdListSchema).and(
            type('unknown').describe(
              'The streaming images that users can select from when launching a streaming session with this launch profile.',
            ),
          ),
          'volumeConfiguration?': type(VolumeConfigurationSchema).and(
            type('unknown').describe(
              '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
            ),
          ),
        }).describe('Configuration for streaming workstations created using this launch profile.'),
        'studioComponentIds?': type(type(StringSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          ),
      }),
    )
    .output(UpdateLaunchProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(type({ launchProfileId: 'string', principalId: 'string', studioId: 'string' }))
    .output(GetLaunchProfileMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(type({ launchProfileId: 'string', principalId: 'string', studioId: 'string' }))
    .output(DeleteLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId: t.procedure
    .input(
      type({
        launchProfileId: 'string',
        principalId: 'string',
        studioId: 'string',
        persona: type("'USER'").describe('The persona.'),
      }),
    )
    .output(UpdateLaunchProfileMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(type({ streamingImageId: 'string', studioId: 'string' }))
    .output(GetStreamingImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(type({ streamingImageId: 'string', studioId: 'string' }))
    .output(DeleteStreamingImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStreamingImagesStreamingImageId: t.procedure
    .input(
      type({
        streamingImageId: 'string',
        studioId: 'string',
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A friendly name for a streaming image resource.'),
      }),
    )
    .output(UpdateStreamingImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(type({ sessionId: 'string', studioId: 'string' }))
    .output(GetStreamingSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStreamingSessionsSessionId: t.procedure
    .input(type({ sessionId: 'string', studioId: 'string' }))
    .output(DeleteStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioId: t.procedure
    .input(type({ studioId: 'string' }))
    .output(GetStudioResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioId: t.procedure
    .input(type({ studioId: 'string' }))
    .output(DeleteStudioResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioId: t.procedure
    .input(
      type({
        studioId: 'string',
        'adminRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
          ),
        'displayName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A friendly name for the studio.'),
        'userRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
          ),
      }),
    )
    .output(UpdateStudioResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(type({ studioComponentId: 'string', studioId: 'string' }))
    .output(GetStudioComponentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(type({ studioComponentId: 'string', studioId: 'string' }))
    .output(DeleteStudioComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patch20200801StudiosStudioIdStudioComponentsStudioComponentId: t.procedure
    .input(
      type({
        studioComponentId: 'string',
        studioId: 'string',
        'configuration?': type({
          'activeDirectoryConfiguration?': type(ActiveDirectoryConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
            ),
          ),
          'computeFarmConfiguration?': type(ComputeFarmConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a render farm that is associated with a studio resource.',
            ),
          ),
          'licenseServiceConfiguration?': type(LicenseServiceConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a license service that is associated with a studio resource.',
            ),
          ),
          'sharedFileSystemConfiguration?': type(SharedFileSystemConfigurationSchema).and(
            type('unknown').describe(
              'The configuration for a shared file storage system that is associated with a studio resource.',
            ),
          ),
        }).describe('The configuration of the studio component, based on component type.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description.'),
        'ec2SecurityGroupIds?': type(type(SecurityGroupIdSchema).array())
          .and(type('0 <= unknown[] <= 30'))
          .describe('The EC2 security groups that control access to the studio component.'),
        'initializationScripts?': type(StudioComponentInitializationScriptSchema)
          .array()
          .describe('Initialization scripts for studio components.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name for the studio component.'),
        'runtimeRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        'scriptParameters?': type(type(ScriptParameterKeyValueSchema).array())
          .and(type('0 <= unknown[] <= 30'))
          .describe('Parameters for the studio component scripts.'),
        'secureInitializationRoleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        'subtype?': type(
          "'AWS_MANAGED_MICROSOFT_AD' | 'AMAZON_FSX_FOR_WINDOWS' | 'AMAZON_FSX_FOR_LUSTRE' | 'CUSTOM'",
        ).describe('The specific subtype of a studio component.'),
        'type?': type(
          "'ACTIVE_DIRECTORY' | 'SHARED_FILE_SYSTEM' | 'COMPUTE_FARM' | 'LICENSE_SERVICE' | 'CUSTOM'",
        ).describe('The type of the studio component.'),
      }),
    )
    .output(UpdateStudioComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(type({ principalId: 'string', studioId: 'string' }))
    .output(GetStudioMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801StudiosStudioIdMembershipPrincipalId: t.procedure
    .input(type({ principalId: 'string', studioId: 'string' }))
    .output(DeleteStudioMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801EulasEulaId: t.procedure
    .input(type({ eulaId: 'string' }))
    .output(GetEulaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails: t.procedure
    .input(type({ launchProfileId: 'string', studioId: 'string' }))
    .output(GetLaunchProfileDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform:
    t.procedure
      .input(
        type({
          launchProfileId: 'string',
          launchProfileProtocolVersions: type(StringSchema).array(),
          launchPurpose: 'string',
          platform: 'string',
          studioId: 'string',
        }),
      )
      .output(GetLaunchProfileInitializationResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  get20200801StudiosStudioIdStreamingSessionBackupsBackupId: t.procedure
    .input(type({ backupId: 'string', studioId: 'string' }))
    .output(GetStreamingSessionBackupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId: t.procedure
    .input(type({ sessionId: 'string', streamId: 'string', studioId: 'string' }))
    .output(GetStreamingSessionStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801Eulas: t.procedure
    .input(type({ 'eulaIds?': type(StringSchema).array(), 'nextToken?': 'string' }))
    .output(ListEulasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      type({
        launchProfileId: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        studioId: 'string',
      }),
    )
    .output(ListLaunchProfileMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership: t.procedure
    .input(
      type({
        launchProfileId: 'string',
        studioId: 'string',
        identityStoreId: type('string').describe('The ID of the identity store.'),
        members: type(type(NewLaunchProfileMemberSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('A list of members.'),
      }),
    )
    .output(PutLaunchProfileMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdStreamingSessionBackups: t.procedure
    .input(type({ 'nextToken?': 'string', 'ownedBy?': 'string', studioId: 'string' }))
    .output(ListStreamingSessionBackupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801StudiosStudioIdMembership: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
        studioId: 'string',
      }),
    )
    .output(ListStudioMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdMembership: t.procedure
    .input(
      type({
        studioId: 'string',
        identityStoreId: type('string').describe('The ID of the identity store.'),
        members: type(type(NewStudioMemberSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('A list of members.'),
      }),
    )
    .output(PutStudioMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200801TagsResourceArn: t.procedure
    .input(type({ resourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801TagsResourceArn: t.procedure
    .input(
      type({
        resourceArn: 'string',
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStart: t.procedure
    .input(
      type({
        sessionId: 'string',
        studioId: 'string',
        'backupId?': type('string').describe('The ID of the backup.'),
      }),
    )
    .output(StartStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200801StudiosStudioIdSsoConfiguration: t.procedure
    .input(type({ studioId: 'string' }))
    .output(StartStudioSSOConfigurationRepairResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200801StudiosStudioIdStreamingSessionsSessionIdStop: t.procedure
    .input(
      type({
        sessionId: 'string',
        studioId: 'string',
        'volumeRetentionMode?': type("'RETAIN' | 'DELETE'").describe(
          'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        ),
      }),
    )
    .output(StopStreamingSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200801TagsResourceArnTagKeys: t.procedure
    .input(type({ resourceArn: 'string', tagKeys: type(StringSchema).array() }))
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
