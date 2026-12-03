import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnywhereCacheSchema,
  AnywhereCachesSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketSchema,
  BucketsSchema,
  ChannelSchema,
  ExprSchema,
  FolderSchema,
  FoldersSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ManagedFolderSchema,
  ManagedFoldersSchema,
  NotificationSchema,
  NotificationsSchema,
  ObjectAccessControlSchema,
  ObjectAccessControlsSchema,
  ObjectSchema,
  ObjectsSchema,
  PolicySchema,
  RewriteResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bRouter = t.router({
  getB: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        project: 'string',
        'maxResults?': 'number.integer >= 0',
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    )
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postB: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        project: 'string',
        'enableObjectRetention?': 'boolean',
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(BucketAccessControlSchema).array().describe('Access controls on the bucket.'),
        'autoclass?': type({
          'enabled?': type('boolean').describe(
            'Whether or not Autoclass is enabled on this bucket',
          ),
          'terminalStorageClass?': type('string').describe(
            'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
          ),
          'terminalStorageClassUpdateTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
          ),
          'toggleTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
          ),
        }).describe("The bucket's Autoclass configuration."),
        'billing?': type({
          'requesterPays?': type('boolean').describe(
            'When set to true, Requester Pays is enabled for this bucket.',
          ),
        }).describe("The bucket's billing configuration."),
        'cors?': type(
          type({
            'maxAgeSeconds?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
            ),
            'method?': type('string[]').describe(
              'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
            ),
            'origin?': type('string[]').describe(
              'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
            ),
            'responseHeader?': type('string[]').describe(
              'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
            ),
          }),
        )
          .array()
          .describe("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
        'customPlacementConfig?': type({
          'dataLocations?': type('string[]').describe(
            'The list of regional locations in which data is placed.',
          ),
        }).describe("The bucket's custom placement configuration for Custom Dual Regions."),
        'defaultEventBasedHold?': type('boolean').describe(
          "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
        ),
        'defaultObjectAcl?': type(ObjectAccessControlSchema)
          .array()
          .describe('Default access controls to apply to new objects when no ACL is provided.'),
        'encryption?': type({
          'defaultKmsKeyName?': type('string').describe(
            'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
          ),
        }).describe('Encryption configuration for a bucket.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the bucket.'),
        'hierarchicalNamespace?': type({
          'enabled?': type('boolean').describe(
            'When set to true, hierarchical namespace is enabled for this bucket.',
          ),
        }).describe("The bucket's hierarchical namespace configuration."),
        'iamConfiguration?': type({
          'bucketPolicyOnly?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe(
            "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
          ),
          'publicAccessPrevention?': type('string').describe(
            "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
          ),
          'uniformBucketLevelAccess?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe("The bucket's uniform bucket-level access configuration."),
        }).describe("The bucket's IAM configuration."),
        'id?': type('string').describe(
          'The ID of the bucket. For buckets, the id and name properties are the same.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For buckets, this is always storage#bucket.',
        ),
        'labels?': type({
          '[string]': type('string').describe('An individual label entry.'),
        }).describe('User-provided labels, in key/value pairs.'),
        'lifecycle?': type({
          'rule?': type(
            type({
              'action?': type({
                'storageClass?': type('string').describe(
                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                ),
                'type?': type('string').describe(
                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                ),
              }).describe('The action to take.'),
              'condition?': type({
                'age?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                ),
                'createdBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                ),
                'customTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                ),
                'daysSinceCustomTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                ),
                'daysSinceNoncurrentTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                ),
                'isLive?': type('boolean').describe(
                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                ),
                'matchesPattern?': type('string').describe(
                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                ),
                'matchesPrefix?': type('string[]').describe(
                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                ),
                'matchesStorageClass?': type('string[]').describe(
                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                ),
                'matchesSuffix?': type('string[]').describe(
                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                ),
                'noncurrentTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                ),
                'numNewerVersions?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                ),
              }).describe('The condition(s) under which the action will be taken.'),
            }),
          )
            .array()
            .describe(
              'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
            ),
        }).describe(
          "The bucket's lifecycle configuration. See lifecycle management for more information.",
        ),
        'location?': type('string').describe(
          "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
        ),
        'locationType?': type('string').describe('The type of the bucket location.'),
        'logging?': type({
          'logBucket?': type('string').describe(
            "The destination bucket where the current bucket's logs should be placed.",
          ),
          'logObjectPrefix?': type('string').describe('A prefix for log object names.'),
        }).describe(
          "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
        ),
        'metageneration?': type('string').describe('The metadata generation of this bucket.'),
        'name?': type('string').describe('The name of the bucket.'),
        'objectRetention?': type({
          'mode?': type('string').describe("The bucket's object retention mode. Can be Enabled."),
        }).describe("The bucket's object retention config."),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form project-owner-projectId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe("The owner of the bucket. This is always the project team's owner group."),
        'projectNumber?': type('string').describe(
          'The project number of the project the bucket belongs to.',
        ),
        'retentionPolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
          ),
          'isLocked?': type('boolean').describe(
            'Once locked, an object retention policy cannot be modified.',
          ),
          'retentionPeriod?': type('string').describe(
            'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
          ),
        }).describe(
          "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
        ),
        'rpo?': type('string').describe(
          'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
        ),
        'satisfiesPZS?': type('boolean').describe('Reserved for future use.'),
        'selfLink?': type('string').describe('The URI of this bucket.'),
        'softDeletePolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
          ),
          'retentionDurationSeconds?': type('string').describe(
            'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
          ),
        }).describe(
          "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
        ),
        'storageClass?': type('string').describe(
          "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the bucket in RFC 3339 format.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the bucket in RFC 3339 format.'),
        'versioning?': type({
          'enabled?': type('boolean').describe(
            'While set to true, versioning is fully enabled for this bucket.',
          ),
        }).describe("The bucket's versioning configuration."),
        'website?': type({
          'mainPageSuffix?': type('string').describe(
            "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
          ),
          'notFoundPage?': type('string').describe(
            'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
          ),
        }).describe(
          "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucket: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    )
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucket: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(BucketAccessControlSchema).array().describe('Access controls on the bucket.'),
        'autoclass?': type({
          'enabled?': type('boolean').describe(
            'Whether or not Autoclass is enabled on this bucket',
          ),
          'terminalStorageClass?': type('string').describe(
            'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
          ),
          'terminalStorageClassUpdateTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
          ),
          'toggleTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
          ),
        }).describe("The bucket's Autoclass configuration."),
        'billing?': type({
          'requesterPays?': type('boolean').describe(
            'When set to true, Requester Pays is enabled for this bucket.',
          ),
        }).describe("The bucket's billing configuration."),
        'cors?': type(
          type({
            'maxAgeSeconds?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
            ),
            'method?': type('string[]').describe(
              'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
            ),
            'origin?': type('string[]').describe(
              'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
            ),
            'responseHeader?': type('string[]').describe(
              'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
            ),
          }),
        )
          .array()
          .describe("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
        'customPlacementConfig?': type({
          'dataLocations?': type('string[]').describe(
            'The list of regional locations in which data is placed.',
          ),
        }).describe("The bucket's custom placement configuration for Custom Dual Regions."),
        'defaultEventBasedHold?': type('boolean').describe(
          "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
        ),
        'defaultObjectAcl?': type(ObjectAccessControlSchema)
          .array()
          .describe('Default access controls to apply to new objects when no ACL is provided.'),
        'encryption?': type({
          'defaultKmsKeyName?': type('string').describe(
            'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
          ),
        }).describe('Encryption configuration for a bucket.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the bucket.'),
        'hierarchicalNamespace?': type({
          'enabled?': type('boolean').describe(
            'When set to true, hierarchical namespace is enabled for this bucket.',
          ),
        }).describe("The bucket's hierarchical namespace configuration."),
        'iamConfiguration?': type({
          'bucketPolicyOnly?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe(
            "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
          ),
          'publicAccessPrevention?': type('string').describe(
            "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
          ),
          'uniformBucketLevelAccess?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe("The bucket's uniform bucket-level access configuration."),
        }).describe("The bucket's IAM configuration."),
        'id?': type('string').describe(
          'The ID of the bucket. For buckets, the id and name properties are the same.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For buckets, this is always storage#bucket.',
        ),
        'labels?': type({
          '[string]': type('string').describe('An individual label entry.'),
        }).describe('User-provided labels, in key/value pairs.'),
        'lifecycle?': type({
          'rule?': type(
            type({
              'action?': type({
                'storageClass?': type('string').describe(
                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                ),
                'type?': type('string').describe(
                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                ),
              }).describe('The action to take.'),
              'condition?': type({
                'age?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                ),
                'createdBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                ),
                'customTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                ),
                'daysSinceCustomTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                ),
                'daysSinceNoncurrentTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                ),
                'isLive?': type('boolean').describe(
                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                ),
                'matchesPattern?': type('string').describe(
                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                ),
                'matchesPrefix?': type('string[]').describe(
                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                ),
                'matchesStorageClass?': type('string[]').describe(
                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                ),
                'matchesSuffix?': type('string[]').describe(
                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                ),
                'noncurrentTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                ),
                'numNewerVersions?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                ),
              }).describe('The condition(s) under which the action will be taken.'),
            }),
          )
            .array()
            .describe(
              'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
            ),
        }).describe(
          "The bucket's lifecycle configuration. See lifecycle management for more information.",
        ),
        'location?': type('string').describe(
          "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
        ),
        'locationType?': type('string').describe('The type of the bucket location.'),
        'logging?': type({
          'logBucket?': type('string').describe(
            "The destination bucket where the current bucket's logs should be placed.",
          ),
          'logObjectPrefix?': type('string').describe('A prefix for log object names.'),
        }).describe(
          "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
        ),
        'metageneration?': type('string').describe('The metadata generation of this bucket.'),
        'name?': type('string').describe('The name of the bucket.'),
        'objectRetention?': type({
          'mode?': type('string').describe("The bucket's object retention mode. Can be Enabled."),
        }).describe("The bucket's object retention config."),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form project-owner-projectId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe("The owner of the bucket. This is always the project team's owner group."),
        'projectNumber?': type('string').describe(
          'The project number of the project the bucket belongs to.',
        ),
        'retentionPolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
          ),
          'isLocked?': type('boolean').describe(
            'Once locked, an object retention policy cannot be modified.',
          ),
          'retentionPeriod?': type('string').describe(
            'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
          ),
        }).describe(
          "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
        ),
        'rpo?': type('string').describe(
          'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
        ),
        'satisfiesPZS?': type('boolean').describe('Reserved for future use.'),
        'selfLink?': type('string').describe('The URI of this bucket.'),
        'softDeletePolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
          ),
          'retentionDurationSeconds?': type('string').describe(
            'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
          ),
        }).describe(
          "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
        ),
        'storageClass?': type('string').describe(
          "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the bucket in RFC 3339 format.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the bucket in RFC 3339 format.'),
        'versioning?': type({
          'enabled?': type('boolean').describe(
            'While set to true, versioning is fully enabled for this bucket.',
          ),
        }).describe("The bucket's versioning configuration."),
        'website?': type({
          'mainPageSuffix?': type('string').describe(
            "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
          ),
          'notFoundPage?': type('string').describe(
            'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
          ),
        }).describe(
          "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucket: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucket: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
        'predefinedDefaultObjectAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(BucketAccessControlSchema).array().describe('Access controls on the bucket.'),
        'autoclass?': type({
          'enabled?': type('boolean').describe(
            'Whether or not Autoclass is enabled on this bucket',
          ),
          'terminalStorageClass?': type('string').describe(
            'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
          ),
          'terminalStorageClassUpdateTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
          ),
          'toggleTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
          ),
        }).describe("The bucket's Autoclass configuration."),
        'billing?': type({
          'requesterPays?': type('boolean').describe(
            'When set to true, Requester Pays is enabled for this bucket.',
          ),
        }).describe("The bucket's billing configuration."),
        'cors?': type(
          type({
            'maxAgeSeconds?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
            ),
            'method?': type('string[]').describe(
              'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
            ),
            'origin?': type('string[]').describe(
              'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
            ),
            'responseHeader?': type('string[]').describe(
              'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
            ),
          }),
        )
          .array()
          .describe("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
        'customPlacementConfig?': type({
          'dataLocations?': type('string[]').describe(
            'The list of regional locations in which data is placed.',
          ),
        }).describe("The bucket's custom placement configuration for Custom Dual Regions."),
        'defaultEventBasedHold?': type('boolean').describe(
          "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
        ),
        'defaultObjectAcl?': type(ObjectAccessControlSchema)
          .array()
          .describe('Default access controls to apply to new objects when no ACL is provided.'),
        'encryption?': type({
          'defaultKmsKeyName?': type('string').describe(
            'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
          ),
        }).describe('Encryption configuration for a bucket.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the bucket.'),
        'hierarchicalNamespace?': type({
          'enabled?': type('boolean').describe(
            'When set to true, hierarchical namespace is enabled for this bucket.',
          ),
        }).describe("The bucket's hierarchical namespace configuration."),
        'iamConfiguration?': type({
          'bucketPolicyOnly?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe(
            "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
          ),
          'publicAccessPrevention?': type('string').describe(
            "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
          ),
          'uniformBucketLevelAccess?': type({
            'enabled?': type('boolean').describe(
              'If set, access is controlled only by bucket-level or above IAM policies.',
            ),
            'lockedTime?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            ),
          }).describe("The bucket's uniform bucket-level access configuration."),
        }).describe("The bucket's IAM configuration."),
        'id?': type('string').describe(
          'The ID of the bucket. For buckets, the id and name properties are the same.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For buckets, this is always storage#bucket.',
        ),
        'labels?': type({
          '[string]': type('string').describe('An individual label entry.'),
        }).describe('User-provided labels, in key/value pairs.'),
        'lifecycle?': type({
          'rule?': type(
            type({
              'action?': type({
                'storageClass?': type('string').describe(
                  'Target storage class. Required iff the type of the action is SetStorageClass.',
                ),
                'type?': type('string').describe(
                  'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                ),
              }).describe('The action to take.'),
              'condition?': type({
                'age?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                ),
                'createdBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                ),
                'customTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                ),
                'daysSinceCustomTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                ),
                'daysSinceNoncurrentTime?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                ),
                'isLive?': type('boolean').describe(
                  'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                ),
                'matchesPattern?': type('string').describe(
                  'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                ),
                'matchesPrefix?': type('string[]').describe(
                  'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                ),
                'matchesStorageClass?': type('string[]').describe(
                  'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                ),
                'matchesSuffix?': type('string[]').describe(
                  'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                ),
                'noncurrentTimeBefore?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ).describe(
                  'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                ),
                'numNewerVersions?': type(
                  'number.integer >= -2147483648 & number.integer <= 2147483647',
                ).describe(
                  'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                ),
              }).describe('The condition(s) under which the action will be taken.'),
            }),
          )
            .array()
            .describe(
              'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
            ),
        }).describe(
          "The bucket's lifecycle configuration. See lifecycle management for more information.",
        ),
        'location?': type('string').describe(
          "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
        ),
        'locationType?': type('string').describe('The type of the bucket location.'),
        'logging?': type({
          'logBucket?': type('string').describe(
            "The destination bucket where the current bucket's logs should be placed.",
          ),
          'logObjectPrefix?': type('string').describe('A prefix for log object names.'),
        }).describe(
          "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
        ),
        'metageneration?': type('string').describe('The metadata generation of this bucket.'),
        'name?': type('string').describe('The name of the bucket.'),
        'objectRetention?': type({
          'mode?': type('string').describe("The bucket's object retention mode. Can be Enabled."),
        }).describe("The bucket's object retention config."),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form project-owner-projectId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe("The owner of the bucket. This is always the project team's owner group."),
        'projectNumber?': type('string').describe(
          'The project number of the project the bucket belongs to.',
        ),
        'retentionPolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
          ),
          'isLocked?': type('boolean').describe(
            'Once locked, an object retention policy cannot be modified.',
          ),
          'retentionPeriod?': type('string').describe(
            'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
          ),
        }).describe(
          "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
        ),
        'rpo?': type('string').describe(
          'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
        ),
        'satisfiesPZS?': type('boolean').describe('Reserved for future use.'),
        'selfLink?': type('string').describe('The URI of this bucket.'),
        'softDeletePolicy?': type({
          'effectiveTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
          ),
          'retentionDurationSeconds?': type('string').describe(
            'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
          ),
        }).describe(
          "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
        ),
        'storageClass?': type('string').describe(
          "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the bucket in RFC 3339 format.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the bucket in RFC 3339 format.'),
        'versioning?': type({
          'enabled?': type('boolean').describe(
            'While set to true, versioning is fully enabled for this bucket.',
          ),
        }).describe("The bucket's versioning configuration."),
        'website?': type({
          'mainPageSuffix?': type('string').describe(
            "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
          ),
          'notFoundPage?': type('string').describe(
            'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
          ),
        }).describe(
          "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
      }),
    )
    .output(BucketAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entity?': type('string').describe(
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
        ),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
      }),
    )
    .output(BucketAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(BucketAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCaches: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'pageSize?': 'number.integer >= 0',
        'pageToken?': 'string',
      }),
    )
    .output(AnywhereCachesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCaches: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'admissionPolicy?': type('string').describe('The cache-level entry admission policy.'),
        'anywhereCacheId?': type('string').describe('The ID of the Anywhere cache instance.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the cache instance in RFC 3339 format.'),
        'id?': type('string').describe(
          'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
        ),
        'pendingUpdate?': type('boolean').describe(
          'True if the cache instance has an active Update long-running operation.',
        ),
        'selfLink?': type('string').describe('The link to this cache instance.'),
        'state?': type('string').describe('The current state of the cache instance.'),
        'ttl?': type('string').describe(
          'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
        ),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the cache instance metadata in RFC 3339 format.'),
        'zone?': type('string').describe(
          'The zone in which the cache instance is running. For example, us-central1-a.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        anywhereCacheId: 'string',
      }),
    )
    .output(AnywhereCacheSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        anywhereCacheId: 'string',
        'admissionPolicy?': type('string').describe('The cache-level entry admission policy.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the cache instance in RFC 3339 format.'),
        'id?': type('string').describe(
          'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
        ),
        'pendingUpdate?': type('boolean').describe(
          'True if the cache instance has an active Update long-running operation.',
        ),
        'selfLink?': type('string').describe('The link to this cache instance.'),
        'state?': type('string').describe('The current state of the cache instance.'),
        'ttl?': type('string').describe(
          'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
        ),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the cache instance metadata in RFC 3339 format.'),
        'zone?': type('string').describe(
          'The zone in which the cache instance is running. For example, us-central1-a.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdDisable: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        anywhereCacheId: 'string',
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdPause: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        anywhereCacheId: 'string',
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdResume: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        anywhereCacheId: 'string',
      }),
    )
    .output(AnywhereCacheSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    )
    .output(ObjectAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketDefaultObjectAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entity?': type('string').describe(
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
        ),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'generation?': type('string').describe(
          'The content generation of the object, if applied to an object.',
        ),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'object?': type('string').describe('The name of the object, if applied to an object.'),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
      }),
    )
    .output(ObjectAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketDefaultObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'generation?': type('string').describe(
          'The content generation of the object, if applied to an object.',
        ),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'object?': type('string').describe('The name of the object, if applied to an object.'),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketDefaultObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketDefaultObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        entity: 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'generation?': type('string').describe(
          'The content generation of the object, if applied to an object.',
        ),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'object?': type('string').describe('The name of the object, if applied to an object.'),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFolders: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'pageSize?': 'number.integer >= 0',
        'pageToken?': 'string',
        'prefix?': 'string',
        'startOffset?': 'string',
      }),
    )
    .output(FoldersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFolders: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'recursive?': 'boolean',
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the folder in RFC 3339 format.'),
        'id?': type('string').describe(
          'The ID of the folder, including the bucket name, folder name.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For folders, this is always storage#folder.',
        ),
        'metageneration?': type('string').describe(
          'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
        ),
        'name?': type('string').describe(
          'The name of the folder. Required if not specified by URL parameter.',
        ),
        'pendingRenameInfo?': type({
          'operationId?': type('string').describe('The ID of the rename folder operation.'),
        }).describe(
          'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
        ),
        'selfLink?': type('string').describe('The link to this folder.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The modification time of the folder metadata in RFC 3339 format.'),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFoldersFolder: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        folder: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    )
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketFoldersFolder: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        folder: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        sourceFolder: 'string',
        destinationFolder: 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'optionsRequestedPolicyVersion?': 'number.integer >= 1',
        'userProject?': 'string',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
        'bindings?': type(
          type({
            'condition?': ExprSchema.describe(
              'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
            ),
            'members?': type('string[]').describe(
              'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
            ),
            'role?': type('string').describe(
              'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
            ),
          }),
        )
          .array()
          .describe(
            'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          ),
        'etag?': type('string').describe('HTTP 1.1  Entity tag for the policy.'),
        'kind?': type('string').describe(
          'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
        ),
        'resourceId?': type('string').describe(
          'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The IAM policy format version.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIamTestPermissions: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        permissions: 'string[]',
        'userProject?': 'string',
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketLockRetentionPolicy: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        ifMetagenerationMatch: 'string',
        'userProject?': 'string',
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFolders: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'pageSize?': 'number.integer >= 0',
        'pageToken?': 'string',
        'prefix?': 'string',
      }),
    )
    .output(ManagedFoldersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketManagedFolders: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the managed folder in RFC 3339 format.'),
        'id?': type('string').describe(
          'The ID of the managed folder, including the bucket name and managed folder name.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For managed folders, this is always storage#managedFolder.',
        ),
        'metageneration?': type('string').describe(
          'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
        ),
        'name?': type('string').describe(
          'The name of the managed folder. Required if not specified by URL parameter.',
        ),
        'selfLink?': type('string').describe('The link to this managed folder.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The last update time of the managed folder metadata in RFC 3339 format.'),
      }),
    )
    .output(ManagedFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        managedFolder: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    )
    .output(ManagedFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        managedFolder: 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        managedFolder: 'string',
        'optionsRequestedPolicyVersion?': 'number.integer >= 1',
        'userProject?': 'string',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        managedFolder: 'string',
        'userProject?': 'string',
        'bindings?': type(
          type({
            'condition?': ExprSchema.describe(
              'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
            ),
            'members?': type('string[]').describe(
              'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
            ),
            'role?': type('string').describe(
              'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
            ),
          }),
        )
          .array()
          .describe(
            'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          ),
        'etag?': type('string').describe('HTTP 1.1  Entity tag for the policy.'),
        'kind?': type('string').describe(
          'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
        ),
        'resourceId?': type('string').describe(
          'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The IAM policy format version.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIamTestPermissions: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        managedFolder: 'string',
        permissions: 'string[]',
        'userProject?': 'string',
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigs: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
      }),
    )
    .output(NotificationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketNotificationConfigs: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'userProject?': 'string',
        'custom_attributes?': type({ '[string]': 'string' }).describe(
          'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for this subscription notification.'),
        'event_types?': type('string[]').describe(
          'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
        ),
        'id?': type('string').describe('The ID of the notification.'),
        'kind?': type('string').describe(
          'The kind of item this is. For notifications, this is always storage#notification.',
        ),
        'object_name_prefix?': type('string').describe(
          'If present, only apply this notification configuration to object names that begin with this prefix.',
        ),
        'payload_format?': type('string').describe('The desired content of the Payload.'),
        'selfLink?': type('string').describe('The canonical URL of this notification.'),
        'topic?': type('string').describe(
          "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
        ),
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigsNotification: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        notification: 'string',
        'userProject?': 'string',
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketNotificationConfigsNotification: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        notification: 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketO: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'includeFoldersAsPrefixes?': 'boolean',
        'includeTrailingDelimiter?': 'boolean',
        'matchGlob?': 'string',
        'maxResults?': 'number.integer >= 0',
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'softDeleted?': 'boolean',
        'startOffset?': 'string',
        'userProject?': 'string',
        'versions?': 'boolean',
      }),
    )
    .output(ObjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketO: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'contentEncoding?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'kmsKeyName?': 'string',
        'name?': 'string',
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOBulkRestore: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'allowOverwrite?': type('boolean').describe(
          'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
        ),
        'copySourceAcl?': type('boolean').describe(
          "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
        ),
        'matchGlobs?': type('string[]').describe(
          'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
        ),
        'softDeletedAfterTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Restores only the objects that were soft-deleted after this time.'),
        'softDeletedBeforeTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Restores only the objects that were soft-deleted before this time.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOWatch: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'delimiter?': 'string',
        'endOffset?': 'string',
        'includeTrailingDelimiter?': 'boolean',
        'maxResults?': 'number.integer >= 0',
        'pageToken?': 'string',
        'prefix?': 'string',
        'projection?': "'full' | 'noAcl'",
        'startOffset?': 'string',
        'userProject?': 'string',
        'versions?': 'boolean',
        'address?': type('string').describe(
          'The address where notifications are delivered for this channel.',
        ),
        'expiration?': type('string').describe(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
        'id?': type('string').describe(
          'A UUID or similar unique string that identifies this channel.',
        ),
        'kind?': type('string').describe(
          'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
        ),
        'params?': type({
          '[string]': type('string').describe('Declares a new parameter by name.'),
        }).describe('Additional parameters controlling delivery channel behavior. Optional.'),
        'payload?': type('boolean').describe(
          'A Boolean value to indicate whether payload is wanted. Optional.',
        ),
        'resourceId?': type('string').describe(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
        'resourceUri?': type('string').describe(
          'A version-specific identifier for the watched resource.',
        ),
        'token?': type('string').describe(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
        'type?': type('string').describe('The type of delivery mechanism used for this channel.'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'softDeleted?': 'boolean',
        'userProject?': 'string',
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'overrideUnlockedRetention?': 'boolean',
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
        'cacheControl?': type('string').describe(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
        'componentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
        'contentDisposition?': type('string').describe('Content-Disposition of the object data.'),
        'contentEncoding?': type('string').describe('Content-Encoding of the object data.'),
        'contentLanguage?': type('string').describe('Content-Language of the object data.'),
        'contentType?': type('string').describe(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
        'crc32c?': type('string').describe(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
        'customTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in RFC 3339 format specified by the user for an object.'),
        'customerEncryption?': type({
          'encryptionAlgorithm?': type('string').describe('The encryption algorithm.'),
          'keySha256?': type('string').describe('SHA256 hash value of the encryption key.'),
        }).describe(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the object.'),
        'eventBasedHold?': type('boolean').describe(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
        'hardDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
        'id?': type('string').describe(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For objects, this is always storage#object.',
        ),
        'kmsKeyName?': type('string').describe(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
        'md5Hash?': type('string').describe(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
        'mediaLink?': type('string').describe('Media download link.'),
        'metadata?': type({
          '[string]': type('string').describe('An individual metadata entry.'),
        }).describe('User-provided metadata, in key/value pairs.'),
        'metageneration?': type('string').describe(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
        'name?': type('string').describe(
          'The name of the object. Required if not specified by URL parameter.',
        ),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form user-userId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe('The owner of the object. This will always be the uploader of the object.'),
        'retention?': type({
          'mode?': type('string').describe(
            "The bucket's object retention mode, can only be Unlocked or Locked.",
          ),
          'retainUntilTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A time in RFC 3339 format until which object retention protects this object.',
          ),
        }).describe('A collection of object level retention parameters.'),
        'retentionExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
        'selfLink?': type('string').describe('The link to this object.'),
        'size?': type('string').describe('Content-Length of the data in bytes.'),
        'softDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the object became soft-deleted in RFC 3339 format.'),
        'storageClass?': type('string').describe('Storage class of the object.'),
        'temporaryHold?': type('boolean').describe(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the object in RFC 3339 format.'),
        'timeDeleted?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
        'timeStorageClassUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'overrideUnlockedRetention?': 'boolean',
        'predefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
        'cacheControl?': type('string').describe(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
        'componentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
        'contentDisposition?': type('string').describe('Content-Disposition of the object data.'),
        'contentEncoding?': type('string').describe('Content-Encoding of the object data.'),
        'contentLanguage?': type('string').describe('Content-Language of the object data.'),
        'contentType?': type('string').describe(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
        'crc32c?': type('string').describe(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
        'customTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in RFC 3339 format specified by the user for an object.'),
        'customerEncryption?': type({
          'encryptionAlgorithm?': type('string').describe('The encryption algorithm.'),
          'keySha256?': type('string').describe('SHA256 hash value of the encryption key.'),
        }).describe(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the object.'),
        'eventBasedHold?': type('boolean').describe(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
        'hardDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
        'id?': type('string').describe(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For objects, this is always storage#object.',
        ),
        'kmsKeyName?': type('string').describe(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
        'md5Hash?': type('string').describe(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
        'mediaLink?': type('string').describe('Media download link.'),
        'metadata?': type({
          '[string]': type('string').describe('An individual metadata entry.'),
        }).describe('User-provided metadata, in key/value pairs.'),
        'metageneration?': type('string').describe(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
        'name?': type('string').describe(
          'The name of the object. Required if not specified by URL parameter.',
        ),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form user-userId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe('The owner of the object. This will always be the uploader of the object.'),
        'retention?': type({
          'mode?': type('string').describe(
            "The bucket's object retention mode, can only be Unlocked or Locked.",
          ),
          'retainUntilTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A time in RFC 3339 format until which object retention protects this object.',
          ),
        }).describe('A collection of object level retention parameters.'),
        'retentionExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
        'selfLink?': type('string').describe('The link to this object.'),
        'size?': type('string').describe('Content-Length of the data in bytes.'),
        'softDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the object became soft-deleted in RFC 3339 format.'),
        'storageClass?': type('string').describe('Storage class of the object.'),
        'temporaryHold?': type('boolean').describe(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the object in RFC 3339 format.'),
        'timeDeleted?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
        'timeStorageClassUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    )
    .output(ObjectAccessControlsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectAcl: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entity?': type('string').describe(
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
        ),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        entity: 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    )
    .output(ObjectAccessControlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        entity: 'string',
        'generation?': 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        entity: 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObjectAclEntity: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        entity: 'string',
        'generation?': 'string',
        'userProject?': 'string',
        'domain?': type('string').describe('The domain associated with the entity, if any.'),
        'email?': type('string').describe('The email address associated with the entity, if any.'),
        'entityId?': type('string').describe('The ID for the entity, if any.'),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the access-control entry.'),
        'id?': type('string').describe('The ID of the access-control entry.'),
        'kind?': type('string').describe(
          'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
        ),
        'projectTeam?': type({
          'projectNumber?': type('string').describe('The project number.'),
          'team?': type('string').describe('The team.'),
        }).describe('The project team associated with the entity, if any.'),
        'role?': type('string').describe('The access permission for the entity.'),
        'selfLink?': type('string').describe('The link to this access-control entry.'),
      }),
    )
    .output(ObjectAccessControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectIam: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'generation?': 'string',
        'userProject?': 'string',
        'bindings?': type(
          type({
            'condition?': ExprSchema.describe(
              'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
            ),
            'members?': type('string[]').describe(
              'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
            ),
            'role?': type('string').describe(
              'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
            ),
          }),
        )
          .array()
          .describe(
            'An association between a role, which comes with a set of permissions, and members who may assume that role.',
          ),
        'etag?': type('string').describe('HTTP 1.1  Entity tag for the policy.'),
        'kind?': type('string').describe(
          'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
        ),
        'resourceId?': type('string').describe(
          'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
        ),
        'version?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The IAM policy format version.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIamTestPermissions: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        permissions: 'string[]',
        'generation?': 'string',
        'userProject?': 'string',
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectRestore: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        object: 'string',
        'copySourceAcl?': 'boolean',
        generation: 'string',
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'userProject?': 'string',
        'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
        'cacheControl?': type('string').describe(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
        'componentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
        'contentDisposition?': type('string').describe('Content-Disposition of the object data.'),
        'contentEncoding?': type('string').describe('Content-Encoding of the object data.'),
        'contentLanguage?': type('string').describe('Content-Language of the object data.'),
        'contentType?': type('string').describe(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
        'crc32c?': type('string').describe(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
        'customTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in RFC 3339 format specified by the user for an object.'),
        'customerEncryption?': type({
          'encryptionAlgorithm?': type('string').describe('The encryption algorithm.'),
          'keySha256?': type('string').describe('SHA256 hash value of the encryption key.'),
        }).describe(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the object.'),
        'eventBasedHold?': type('boolean').describe(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
        'hardDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
        'id?': type('string').describe(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For objects, this is always storage#object.',
        ),
        'kmsKeyName?': type('string').describe(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
        'md5Hash?': type('string').describe(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
        'mediaLink?': type('string').describe('Media download link.'),
        'metadata?': type({
          '[string]': type('string').describe('An individual metadata entry.'),
        }).describe('User-provided metadata, in key/value pairs.'),
        'metageneration?': type('string').describe(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
        'name?': type('string').describe(
          'The name of the object. Required if not specified by URL parameter.',
        ),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form user-userId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe('The owner of the object. This will always be the uploader of the object.'),
        'retention?': type({
          'mode?': type('string').describe(
            "The bucket's object retention mode, can only be Unlocked or Locked.",
          ),
          'retainUntilTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A time in RFC 3339 format until which object retention protects this object.',
          ),
        }).describe('A collection of object level retention parameters.'),
        'retentionExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
        'selfLink?': type('string').describe('The link to this object.'),
        'size?': type('string').describe('Content-Length of the data in bytes.'),
        'softDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the object became soft-deleted in RFC 3339 format.'),
        'storageClass?': type('string').describe('Storage class of the object.'),
        'temporaryHold?': type('boolean').describe(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the object in RFC 3339 format.'),
        'timeDeleted?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
        'timeStorageClassUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperations: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer >= 0',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperationsOperationId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        operationId: 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOperationsOperationIdCancel: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        bucket: 'string',
        operationId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBDestinationBucketODestinationObjectCompose: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'kmsKeyName?': 'string',
        'userProject?': 'string',
        'destination?': ObjectSchema.describe('Properties of the resulting object.'),
        'kind?': type('string').describe('The kind of item this is.'),
        'sourceObjects?': type(
          type({
            'generation?': type('string').describe(
              'The generation of this object to use as the source.',
            ),
            'name?': type('string').describe(
              "The source object's name. All source objects must reside in the same bucket.",
            ),
            'objectPreconditions?': type({
              'ifGenerationMatch?': type('string').describe(
                'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
              ),
            }).describe('Conditions that must be met for this operation to execute.'),
          }),
        )
          .array()
          .describe('The list of source objects that will be concatenated into a single object.'),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
        'destinationKmsKeyName?': 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'ifSourceGenerationMatch?': 'string',
        'ifSourceGenerationNotMatch?': 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
        'projection?': "'full' | 'noAcl'",
        'sourceGeneration?': 'string',
        'userProject?': 'string',
        'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
        'bucket?': type('string').describe('The name of the bucket containing this object.'),
        'cacheControl?': type('string').describe(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
        'componentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
        'contentDisposition?': type('string').describe('Content-Disposition of the object data.'),
        'contentEncoding?': type('string').describe('Content-Encoding of the object data.'),
        'contentLanguage?': type('string').describe('Content-Language of the object data.'),
        'contentType?': type('string').describe(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
        'crc32c?': type('string').describe(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
        'customTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in RFC 3339 format specified by the user for an object.'),
        'customerEncryption?': type({
          'encryptionAlgorithm?': type('string').describe('The encryption algorithm.'),
          'keySha256?': type('string').describe('SHA256 hash value of the encryption key.'),
        }).describe(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the object.'),
        'eventBasedHold?': type('boolean').describe(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
        'generation?': type('string').describe(
          'The content generation of this object. Used for object versioning.',
        ),
        'hardDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
        'id?': type('string').describe(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For objects, this is always storage#object.',
        ),
        'kmsKeyName?': type('string').describe(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
        'md5Hash?': type('string').describe(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
        'mediaLink?': type('string').describe('Media download link.'),
        'metadata?': type({
          '[string]': type('string').describe('An individual metadata entry.'),
        }).describe('User-provided metadata, in key/value pairs.'),
        'metageneration?': type('string').describe(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
        'name?': type('string').describe(
          'The name of the object. Required if not specified by URL parameter.',
        ),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form user-userId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe('The owner of the object. This will always be the uploader of the object.'),
        'retention?': type({
          'mode?': type('string').describe(
            "The bucket's object retention mode, can only be Unlocked or Locked.",
          ),
          'retainUntilTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A time in RFC 3339 format until which object retention protects this object.',
          ),
        }).describe('A collection of object level retention parameters.'),
        'retentionExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
        'selfLink?': type('string').describe('The link to this object.'),
        'size?': type('string').describe('Content-Length of the data in bytes.'),
        'softDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the object became soft-deleted in RFC 3339 format.'),
        'storageClass?': type('string').describe('Storage class of the object.'),
        'temporaryHold?': type('boolean').describe(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the object in RFC 3339 format.'),
        'timeDeleted?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
        'timeStorageClassUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
        'destinationKmsKeyName?': 'string',
        'destinationPredefinedAcl?':
          "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
        'ifGenerationMatch?': 'string',
        'ifGenerationNotMatch?': 'string',
        'ifMetagenerationMatch?': 'string',
        'ifMetagenerationNotMatch?': 'string',
        'ifSourceGenerationMatch?': 'string',
        'ifSourceGenerationNotMatch?': 'string',
        'ifSourceMetagenerationMatch?': 'string',
        'ifSourceMetagenerationNotMatch?': 'string',
        'maxBytesRewrittenPerCall?': 'string',
        'projection?': "'full' | 'noAcl'",
        'rewriteToken?': 'string',
        'sourceGeneration?': 'string',
        'userProject?': 'string',
        'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
        'bucket?': type('string').describe('The name of the bucket containing this object.'),
        'cacheControl?': type('string').describe(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
        'componentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
        'contentDisposition?': type('string').describe('Content-Disposition of the object data.'),
        'contentEncoding?': type('string').describe('Content-Encoding of the object data.'),
        'contentLanguage?': type('string').describe('Content-Language of the object data.'),
        'contentType?': type('string').describe(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
        'crc32c?': type('string').describe(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
        'customTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in RFC 3339 format specified by the user for an object.'),
        'customerEncryption?': type({
          'encryptionAlgorithm?': type('string').describe('The encryption algorithm.'),
          'keySha256?': type('string').describe('SHA256 hash value of the encryption key.'),
        }).describe(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
        'etag?': type('string').describe('HTTP 1.1 Entity tag for the object.'),
        'eventBasedHold?': type('boolean').describe(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
        'generation?': type('string').describe(
          'The content generation of this object. Used for object versioning.',
        ),
        'hardDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
        'id?': type('string').describe(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
        'kind?': type('string').describe(
          'The kind of item this is. For objects, this is always storage#object.',
        ),
        'kmsKeyName?': type('string').describe(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
        'md5Hash?': type('string').describe(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
        'mediaLink?': type('string').describe('Media download link.'),
        'metadata?': type({
          '[string]': type('string').describe('An individual metadata entry.'),
        }).describe('User-provided metadata, in key/value pairs.'),
        'metageneration?': type('string').describe(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
        'name?': type('string').describe(
          'The name of the object. Required if not specified by URL parameter.',
        ),
        'owner?': type({
          'entity?': type('string').describe('The entity, in the form user-userId.'),
          'entityId?': type('string').describe('The ID for the entity.'),
        }).describe('The owner of the object. This will always be the uploader of the object.'),
        'retention?': type({
          'mode?': type('string').describe(
            "The bucket's object retention mode, can only be Unlocked or Locked.",
          ),
          'retainUntilTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'A time in RFC 3339 format until which object retention protects this object.',
          ),
        }).describe('A collection of object level retention parameters.'),
        'retentionExpirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
        'selfLink?': type('string').describe('The link to this object.'),
        'size?': type('string').describe('Content-Length of the data in bytes.'),
        'softDeleteTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time at which the object became soft-deleted in RFC 3339 format.'),
        'storageClass?': type('string').describe('Storage class of the object.'),
        'temporaryHold?': type('boolean').describe(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
        'timeCreated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The creation time of the object in RFC 3339 format.'),
        'timeDeleted?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
        'timeStorageClassUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      }),
    )
    .output(RewriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
