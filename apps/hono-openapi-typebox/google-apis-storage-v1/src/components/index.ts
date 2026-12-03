import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnywhereCacheSchema = Type.Object(
  {
    admissionPolicy: Type.Optional(
      Type.String({ description: 'The cache-level entry admission policy.' }),
    ),
    anywhereCacheId: Type.Optional(
      Type.String({ description: 'The ID of the Anywhere cache instance.' }),
    ),
    bucket: Type.Optional(
      Type.String({ description: 'The name of the bucket containing this cache instance.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the cache instance in RFC 3339 format.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
        default: 'storage#anywhereCache',
      }),
    ),
    pendingUpdate: Type.Optional(
      Type.Boolean({
        description: 'True if the cache instance has an active Update long-running operation.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The link to this cache instance.' })),
    state: Type.Optional(Type.String({ description: 'The current state of the cache instance.' })),
    ttl: Type.Optional(
      Type.String({
        description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The modification time of the cache instance metadata in RFC 3339 format.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description: 'The zone in which the cache instance is running. For example, us-central1-a.',
      }),
    ),
  },
  { ref: 'AnywhereCache', description: 'An Anywhere Cache instance.' },
)

export type AnywhereCache = Static<typeof AnywhereCacheSchema>

export const AnywhereCachesSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(AnywhereCacheSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of Anywhere Caches, this is always storage#anywhereCaches.',
        default: 'storage#anywhereCaches',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'AnywhereCaches', description: 'A list of Anywhere Caches.' },
)

export type AnywhereCaches = Static<typeof AnywhereCachesSchema>

export const BucketAccessControlSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ description: 'The name of the bucket.' })),
    domain: Type.Optional(
      Type.String({ description: 'The domain associated with the entity, if any.' }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address associated with the entity, if any.' }),
    ),
    entity: Type.Optional(
      Type.String({
        description:
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
      }),
    ),
    entityId: Type.Optional(Type.String({ description: 'The ID for the entity, if any.' })),
    etag: Type.Optional(
      Type.String({ description: 'HTTP 1.1 Entity tag for the access-control entry.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the access-control entry.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
        default: 'storage#bucketAccessControl',
      }),
    ),
    projectTeam: Type.Optional(
      Type.Object(
        {
          projectNumber: Type.Optional(Type.String({ description: 'The project number.' })),
          team: Type.Optional(Type.String({ description: 'The team.' })),
        },
        { description: 'The project team associated with the entity, if any.' },
      ),
    ),
    role: Type.Optional(Type.String({ description: 'The access permission for the entity.' })),
    selfLink: Type.Optional(Type.String({ description: 'The link to this access-control entry.' })),
  },
  { ref: 'BucketAccessControl', description: 'An access-control entry.' },
)

export type BucketAccessControl = Static<typeof BucketAccessControlSchema>

export const ObjectAccessControlSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ description: 'The name of the bucket.' })),
    domain: Type.Optional(
      Type.String({ description: 'The domain associated with the entity, if any.' }),
    ),
    email: Type.Optional(
      Type.String({ description: 'The email address associated with the entity, if any.' }),
    ),
    entity: Type.Optional(
      Type.String({
        description:
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
      }),
    ),
    entityId: Type.Optional(Type.String({ description: 'The ID for the entity, if any.' })),
    etag: Type.Optional(
      Type.String({ description: 'HTTP 1.1 Entity tag for the access-control entry.' }),
    ),
    generation: Type.Optional(
      Type.String({
        description: 'The content generation of the object, if applied to an object.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the access-control entry.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        default: 'storage#objectAccessControl',
      }),
    ),
    object: Type.Optional(
      Type.String({ description: 'The name of the object, if applied to an object.' }),
    ),
    projectTeam: Type.Optional(
      Type.Object(
        {
          projectNumber: Type.Optional(Type.String({ description: 'The project number.' })),
          team: Type.Optional(Type.String({ description: 'The team.' })),
        },
        { description: 'The project team associated with the entity, if any.' },
      ),
    ),
    role: Type.Optional(Type.String({ description: 'The access permission for the entity.' })),
    selfLink: Type.Optional(Type.String({ description: 'The link to this access-control entry.' })),
  },
  { ref: 'ObjectAccessControl', description: 'An access-control entry.' },
)

export type ObjectAccessControl = Static<typeof ObjectAccessControlSchema>

