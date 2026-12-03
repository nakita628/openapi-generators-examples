import { Type, Codec, type Static } from 'typebox'

export const DeploymentSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Labels identify the deployment within the user universe and same target. Validation regex for label names: `^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$`. Value for an individual label must be <= 512 bytes, the total size of all label names and values must be <= 1024 bytes. Label named "language" can be used to record the programming language of the profiled deployment. The standard choices for the value include "java", "go", "python", "ruby", "nodejs", "php", "dotnet". For deployments running on Google Cloud Platform, "zone" or "region" label should be present describing the deployment location. An example of a zone is "us-central1-a", an example of a region is "us-central1" or "us-central".',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project ID is the ID of a cloud project. Validation regex: `^a-z{4,61}[a-z0-9]$`.',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Target is the service name used to group related deployments: * Service name for App Engine Flex / Standard. * Cluster and container name for GKE. * User-specified string for direct Compute Engine profiling (e.g. Java). * Job name for Dataflow. Validation regex: `^[a-z0-9]([-a-z0-9_.]{0,253}[a-z0-9])?$`.',
      }),
    ),
  },
  { description: 'Deployment contains the deployment identification information.' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const CreateProfileRequestSchema = Type.Object(
  {
    deployment: Type.Optional(DeploymentSchema),
    profileType: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PROFILE_TYPE_UNSPECIFIED'),
          Type.Literal('CPU'),
          Type.Literal('WALL'),
          Type.Literal('HEAP'),
          Type.Literal('THREADS'),
          Type.Literal('CONTENTION'),
          Type.Literal('PEAK_HEAP'),
          Type.Literal('HEAP_ALLOC'),
        ]),
        { description: 'One or more profile types that the agent is capable of providing.' },
      ),
    ),
  },
  {
    description:
      'CreateProfileRequest describes a profile resource online creation request. The deployment field must be populated. The profile_type specifies the list of profile types supported by the agent. The creation call will hang until a profile of one of these types needs to be collected. ',
  },
)

export type CreateProfileRequest = Static<typeof CreateProfileRequestSchema>

export const ProfileSchema = Type.Object(
  {
    deployment: Type.Optional(DeploymentSchema),
    duration: Type.Optional(
      Type.String({
        description:
          "Duration of the profiling session. Input (for the offline mode) or output (for the online mode). The field represents requested profiling duration. It may slightly differ from the effective profiling duration, which is recorded in the profile data, in case the profiling can't be stopped immediately (e.g. in case stopping the profiling is handled asynchronously).",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Input only. Labels associated to this specific profile. These labels will get merged with the deployment labels for the final data set. See documentation on deployment labels for validation rules and limits.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. Opaque, server-assigned, unique ID for this profile.',
        readOnly: true,
      }),
    ),
    profileBytes: Type.Optional(
      Type.String({
        description:
          'Input only. Profile bytes, as a gzip compressed serialized proto, the format is https://github.com/google/pprof/blob/master/proto/profile.proto.',
      }),
    ),
    profileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROFILE_TYPE_UNSPECIFIED'),
          Type.Literal('CPU'),
          Type.Literal('WALL'),
          Type.Literal('HEAP'),
          Type.Literal('THREADS'),
          Type.Literal('CONTENTION'),
          Type.Literal('PEAK_HEAP'),
          Type.Literal('HEAP_ALLOC'),
        ],
        {
          description:
            'Type of profile. For offline mode, this must be specified when creating the profile. For online mode it is assigned and returned by the server.',
        },
      ),
    ),
  },
  { description: 'Profile resource.' },
)

export type Profile = Static<typeof ProfileSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/monitoring':
          'View and write monitoring data for all of your Google and third-party Cloud and API projects',
        'https://www.googleapis.com/auth/monitoring.write':
          'Publish metric data to your Google Cloud projects',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/monitoring':
          'View and write monitoring data for all of your Google and third-party Cloud and API projects',
        'https://www.googleapis.com/auth/monitoring.write':
          'Publish metric data to your Google Cloud projects',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
