import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringSchema,
  EC2SubnetIdSchema,
  LaunchProfileProtocolVersionSchema,
  AutomaticTerminationModeSchema,
  StreamingClipboardModeSchema,
  StreamingInstanceTypeListSchema,
  StreamConfigurationMaxSessionLengthInMinutesSchema,
  StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  StreamConfigurationSessionBackupSchema,
  SessionPersistenceModeSchema,
  StreamConfigurationSessionStorageSchema,
  StreamingImageIdListSchema,
  VolumeConfigurationSchema,
  StudioEncryptionConfigurationKeyArnSchema,
  StudioEncryptionConfigurationKeyTypeSchema,
  ActiveDirectoryConfigurationSchema,
  ComputeFarmConfigurationSchema,
  LicenseServiceConfigurationSchema,
  SharedFileSystemConfigurationSchema,
  SecurityGroupIdSchema,
  StudioComponentInitializationScriptSchema,
  ScriptParameterKeyValueSchema,
  LaunchProfileStateSchema,
  StudioComponentStateSchema,
  StudioComponentTypeSchema,
  NewLaunchProfileMemberSchema,
  NewStudioMemberSchema,
} from '../components'

export const _20200801Handler = new Hono()
  .get(
    '/2020-08-01/studios/:studioId/eula-acceptances',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'query',
      type({
        'eulaIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/eula-acceptances',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', type({ 'eulaIds?': type(StringSchema).array().describe('The EULA ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'principalId?': 'string',
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LaunchProfileStateSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/launch-profiles',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images',
    sValidator('param', type({ studioId: 'string' })),
    sValidator('query', type({ 'nextToken?': 'string', 'owner?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-images',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'query',
      type({
        'createdBy?': 'string',
        'nextToken?': 'string',
        'ownedBy?': 'string',
        'sessionIds?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams',
    sValidator('param', type({ sessionId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'expirationInSeconds?': type('number.integer >= 60 & number.integer <= 3600').describe(
          'The expiration time in seconds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios',
    sValidator('query', type({ 'nextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
        'states?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StudioComponentStateSchema).array(),
        ),
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StudioComponentTypeSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/studio-components',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    sValidator(
      'param',
      type({ launchProfileId: 'string', principalId: 'string', studioId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    sValidator(
      'param',
      type({ launchProfileId: 'string', principalId: 'string', studioId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    sValidator(
      'param',
      type({ launchProfileId: 'string', principalId: 'string', studioId: 'string' }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', type({ persona: type("'USER'").describe('The persona.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    sValidator('param', type({ streamingImageId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    sValidator('param', type({ streamingImageId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    sValidator('param', type({ streamingImageId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The description.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A friendly name for a streaming image resource.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    sValidator('param', type({ sessionId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    sValidator('param', type({ studioComponentId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    sValidator('param', type({ studioComponentId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    sValidator('param', type({ studioComponentId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/membership/:principalId',
    sValidator('param', type({ principalId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/studios/:studioId/membership/:principalId',
    sValidator('param', type({ principalId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/eulas/:eulaId',
    sValidator('param', type({ eulaId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/details',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/init#launchProfileProtocolVersions&launchPurpose&platform',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'query',
      type({
        launchProfileProtocolVersions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        launchPurpose: 'string',
        platform: 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-session-backups/:backupId',
    sValidator('param', type({ backupId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams/:streamId',
    sValidator('param', type({ sessionId: 'string', streamId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/eulas',
    sValidator(
      'query',
      type({
        'eulaIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    sValidator('param', type({ launchProfileId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        identityStoreId: type('string').describe('The ID of the identity store.'),
        members: type(type(NewLaunchProfileMemberSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('A list of members.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-session-backups',
    sValidator('param', type({ studioId: 'string' })),
    sValidator('query', type({ 'nextToken?': 'string', 'ownedBy?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/membership',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'nextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/membership',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        identityStoreId: type('string').describe('The ID of the identity store.'),
        members: type(type(NewStudioMemberSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('A list of members.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/tags/:resourceArn',
    sValidator('param', type({ resourceArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/tags/:resourceArn',
    sValidator('param', type({ resourceArn: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/start',
    sValidator('param', type({ sessionId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator('json', type({ 'backupId?': type('string').describe('The ID of the backup.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2020-08-01/studios/:studioId/sso-configuration',
    sValidator('param', type({ studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/stop',
    sValidator('param', type({ sessionId: 'string', studioId: 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-client-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    ),
    sValidator(
      'json',
      type({
        'volumeRetentionMode?': type("'RETAIN' | 'DELETE'").describe(
          'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/tags/:resourceArn#tagKeys',
    sValidator('param', type({ resourceArn: 'string' })),
    sValidator(
      'query',
      type({
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