export const BucketSchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Array(BucketAccessControlSchema, { description: 'Access controls on the bucket.' }),
    ),
    autoclass: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Whether or not Autoclass is enabled on this bucket' }),
          ),
          terminalStorageClass: Type.Optional(
            Type.String({
              description:
                'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
            }),
          ),
          terminalStorageClassUpdateTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
            }),
          ),
          toggleTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
            }),
          ),
        },
        { description: "The bucket's Autoclass configuration." },
      ),
    ),
    billing: Type.Optional(
      Type.Object(
        {
          requesterPays: Type.Optional(
            Type.Boolean({
              description: 'When set to true, Requester Pays is enabled for this bucket.',
            }),
          ),
        },
        { description: "The bucket's billing configuration." },
      ),
    ),
    cors: Type.Optional(
      Type.Array(
        Type.Object({
          maxAgeSeconds: Type.Optional(
            Type.Integer({
              description:
                'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
            }),
          ),
          method: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
            }),
          ),
          origin: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
            }),
          ),
          responseHeader: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
            }),
          ),
        }),
        { description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration." },
      ),
    ),
    customPlacementConfig: Type.Optional(
      Type.Object(
        {
          dataLocations: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of regional locations in which data is placed.',
            }),
          ),
        },
        { description: "The bucket's custom placement configuration for Custom Dual Regions." },
      ),
    ),
    defaultEventBasedHold: Type.Optional(
      Type.Boolean({
        description:
          "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
      }),
    ),
    defaultObjectAcl: Type.Optional(
      Type.Array(ObjectAccessControlSchema, {
        description: 'Default access controls to apply to new objects when no ACL is provided.',
      }),
    ),
    encryption: Type.Optional(
      Type.Object(
        {
          defaultKmsKeyName: Type.Optional(
            Type.String({
              description:
                'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
            }),
          ),
        },
        { description: 'Encryption configuration for a bucket.' },
      ),
    ),
    etag: Type.Optional(Type.String({ description: 'HTTP 1.1 Entity tag for the bucket.' })),
    hierarchicalNamespace: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({
              description: 'When set to true, hierarchical namespace is enabled for this bucket.',
            }),
          ),
        },
        { description: "The bucket's hierarchical namespace configuration." },
      ),
    ),
    iamConfiguration: Type.Optional(
      Type.Object(
        {
          bucketPolicyOnly: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  }),
                ),
                lockedTime: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  }),
                ),
              },
              {
                description:
                  "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
              },
            ),
          ),
          publicAccessPrevention: Type.Optional(
            Type.String({
              description:
                "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
            }),
          ),
          uniformBucketLevelAccess: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                  }),
                ),
                lockedTime: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                  }),
                ),
              },
              { description: "The bucket's uniform bucket-level access configuration." },
            ),
          ),
        },
        { description: "The bucket's IAM configuration." },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the bucket. For buckets, the id and name properties are the same.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of item this is. For buckets, this is always storage#bucket.',
        default: 'storage#bucket',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'An individual label entry.' }), {
        description: 'User-provided labels, in key/value pairs.',
      }),
    ),
    lifecycle: Type.Optional(
      Type.Object(
        {
          rule: Type.Optional(
            Type.Array(
              Type.Object({
                action: Type.Optional(
                  Type.Object(
                    {
                      storageClass: Type.Optional(
                        Type.String({
                          description:
                            'Target storage class. Required iff the type of the action is SetStorageClass.',
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                        }),
                      ),
                    },
                    { description: 'The action to take.' },
                  ),
                ),
                condition: Type.Optional(
                  Type.Object(
                    {
                      age: Type.Optional(
                        Type.Integer({
                          description:
                            'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                        }),
                      ),
                      createdBefore: Type.Optional(
                        Type.String({
                          format: 'date',
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                        }),
                      ),
                      customTimeBefore: Type.Optional(
                        Type.String({
                          format: 'date',
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                        }),
                      ),
                      daysSinceCustomTime: Type.Optional(
                        Type.Integer({
                          description:
                            'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                        }),
                      ),
                      daysSinceNoncurrentTime: Type.Optional(
                        Type.Integer({
                          description:
                            "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                        }),
                      ),
                      isLive: Type.Optional(
                        Type.Boolean({
                          description:
                            'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                        }),
                      ),
                      matchesPattern: Type.Optional(
                        Type.String({
                          description:
                            'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                        }),
                      ),
                      matchesPrefix: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                        }),
                      ),
                      matchesStorageClass: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                        }),
                      ),
                      matchesSuffix: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                        }),
                      ),
                      noncurrentTimeBefore: Type.Optional(
                        Type.String({
                          format: 'date',
                          description:
                            'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                        }),
                      ),
                      numNewerVersions: Type.Optional(
                        Type.Integer({
                          description:
                            'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                        }),
                      ),
                    },
                    { description: 'The condition(s) under which the action will be taken.' },
                  ),
                ),
              }),
              {
                description:
                  'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
              },
            ),
          ),
        },
        {
          description:
            "The bucket's lifecycle configuration. See lifecycle management for more information.",
        },
      ),
    ),
    location: Type.Optional(
      Type.String({
        description:
          "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
      }),
    ),
    locationType: Type.Optional(Type.String({ description: 'The type of the bucket location.' })),
    logging: Type.Optional(
      Type.Object(
        {
          logBucket: Type.Optional(
            Type.String({
              description:
                "The destination bucket where the current bucket's logs should be placed.",
            }),
          ),
          logObjectPrefix: Type.Optional(
            Type.String({ description: 'A prefix for log object names.' }),
          ),
        },
        {
          description:
            "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
        },
      ),
    ),
    metageneration: Type.Optional(
      Type.String({ description: 'The metadata generation of this bucket.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the bucket.' })),
    objectRetention: Type.Optional(
      Type.Object(
        {
          mode: Type.Optional(
            Type.String({ description: "The bucket's object retention mode. Can be Enabled." }),
          ),
        },
        { description: "The bucket's object retention config." },
      ),
    ),
    owner: Type.Optional(
      Type.Object(
        {
          entity: Type.Optional(
            Type.String({ description: 'The entity, in the form project-owner-projectId.' }),
          ),
          entityId: Type.Optional(Type.String({ description: 'The ID for the entity.' })),
        },
        { description: "The owner of the bucket. This is always the project team's owner group." },
      ),
    ),
    projectNumber: Type.Optional(
      Type.String({ description: 'The project number of the project the bucket belongs to.' }),
    ),
    retentionPolicy: Type.Optional(
      Type.Object(
        {
          effectiveTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
            }),
          ),
          isLocked: Type.Optional(
            Type.Boolean({
              description: 'Once locked, an object retention policy cannot be modified.',
            }),
          ),
          retentionPeriod: Type.Optional(
            Type.String({
              description:
                'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
            }),
          ),
        },
        {
          description:
            "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
        },
      ),
    ),
    rpo: Type.Optional(
      Type.String({
        description:
          'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
      }),
    ),
    satisfiesPZS: Type.Optional(Type.Boolean({ description: 'Reserved for future use.' })),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this bucket.' })),
    softDeletePolicy: Type.Optional(
      Type.Object(
        {
          effectiveTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
            }),
          ),
          retentionDurationSeconds: Type.Optional(
            Type.String({
              description:
                'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
            }),
          ),
        },
        {
          description:
            "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
        },
      ),
    ),
    storageClass: Type.Optional(
      Type.String({
        description:
          "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
      }),
    ),
    timeCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the bucket in RFC 3339 format.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The modification time of the bucket in RFC 3339 format.',
      }),
    ),
    versioning: Type.Optional(
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({
              description: 'While set to true, versioning is fully enabled for this bucket.',
            }),
          ),
        },
        { description: "The bucket's versioning configuration." },
      ),
    ),
    website: Type.Optional(
      Type.Object(
        {
          mainPageSuffix: Type.Optional(
            Type.String({
              description:
                "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
            }),
          ),
          notFoundPage: Type.Optional(
            Type.String({
              description:
                'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
            }),
          ),
        },
        {
          description:
            "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
        },
      ),
    ),
  },
  { ref: 'Bucket', description: 'A bucket.' },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketAccessControlsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(BucketAccessControlSchema, { description: 'The list of items.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of bucket access control entries, this is always storage#bucketAccessControls.',
        default: 'storage#bucketAccessControls',
      }),
    ),
  },
  { ref: 'BucketAccessControls', description: 'An access-control list.' },
)

