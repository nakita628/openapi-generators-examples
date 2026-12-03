import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ studioId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        eulaIds: Type.Optional(Type.Array(StringSchema)),
        nextToken: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/eula-acceptances',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        eulaIds: Type.Optional(Type.Array(StringSchema, { description: 'The EULA ID.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        nextToken: Type.Optional(Type.String()),
        principalId: Type.Optional(Type.String()),
        states: Type.Optional(Type.Array(LaunchProfileStateSchema)),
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
    '/2020-08-01/studios/:studioId/launch-profiles',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'A human-readable description of the launch profile.',
          }),
        ),
        ec2SubnetIds: Type.Array(EC2SubnetIdSchema, {
          minItems: 0,
          maxItems: 6,
          description:
            'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
        }),
        launchProfileProtocolVersions: Type.Array(LaunchProfileProtocolVersionSchema, {
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
        name: Type.String({
          minLength: 1,
          maxLength: 64,
          description: 'The name for the launch profile.',
        }),
        streamConfiguration: Type.Object(
          {
            automaticTerminationMode: Type.Optional(
              Type.Intersect([
                AutomaticTerminationModeSchema,
                Type.Any({
                  description:
                    '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                }),
              ]),
            ),
            clipboardMode: Type.Optional(
              Type.Intersect([
                StreamingClipboardModeSchema,
                Type.Any({
                  description:
                    'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                }),
              ]),
            ),
            ec2InstanceTypes: Type.Optional(
              Type.Intersect([
                StreamingInstanceTypeListSchema,
                Type.Any({
                  description:
                    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                }),
              ]),
            ),
            maxSessionLengthInMinutes: Type.Optional(
              Type.Intersect([
                StreamConfigurationMaxSessionLengthInMinutesSchema,
                Type.Any({
                  description:
                    'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                }),
              ]),
            ),
            maxStoppedSessionLengthInMinutes: Type.Optional(
              Type.Intersect([
                StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
                Type.Any({
                  description:
                    '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                }),
              ]),
            ),
            sessionBackup: Type.Optional(
              Type.Intersect([
                StreamConfigurationSessionBackupSchema,
                Type.Any({
                  description:
                    'Configures how streaming sessions are backed up when launched from this launch profile.',
                }),
              ]),
            ),
            sessionPersistenceMode: Type.Optional(
              Type.Intersect([
                SessionPersistenceModeSchema,
                Type.Any({
                  description:
                    'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                }),
              ]),
            ),
            sessionStorage: Type.Optional(
              Type.Intersect([
                StreamConfigurationSessionStorageSchema,
                Type.Any({
                  description:
                    'The upload storage for a streaming workstation that is created using this launch profile.',
                }),
              ]),
            ),
            streamingImageIds: Type.Optional(
              Type.Intersect([
                StreamingImageIdListSchema,
                Type.Any({
                  description:
                    'The streaming images that users can select from when launching a streaming session with this launch profile.',
                }),
              ]),
            ),
            volumeConfiguration: Type.Optional(
              Type.Intersect([
                VolumeConfigurationSchema,
                Type.Any({
                  description:
                    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                }),
              ]),
            ),
          },
          {
            description:
              'Configuration for streaming workstations created using this launch profile.',
          },
        ),
        studioComponentIds: Type.Array(StringSchema, {
          minItems: 1,
          maxItems: 100,
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ nextToken: Type.Optional(Type.String()), owner: Type.Optional(Type.String()) }),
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
    '/2020-08-01/studios/:studioId/streaming-images',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
        ),
        ec2ImageId: Type.String({
          pattern: '^ami-[0-9A-z]+$',
          description: 'The ID of an EC2 machine image with which to create this streaming image.',
        }),
        name: Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'A friendly name for a streaming image resource.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        createdBy: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        ownedBy: Type.Optional(Type.String()),
        sessionIds: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/streaming-sessions',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ec2InstanceType: Type.Optional(
          Type.Union(
            [
              Type.Literal('g4dn.xlarge'),
              Type.Literal('g4dn.2xlarge'),
              Type.Literal('g4dn.4xlarge'),
              Type.Literal('g4dn.8xlarge'),
              Type.Literal('g4dn.12xlarge'),
              Type.Literal('g4dn.16xlarge'),
              Type.Literal('g3.4xlarge'),
              Type.Literal('g3s.xlarge'),
              Type.Literal('g5.xlarge'),
              Type.Literal('g5.2xlarge'),
              Type.Literal('g5.4xlarge'),
              Type.Literal('g5.8xlarge'),
              Type.Literal('g5.16xlarge'),
            ],
            { description: 'The EC2 Instance type used for the streaming session.' },
          ),
        ),
        launchProfileId: Type.String({
          description:
            'The ID of the launch profile used to control access from the streaming session.',
        }),
        ownedBy: Type.Optional(
          Type.String({
            description:
              'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          }),
        ),
        streamingImageId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]*$',
            minLength: 0,
            maxLength: 22,
            description: 'The ID of the streaming image.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams',
    tbValidator('param', Type.Object({ sessionId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        expirationInSeconds: Type.Optional(
          Type.Integer({
            minimum: 60,
            maximum: 3600,
            description: 'The expiration time in seconds.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios',
    tbValidator('query', Type.Object({ nextToken: Type.Optional(Type.String()) })),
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
    '/2020-08-01/studios',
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        adminRoleArn: Type.String({
          minLength: 0,
          maxLength: 2048,
          description:
            'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
        }),
        displayName: Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'A friendly name for the studio.',
        }),
        studioEncryptionConfiguration: Type.Optional(
          Type.Object(
            {
              keyArn: Type.Optional(
                Type.Intersect([
                  StudioEncryptionConfigurationKeyArnSchema,
                  Type.Any({
                    description: 'The ARN for a KMS key that is used to encrypt studio data.',
                  }),
                ]),
              ),
              keyType: Type.Optional(
                Type.Intersect([
                  StudioEncryptionConfigurationKeyTypeSchema,
                  Type.Any({
                    description: 'The type of KMS key that is used to encrypt studio data.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration of the encryption method that is used for the studio.' },
          ),
        ),
        studioName: Type.String({
          pattern: '^[a-z0-9]*$',
          minLength: 3,
          maxLength: 64,
          description:
            'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
        userRoleArn: Type.String({
          minLength: 0,
          maxLength: 2048,
          description:
            'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        nextToken: Type.Optional(Type.String()),
        states: Type.Optional(Type.Array(StudioComponentStateSchema)),
        types: Type.Optional(Type.Array(StudioComponentTypeSchema)),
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
    '/2020-08-01/studios/:studioId/studio-components',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(
          Type.Object(
            {
              activeDirectoryConfiguration: Type.Optional(
                Type.Intersect([
                  ActiveDirectoryConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  }),
                ]),
              ),
              computeFarmConfiguration: Type.Optional(
                Type.Intersect([
                  ComputeFarmConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a render farm that is associated with a studio resource.',
                  }),
                ]),
              ),
              licenseServiceConfiguration: Type.Optional(
                Type.Intersect([
                  LicenseServiceConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a license service that is associated with a studio resource.',
                  }),
                ]),
              ),
              sharedFileSystemConfiguration: Type.Optional(
                Type.Intersect([
                  SharedFileSystemConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a shared file storage system that is associated with a studio resource.',
                  }),
                ]),
              ),
            },
            { description: 'The configuration of the studio component, based on component type.' },
          ),
        ),
        description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
        ),
        ec2SecurityGroupIds: Type.Optional(
          Type.Array(SecurityGroupIdSchema, {
            minItems: 0,
            maxItems: 30,
            description: 'The EC2 security groups that control access to the studio component.',
          }),
        ),
        initializationScripts: Type.Optional(
          Type.Array(StudioComponentInitializationScriptSchema, {
            description: 'Initialization scripts for studio components.',
          }),
        ),
        name: Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'The name for the studio component.',
        }),
        runtimeRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          }),
        ),
        scriptParameters: Type.Optional(
          Type.Array(ScriptParameterKeyValueSchema, {
            minItems: 0,
            maxItems: 30,
            description: 'Parameters for the studio component scripts.',
          }),
        ),
        secureInitializationRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          }),
        ),
        subtype: Type.Optional(
          Type.Union(
            [
              Type.Literal('AWS_MANAGED_MICROSOFT_AD'),
              Type.Literal('AMAZON_FSX_FOR_WINDOWS'),
              Type.Literal('AMAZON_FSX_FOR_LUSTRE'),
              Type.Literal('CUSTOM'),
            ],
            { description: 'The specific subtype of a studio component.' },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
        type: Type.Union(
          [
            Type.Literal('ACTIVE_DIRECTORY'),
            Type.Literal('SHARED_FILE_SYSTEM'),
            Type.Literal('COMPUTE_FARM'),
            Type.Literal('LICENSE_SERVICE'),
            Type.Literal('CUSTOM'),
          ],
          { description: 'The type of the studio component.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 256,
            description: 'A human-readable description of the launch profile.',
          }),
        ),
        launchProfileProtocolVersions: Type.Optional(
          Type.Array(LaunchProfileProtocolVersionSchema, {
            description:
              'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description: 'The name for the launch profile.',
          }),
        ),
        streamConfiguration: Type.Optional(
          Type.Object(
            {
              automaticTerminationMode: Type.Optional(
                Type.Intersect([
                  AutomaticTerminationModeSchema,
                  Type.Any({
                    description:
                      '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                  }),
                ]),
              ),
              clipboardMode: Type.Optional(
                Type.Intersect([
                  StreamingClipboardModeSchema,
                  Type.Any({
                    description:
                      'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                  }),
                ]),
              ),
              ec2InstanceTypes: Type.Optional(
                Type.Intersect([
                  StreamingInstanceTypeListSchema,
                  Type.Any({
                    description:
                      'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                  }),
                ]),
              ),
              maxSessionLengthInMinutes: Type.Optional(
                Type.Intersect([
                  StreamConfigurationMaxSessionLengthInMinutesSchema,
                  Type.Any({
                    description:
                      'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                  }),
                ]),
              ),
              maxStoppedSessionLengthInMinutes: Type.Optional(
                Type.Intersect([
                  StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
                  Type.Any({
                    description:
                      '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                  }),
                ]),
              ),
              sessionBackup: Type.Optional(
                Type.Intersect([
                  StreamConfigurationSessionBackupSchema,
                  Type.Any({
                    description:
                      'Configures how streaming sessions are backed up when launched from this launch profile.',
                  }),
                ]),
              ),
              sessionPersistenceMode: Type.Optional(
                Type.Intersect([
                  SessionPersistenceModeSchema,
                  Type.Any({
                    description:
                      'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                  }),
                ]),
              ),
              sessionStorage: Type.Optional(
                Type.Intersect([
                  StreamConfigurationSessionStorageSchema,
                  Type.Any({
                    description:
                      'The upload storage for a streaming workstation that is created using this launch profile.',
                  }),
                ]),
              ),
              streamingImageIds: Type.Optional(
                Type.Intersect([
                  StreamingImageIdListSchema,
                  Type.Any({
                    description:
                      'The streaming images that users can select from when launching a streaming session with this launch profile.',
                  }),
                ]),
              ),
              volumeConfiguration: Type.Optional(
                Type.Intersect([
                  VolumeConfigurationSchema,
                  Type.Any({
                    description:
                      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Configuration for streaming workstations created using this launch profile.',
            },
          ),
        ),
        studioComponentIds: Type.Optional(
          Type.Array(StringSchema, {
            minItems: 1,
            maxItems: 100,
            description:
              'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    tbValidator(
      'param',
      Type.Object({
        launchProfileId: Type.String(),
        principalId: Type.String(),
        studioId: Type.String(),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    tbValidator(
      'param',
      Type.Object({
        launchProfileId: Type.String(),
        principalId: Type.String(),
        studioId: Type.String(),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    tbValidator(
      'param',
      Type.Object({
        launchProfileId: Type.String(),
        principalId: Type.String(),
        studioId: Type.String(),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ persona: Type.Literal('USER', { description: 'The persona.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    tbValidator('param', Type.Object({ streamingImageId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    tbValidator('param', Type.Object({ streamingImageId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    tbValidator('param', Type.Object({ streamingImageId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'A friendly name for a streaming image resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        adminRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
          }),
        ),
        displayName: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'A friendly name for the studio.',
          }),
        ),
        userRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    tbValidator(
      'param',
      Type.Object({ studioComponentId: Type.String(), studioId: Type.String() }),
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
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    tbValidator(
      'param',
      Type.Object({ studioComponentId: Type.String(), studioId: Type.String() }),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    tbValidator(
      'param',
      Type.Object({ studioComponentId: Type.String(), studioId: Type.String() }),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configuration: Type.Optional(
          Type.Object(
            {
              activeDirectoryConfiguration: Type.Optional(
                Type.Intersect([
                  ActiveDirectoryConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                  }),
                ]),
              ),
              computeFarmConfiguration: Type.Optional(
                Type.Intersect([
                  ComputeFarmConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a render farm that is associated with a studio resource.',
                  }),
                ]),
              ),
              licenseServiceConfiguration: Type.Optional(
                Type.Intersect([
                  LicenseServiceConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a license service that is associated with a studio resource.',
                  }),
                ]),
              ),
              sharedFileSystemConfiguration: Type.Optional(
                Type.Intersect([
                  SharedFileSystemConfigurationSchema,
                  Type.Any({
                    description:
                      'The configuration for a shared file storage system that is associated with a studio resource.',
                  }),
                ]),
              ),
            },
            { description: 'The configuration of the studio component, based on component type.' },
          ),
        ),
        description: Type.Optional(
          Type.String({ minLength: 0, maxLength: 256, description: 'The description.' }),
        ),
        ec2SecurityGroupIds: Type.Optional(
          Type.Array(SecurityGroupIdSchema, {
            minItems: 0,
            maxItems: 30,
            description: 'The EC2 security groups that control access to the studio component.',
          }),
        ),
        initializationScripts: Type.Optional(
          Type.Array(StudioComponentInitializationScriptSchema, {
            description: 'Initialization scripts for studio components.',
          }),
        ),
        name: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'The name for the studio component.',
          }),
        ),
        runtimeRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          }),
        ),
        scriptParameters: Type.Optional(
          Type.Array(ScriptParameterKeyValueSchema, {
            minItems: 0,
            maxItems: 30,
            description: 'Parameters for the studio component scripts.',
          }),
        ),
        secureInitializationRoleArn: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description:
              'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          }),
        ),
        subtype: Type.Optional(
          Type.Union(
            [
              Type.Literal('AWS_MANAGED_MICROSOFT_AD'),
              Type.Literal('AMAZON_FSX_FOR_WINDOWS'),
              Type.Literal('AMAZON_FSX_FOR_LUSTRE'),
              Type.Literal('CUSTOM'),
            ],
            { description: 'The specific subtype of a studio component.' },
          ),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACTIVE_DIRECTORY'),
              Type.Literal('SHARED_FILE_SYSTEM'),
              Type.Literal('COMPUTE_FARM'),
              Type.Literal('LICENSE_SERVICE'),
              Type.Literal('CUSTOM'),
            ],
            { description: 'The type of the studio component.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/membership/:principalId',
    tbValidator('param', Type.Object({ principalId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/membership/:principalId',
    tbValidator('param', Type.Object({ principalId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/eulas/:eulaId',
    tbValidator('param', Type.Object({ eulaId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/details',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/init#launchProfileProtocolVersions&launchPurpose&platform',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        launchProfileProtocolVersions: Type.Array(StringSchema),
        launchPurpose: Type.String(),
        platform: Type.String(),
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
    '/2020-08-01/studios/:studioId/streaming-session-backups/:backupId',
    tbValidator('param', Type.Object({ backupId: Type.String(), studioId: Type.String() })),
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
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams/:streamId',
    tbValidator(
      'param',
      Type.Object({ sessionId: Type.String(), streamId: Type.String(), studioId: Type.String() }),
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
    '/2020-08-01/eulas',
    tbValidator(
      'query',
      Type.Object({
        eulaIds: Type.Optional(Type.Array(StringSchema)),
        nextToken: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
        nextToken: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    tbValidator('param', Type.Object({ launchProfileId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        identityStoreId: Type.String({ description: 'The ID of the identity store.' }),
        members: Type.Array(NewLaunchProfileMemberSchema, {
          minItems: 1,
          maxItems: 20,
          description: 'A list of members.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-session-backups',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        ownedBy: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/membership',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        nextToken: Type.Optional(Type.String()),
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
    '/2020-08-01/studios/:studioId/membership',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        identityStoreId: Type.String({ description: 'The ID of the identity store.' }),
        members: Type.Array(NewStudioMemberSchema, {
          minItems: 1,
          maxItems: 20,
          description: 'A list of members.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2020-08-01/tags/:resourceArn',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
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
    '/2020-08-01/tags/:resourceArn',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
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
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/start',
    tbValidator('param', Type.Object({ sessionId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        backupId: Type.Optional(Type.String({ description: 'The ID of the backup.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2020-08-01/studios/:studioId/sso-configuration',
    tbValidator('param', Type.Object({ studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/stop',
    tbValidator('param', Type.Object({ sessionId: Type.String(), studioId: Type.String() })),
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
        'x-amz-client-token': Type.Optional(Type.String({ minLength: 1, maxLength: 64 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        volumeRetentionMode: Type.Optional(
          Type.Union([Type.Literal('RETAIN'), Type.Literal('DELETE')], {
            description:
              'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2020-08-01/tags/:resourceArn#tagKeys',
    tbValidator('param', Type.Object({ resourceArn: Type.String() })),
    tbValidator('query', Type.Object({ tagKeys: Type.Array(StringSchema) })),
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