export type BucketAccessControls = Static<typeof BucketAccessControlsSchema>

export const BucketsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(BucketSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of buckets, this is always storage#buckets.',
        default: 'storage#buckets',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'Buckets', description: 'A list of buckets.' },
)

export type Buckets = Static<typeof BucketsSchema>

export const BulkRestoreObjectsRequestSchema = Type.Object(
  {
    allowOverwrite: Type.Optional(
      Type.Boolean({
        description:
          'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
      }),
    ),
    copySourceAcl: Type.Optional(
      Type.Boolean({
        description:
          "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
      }),
    ),
    matchGlobs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
      }),
    ),
    softDeletedAfterTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Restores only the objects that were soft-deleted after this time.',
      }),
    ),
    softDeletedBeforeTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Restores only the objects that were soft-deleted before this time.',
      }),
    ),
  },
  { ref: 'BulkRestoreObjectsRequest', description: 'A bulk restore objects request.' },
)

export type BulkRestoreObjectsRequest = Static<typeof BulkRestoreObjectsRequestSchema>

export const ChannelSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'The address where notifications are delivered for this channel.',
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        description:
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'A UUID or similar unique string that identifies this channel.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
        default: 'api#channel',
      }),
    ),
    params: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({ description: 'Declares a new parameter by name.' }),
        { description: 'Additional parameters controlling delivery channel behavior. Optional.' },
      ),
    ),
    payload: Type.Optional(
      Type.Boolean({
        description: 'A Boolean value to indicate whether payload is wanted. Optional.',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      }),
    ),
    resourceUri: Type.Optional(
      Type.String({ description: 'A version-specific identifier for the watched resource.' }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of delivery mechanism used for this channel.' }),
    ),
  },
  { ref: 'Channel', description: 'An notification channel used to watch for resource changes.' },
)

export type Channel = Static<typeof ChannelSchema>

export const ObjectSchema = Type.Object(
  {
    acl: Type.Optional(
      Type.Array(ObjectAccessControlSchema, { description: 'Access controls on the object.' }),
    ),
    bucket: Type.Optional(
      Type.String({ description: 'The name of the bucket containing this object.' }),
    ),
    cacheControl: Type.Optional(
      Type.String({
        description:
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
      }),
    ),
    componentCount: Type.Optional(
      Type.Integer({
        description:
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
      }),
    ),
    contentDisposition: Type.Optional(
      Type.String({ description: 'Content-Disposition of the object data.' }),
    ),
    contentEncoding: Type.Optional(
      Type.String({ description: 'Content-Encoding of the object data.' }),
    ),
    contentLanguage: Type.Optional(
      Type.String({ description: 'Content-Language of the object data.' }),
    ),
    contentType: Type.Optional(
      Type.String({
        description:
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
      }),
    ),
    crc32c: Type.Optional(
      Type.String({
        description:
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
      }),
    ),
    customTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp in RFC 3339 format specified by the user for an object.',
      }),
    ),
    customerEncryption: Type.Optional(
      Type.Object(
        {
          encryptionAlgorithm: Type.Optional(
            Type.String({ description: 'The encryption algorithm.' }),
          ),
          keySha256: Type.Optional(
            Type.String({ description: 'SHA256 hash value of the encryption key.' }),
          ),
        },
        {
          description:
            'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        },
      ),
    ),
    etag: Type.Optional(Type.String({ description: 'HTTP 1.1 Entity tag for the object.' })),
    eventBasedHold: Type.Optional(
      Type.Boolean({
        description:
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
      }),
    ),
    generation: Type.Optional(
      Type.String({
        description: 'The content generation of this object. Used for object versioning.',
      }),
    ),
    hardDeleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the object, including the bucket name, object name, and generation number.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of item this is. For objects, this is always storage#object.',
        default: 'storage#object',
      }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
      }),
    ),
    md5Hash: Type.Optional(
      Type.String({
        description:
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
      }),
    ),
    mediaLink: Type.Optional(Type.String({ description: 'Media download link.' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'An individual metadata entry.' }), {
        description: 'User-provided metadata, in key/value pairs.',
      }),
    ),
    metageneration: Type.Optional(
      Type.String({
        description:
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the object. Required if not specified by URL parameter.',
      }),
    ),
    owner: Type.Optional(
      Type.Object(
        {
          entity: Type.Optional(
            Type.String({ description: 'The entity, in the form user-userId.' }),
          ),
          entityId: Type.Optional(Type.String({ description: 'The ID for the entity.' })),
        },
        { description: 'The owner of the object. This will always be the uploader of the object.' },
      ),
    ),
    retention: Type.Optional(
      Type.Object(
        {
          mode: Type.Optional(
            Type.String({
              description: "The bucket's object retention mode, can only be Unlocked or Locked.",
            }),
          ),
          retainUntilTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A time in RFC 3339 format until which object retention protects this object.',
            }),
          ),
        },
        { description: 'A collection of object level retention parameters.' },
      ),
    ),
    retentionExpirationTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The link to this object.' })),
    size: Type.Optional(Type.String({ description: 'Content-Length of the data in bytes.' })),
    softDeleteTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the object became soft-deleted in RFC 3339 format.',
      }),
    ),
    storageClass: Type.Optional(Type.String({ description: 'Storage class of the object.' })),
    temporaryHold: Type.Optional(
      Type.Boolean({
        description:
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
      }),
    ),
    timeCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the object in RFC 3339 format.',
      }),
    ),
    timeDeleted: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
      }),
    ),
    timeStorageClassUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
      }),
    ),
  },
  { ref: 'Object', description: 'An object.' },
)

export type Object = Static<typeof ObjectSchema>

export const ComposeRequestSchema = Type.Object(
  {
    destination: Type.Optional(ObjectSchema),
    kind: Type.Optional(
      Type.String({ description: 'The kind of item this is.', default: 'storage#composeRequest' }),
    ),
    sourceObjects: Type.Optional(
      Type.Array(
        Type.Object({
          generation: Type.Optional(
            Type.String({ description: 'The generation of this object to use as the source.' }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                "The source object's name. All source objects must reside in the same bucket.",
            }),
          ),
          objectPreconditions: Type.Optional(
            Type.Object(
              {
                ifGenerationMatch: Type.Optional(
                  Type.String({
                    description:
                      'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
                  }),
                ),
              },
              { description: 'Conditions that must be met for this operation to execute.' },
            ),
          ),
        }),
        {
          description: 'The list of source objects that will be concatenated into a single object.',
        },
      ),
    ),
  },
  { ref: 'ComposeRequest', description: 'A Compose request.' },
)

export type ComposeRequest = Static<typeof ComposeRequestSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax. The application context of the containing message determines which well-known feature set of CEL is supported.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'An optional string indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'An optional title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents an expression text. Example: title: "User account presence" description: "Determines whether the request has a user account" expression: "size(request.user) > 0"',
  },
)

export type Expr = Static<typeof ExprSchema>

export const FolderSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({ description: 'The name of the bucket containing this folder.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the folder in RFC 3339 format.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The ID of the folder, including the bucket name, folder name.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'The kind of item this is. For folders, this is always storage#folder.',
        default: 'storage#folder',
      }),
    ),
    metageneration: Type.Optional(
      Type.String({
        description:
          'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the folder. Required if not specified by URL parameter.',
      }),
    ),
    pendingRenameInfo: Type.Optional(
      Type.Object(
        {
          operationId: Type.Optional(
            Type.String({ description: 'The ID of the rename folder operation.' }),
          ),
        },
        {
          description:
            'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
        },
      ),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The link to this folder.' })),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The modification time of the folder metadata in RFC 3339 format.',
      }),
    ),
  },
  {
    ref: 'Folder',
    description: 'A folder. Only available in buckets with hierarchical namespace enabled.',
  },
)

export type Folder = Static<typeof FolderSchema>

export const FoldersSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(FolderSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of folders, this is always storage#folders.',
        default: 'storage#folders',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'Folders', description: 'A list of folders.' },
)

export type Folders = Static<typeof FoldersSchema>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'A developer-facing error message, which should be in English.' }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The "Status" type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each "Status" message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is "false", it means the operation is still in progress. If "true", the operation is completed, and either "error" or "response" is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the "name" should be a resource name ending with "operations/{operationId}".',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as "Delete", the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type "XxxResponse", where "Xxx" is the original method name. For example, if the original method name is "TakeSnapshot()", the inferred response type is "TakeSnapshotResponse".',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for storage.buckets.operations.list.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const HmacKeyMetadataSchema = Type.Object(
  {
    accessId: Type.Optional(Type.String({ description: 'The ID of the HMAC Key.' })),
    etag: Type.Optional(Type.String({ description: 'HTTP 1.1 Entity tag for the HMAC key.' })),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the HMAC key, including the Project ID and the Access ID.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
        default: 'storage#hmacKeyMetadata',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description: 'Project ID owning the service account to which the key authenticates.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The link to this resource.' })),
    serviceAccountEmail: Type.Optional(
      Type.String({ description: "The email address of the key's associated service account." }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
      }),
    ),
    timeCreated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the HMAC key in RFC 3339 format.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last modification time of the HMAC key metadata in RFC 3339 format.',
      }),
    ),
  },
  {
    ref: 'HmacKeyMetadata',
    description: 'JSON template to produce a JSON-style HMAC Key metadata resource.',
  },
)

export type HmacKeyMetadata = Static<typeof HmacKeyMetadataSchema>

export const HmacKeySchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of item this is. For HMAC keys, this is always storage#hmacKey.',
        default: 'storage#hmacKey',
      }),
    ),
    metadata: Type.Optional(HmacKeyMetadataSchema),
    secret: Type.Optional(Type.String({ description: 'HMAC secret key material.' })),
  },
  {
    ref: 'HmacKey',
    description: 'JSON template to produce a JSON-style HMAC Key resource for Create responses.',
  },
)

export type HmacKey = Static<typeof HmacKeySchema>

export const HmacKeysMetadataSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(HmacKeyMetadataSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of hmacKeys, this is always storage#hmacKeysMetadata.',
        default: 'storage#hmacKeysMetadata',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'HmacKeysMetadata', description: 'A list of hmacKeys.' },
)

export type HmacKeysMetadata = Static<typeof HmacKeysMetadataSchema>

export const ManagedFolderSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({ description: 'The name of the bucket containing this managed folder.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the managed folder in RFC 3339 format.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID of the managed folder, including the bucket name and managed folder name.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For managed folders, this is always storage#managedFolder.',
        default: 'storage#managedFolder',
      }),
    ),
    metageneration: Type.Optional(
      Type.String({
        description:
          'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the managed folder. Required if not specified by URL parameter.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The link to this managed folder.' })),
    updateTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The last update time of the managed folder metadata in RFC 3339 format.',
      }),
    ),
  },
  { ref: 'ManagedFolder', description: 'A managed folder.' },
)

export type ManagedFolder = Static<typeof ManagedFolderSchema>

export const ManagedFoldersSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ManagedFolderSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of managed folders, this is always storage#managedFolders.',
        default: 'storage#managedFolders',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'ManagedFolders', description: 'A list of managed folders.' },
)

export type ManagedFolders = Static<typeof ManagedFoldersSchema>

export const NotificationSchema = Type.Object(
  {
    custom_attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
      }),
    ),
    etag: Type.Optional(
      Type.String({ description: 'HTTP 1.1 Entity tag for this subscription notification.' }),
    ),
    event_types: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the notification.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For notifications, this is always storage#notification.',
        default: 'storage#notification',
      }),
    ),
    object_name_prefix: Type.Optional(
      Type.String({
        description:
          'If present, only apply this notification configuration to object names that begin with this prefix.',
      }),
    ),
    payload_format: Type.Optional(
      Type.String({ description: 'The desired content of the Payload.', default: 'JSON_API_V1' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'The canonical URL of this notification.' }),
    ),
    topic: Type.Optional(
      Type.String({
        description:
          "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
      }),
    ),
  },
  { ref: 'Notification', description: 'A subscription to receive Google PubSub notifications.' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(NotificationSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of notifications, this is always storage#notifications.',
        default: 'storage#notifications',
      }),
    ),
  },
  { ref: 'Notifications', description: 'A list of notification subscriptions.' },
)

export type Notifications = Static<typeof NotificationsSchema>

export const ObjectAccessControlsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ObjectAccessControlSchema, { description: 'The list of items.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of object access control entries, this is always storage#objectAccessControls.',
        default: 'storage#objectAccessControls',
      }),
    ),
  },
  { ref: 'ObjectAccessControls', description: 'An access-control list.' },
)

export type ObjectAccessControls = Static<typeof ObjectAccessControlsSchema>

export const ObjectsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ObjectSchema, { description: 'The list of items.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For lists of objects, this is always storage#objects.',
        default: 'storage#objects',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    prefixes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of prefixes of objects matching-but-not-listed up to and including the requested delimiter.',
      }),
    ),
  },
  { ref: 'Objects', description: 'A list of objects.' },
)

export type Objects = Static<typeof ObjectsSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(
        Type.Object({
          condition: Type.Optional(ExprSchema),
          members: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
            }),
          ),
          role: Type.Optional(
            Type.String({
              description:
                'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
            }),
          ),
        }),
        {
          description:
            'An association between a role, which comes with a set of permissions, and members who may assume that role.',
        },
      ),
    ),
    etag: Type.Optional(Type.String({ description: 'HTTP 1.1  Entity tag for the policy.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
        default: 'storage#policy',
      }),
    ),
    resourceId: Type.Optional(
      Type.String({
        description:
          'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
      }),
    ),
    version: Type.Optional(Type.Integer({ description: 'The IAM policy format version.' })),
  },
  { ref: 'Policy', description: 'A bucket/object/managedFolder IAM policy.' },
)

export type Policy = Static<typeof PolicySchema>

export const RewriteResponseSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'true if the copy is finished; otherwise, false if the copy is in progress. This property is always present in the response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The kind of item this is.', default: 'storage#rewriteResponse' }),
    ),
    objectSize: Type.Optional(
      Type.String({
        description:
          'The total size of the object being copied in bytes. This property is always present in the response.',
      }),
    ),
    resource: Type.Optional(ObjectSchema),
    rewriteToken: Type.Optional(
      Type.String({
        description:
          'A token to use in subsequent requests to continue copying data. This token is present in the response only when there is more data to copy.',
      }),
    ),
    totalBytesRewritten: Type.Optional(
      Type.String({
        description:
          'The total bytes written so far, which can be used to provide a waiting user with a progress indicator. This property is always present in the response.',
      }),
    ),
  },
  { ref: 'RewriteResponse', description: 'A rewrite response.' },
)

export type RewriteResponse = Static<typeof RewriteResponseSchema>

export const ServiceAccountSchema = Type.Object(
  {
    email_address: Type.Optional(Type.String({ description: 'The ID of the notification.' })),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind of item this is. For notifications, this is always storage#notification.',
        default: 'storage#serviceAccount',
      }),
    ),
  },
  { ref: 'ServiceAccount', description: 'A subscription to receive Google PubSub notifications.' },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description: 'The kind of item this is.',
        default: 'storage#testIamPermissionsResponse',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The permissions held by the caller. Permissions are always of the format storage.resource.capability, where resource is one of buckets, objects, or managedFolders. The supported permissions are as follows:  \n- storage.buckets.delete — Delete bucket.  \n- storage.buckets.get — Read bucket metadata.  \n- storage.buckets.getIamPolicy — Read bucket IAM policy.  \n- storage.buckets.create — Create bucket.  \n- storage.buckets.list — List buckets.  \n- storage.buckets.setIamPolicy — Update bucket IAM policy.  \n- storage.buckets.update — Update bucket metadata.  \n- storage.objects.delete — Delete object.  \n- storage.objects.get — Read object data and metadata.  \n- storage.objects.getIamPolicy — Read object IAM policy.  \n- storage.objects.create — Create object.  \n- storage.objects.list — List objects.  \n- storage.objects.setIamPolicy — Update object IAM policy.  \n- storage.objects.update — Update object metadata. \n- storage.managedFolders.delete — Delete managed folder.  \n- storage.managedFolders.get — Read managed folder metadata.  \n- storage.managedFolders.getIamPolicy — Read managed folder IAM policy.  \n- storage.managedFolders.create — Create managed folder.  \n- storage.managedFolders.list — List managed folders.  \n- storage.managedFolders.setIamPolicy — Update managed folder IAM policy.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'A storage.(buckets|objects|managedFolders).testIamPermissions response.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'View and manage your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/devstorage.full_control':
          'Manage your data and permissions in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_only':
          'View your data in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_write':
          'Manage your data in Google Cloud Storage',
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
          'View and manage your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud Platform services',
        'https://www.googleapis.com/auth/devstorage.full_control':
          'Manage your data and permissions in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_only':
          'View your data in Google Cloud Storage',
        'https://www.googleapis.com/auth/devstorage.read_write':
          'Manage your data in Google Cloud Storage',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
