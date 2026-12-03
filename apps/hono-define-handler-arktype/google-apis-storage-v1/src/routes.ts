import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnywhereCacheSchema = type({
  'admissionPolicy?': type('string').describe('The cache-level entry admission policy.'),
  'anywhereCacheId?': type('string').describe('The ID of the Anywhere cache instance.'),
  'bucket?': type('string').describe('The name of the bucket containing this cache instance.'),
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
  'ttl?': type('string').describe('The TTL of all cache entries in whole seconds. e.g., "7200s". '),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The modification time of the cache instance metadata in RFC 3339 format.'),
  'zone?': type('string').describe(
    'The zone in which the cache instance is running. For example, us-central1-a.',
  ),
}).describe('An Anywhere Cache instance.')

export type AnywhereCache = typeof AnywhereCacheSchema.infer

export const AnywhereCachesSchema = type({
  'items?': type(AnywhereCacheSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of Anywhere Caches, this is always storage#anywhereCaches.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('A list of Anywhere Caches.')

export type AnywhereCaches = typeof AnywhereCachesSchema.infer

export const BucketAccessControlSchema = type({
  'bucket?': type('string').describe('The name of the bucket.'),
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
}).describe('An access-control entry.')

export type BucketAccessControl = typeof BucketAccessControlSchema.infer

export const ObjectAccessControlSchema = type({
  'bucket?': type('string').describe('The name of the bucket.'),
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
}).describe('An access-control entry.')

export type ObjectAccessControl = typeof ObjectAccessControlSchema.infer

export const BucketSchema = type({
  'acl?': type(BucketAccessControlSchema).array().describe('Access controls on the bucket.'),
  'autoclass?': type({
    'enabled?': type('boolean').describe('Whether or not Autoclass is enabled on this bucket'),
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
  'labels?': type({ '[string]': type('string').describe('An individual label entry.') }).describe(
    'User-provided labels, in key/value pairs.',
  ),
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
          'age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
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
}).describe('A bucket.')

export type Bucket = typeof BucketSchema.infer

export const BucketAccessControlsSchema = type({
  'items?': type(BucketAccessControlSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of bucket access control entries, this is always storage#bucketAccessControls.',
  ),
}).describe('An access-control list.')

export type BucketAccessControls = typeof BucketAccessControlsSchema.infer

export const BucketsSchema = type({
  'items?': type(BucketSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of buckets, this is always storage#buckets.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('A list of buckets.')

export type Buckets = typeof BucketsSchema.infer

export const BulkRestoreObjectsRequestSchema = type({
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
}).describe('A bulk restore objects request.')

export type BulkRestoreObjectsRequest = typeof BulkRestoreObjectsRequestSchema.infer

export const ChannelSchema = type({
  'address?': type('string').describe(
    'The address where notifications are delivered for this channel.',
  ),
  'expiration?': type('string').describe(
    'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
  ),
  'id?': type('string').describe('A UUID or similar unique string that identifies this channel.'),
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
}).describe('An notification channel used to watch for resource changes.')

export type Channel = typeof ChannelSchema.infer

export const ObjectSchema = type({
  'acl?': type(ObjectAccessControlSchema).array().describe('Access controls on the object.'),
  'bucket?': type('string').describe('The name of the bucket containing this object.'),
  'cacheControl?': type('string').describe(
    'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
  ),
  'componentCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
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
    ).describe('A time in RFC 3339 format until which object retention protects this object.'),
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
}).describe('An object.')

export type Object = typeof ObjectSchema.infer

export const ComposeRequestSchema = type({
  'destination?': ObjectSchema.describe('Properties of the resulting object.'),
  'kind?': type('string').describe('The kind of item this is.'),
  'sourceObjects?': type(
    type({
      'generation?': type('string').describe('The generation of this object to use as the source.'),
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
}).describe('A Compose request.')

export type ComposeRequest = typeof ComposeRequestSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'An optional description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax. The application context of the containing message determines which well-known feature set of CEL is supported.',
  ),
  'location?': type('string').describe(
    'An optional string indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'An optional title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
}).describe(
  'Represents an expression text. Example: title: "User account presence" description: "Determines whether the request has a user account" expression: "size(request.user) > 0"',
)

export type Expr = typeof ExprSchema.infer

export const FolderSchema = type({
  'bucket?': type('string').describe('The name of the bucket containing this folder.'),
  'createTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the folder in RFC 3339 format.'),
  'id?': type('string').describe('The ID of the folder, including the bucket name, folder name.'),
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
}).describe('A folder. Only available in buckets with hierarchical namespace enabled.')

export type Folder = typeof FolderSchema.infer

export const FoldersSchema = type({
  'items?': type(FolderSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of folders, this is always storage#folders.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('A list of folders.')

export type Folders = typeof FoldersSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English.',
  ),
}).describe(
  'The "Status" type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each "Status" message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is "false", it means the operation is still in progress. If "true", the operation is completed, and either "error" or "response" is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the "name" should be a resource name ending with "operations/{operationId}".',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as "Delete", the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type "XxxResponse", where "Xxx" is the original method name. For example, if the original method name is "TakeSnapshot()", the inferred response type is "TakeSnapshotResponse".',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for storage.buckets.operations.list.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const HmacKeyMetadataSchema = type({
  'accessId?': type('string').describe('The ID of the HMAC Key.'),
  'etag?': type('string').describe('HTTP 1.1 Entity tag for the HMAC key.'),
  'id?': type('string').describe(
    'The ID of the HMAC key, including the Project ID and the Access ID.',
  ),
  'kind?': type('string').describe(
    'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
  ),
  'projectId?': type('string').describe(
    'Project ID owning the service account to which the key authenticates.',
  ),
  'selfLink?': type('string').describe('The link to this resource.'),
  'serviceAccountEmail?': type('string').describe(
    "The email address of the key's associated service account.",
  ),
  'state?': type('string').describe(
    'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
  ),
  'timeCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the HMAC key in RFC 3339 format.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last modification time of the HMAC key metadata in RFC 3339 format.'),
}).describe('JSON template to produce a JSON-style HMAC Key metadata resource.')

export type HmacKeyMetadata = typeof HmacKeyMetadataSchema.infer

export const HmacKeySchema = type({
  'kind?': type('string').describe(
    'The kind of item this is. For HMAC keys, this is always storage#hmacKey.',
  ),
  'metadata?': HmacKeyMetadataSchema.describe('Key metadata.'),
  'secret?': type('string').describe('HMAC secret key material.'),
}).describe('JSON template to produce a JSON-style HMAC Key resource for Create responses.')

export type HmacKey = typeof HmacKeySchema.infer

export const HmacKeysMetadataSchema = type({
  'items?': type(HmacKeyMetadataSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of hmacKeys, this is always storage#hmacKeysMetadata.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('A list of hmacKeys.')

export type HmacKeysMetadata = typeof HmacKeysMetadataSchema.infer

export const ManagedFolderSchema = type({
  'bucket?': type('string').describe('The name of the bucket containing this managed folder.'),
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
}).describe('A managed folder.')

export type ManagedFolder = typeof ManagedFolderSchema.infer

export const ManagedFoldersSchema = type({
  'items?': type(ManagedFolderSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of managed folders, this is always storage#managedFolders.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('A list of managed folders.')

export type ManagedFolders = typeof ManagedFoldersSchema.infer

export const NotificationSchema = type({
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
}).describe('A subscription to receive Google PubSub notifications.')

export type Notification = typeof NotificationSchema.infer

export const NotificationsSchema = type({
  'items?': type(NotificationSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of notifications, this is always storage#notifications.',
  ),
}).describe('A list of notification subscriptions.')

export type Notifications = typeof NotificationsSchema.infer

export const ObjectAccessControlsSchema = type({
  'items?': type(ObjectAccessControlSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of object access control entries, this is always storage#objectAccessControls.',
  ),
}).describe('An access-control list.')

export type ObjectAccessControls = typeof ObjectAccessControlsSchema.infer

export const ObjectsSchema = type({
  'items?': type(ObjectSchema).array().describe('The list of items.'),
  'kind?': type('string').describe(
    'The kind of item this is. For lists of objects, this is always storage#objects.',
  ),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'prefixes?': type('string[]').describe(
    'The list of prefixes of objects matching-but-not-listed up to and including the requested delimiter.',
  ),
}).describe('A list of objects.')

export type Objects = typeof ObjectsSchema.infer

export const PolicySchema = type({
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
}).describe('A bucket/object/managedFolder IAM policy.')

export type Policy = typeof PolicySchema.infer

export const RewriteResponseSchema = type({
  'done?': type('boolean').describe(
    'true if the copy is finished; otherwise, false if the copy is in progress. This property is always present in the response.',
  ),
  'kind?': type('string').describe('The kind of item this is.'),
  'objectSize?': type('string').describe(
    'The total size of the object being copied in bytes. This property is always present in the response.',
  ),
  'resource?': ObjectSchema.describe(
    'A resource containing the metadata for the copied-to object. This property is present in the response only when copying completes.',
  ),
  'rewriteToken?': type('string').describe(
    'A token to use in subsequent requests to continue copying data. This token is present in the response only when there is more data to copy.',
  ),
  'totalBytesRewritten?': type('string').describe(
    'The total bytes written so far, which can be used to provide a waiting user with a progress indicator. This property is always present in the response.',
  ),
}).describe('A rewrite response.')

export type RewriteResponse = typeof RewriteResponseSchema.infer

export const ServiceAccountSchema = type({
  'email_address?': type('string').describe('The ID of the notification.'),
  'kind?': type('string').describe(
    'The kind of item this is. For notifications, this is always storage#notification.',
  ),
}).describe('A subscription to receive Google PubSub notifications.')

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const TestIamPermissionsResponseSchema = type({
  'kind?': type('string').describe('The kind of item this is.'),
  'permissions?': type('string[]').describe(
    'The permissions held by the caller. Permissions are always of the format storage.resource.capability, where resource is one of buckets, objects, or managedFolders. The supported permissions are as follows:  \n- storage.buckets.delete — Delete bucket.  \n- storage.buckets.get — Read bucket metadata.  \n- storage.buckets.getIamPolicy — Read bucket IAM policy.  \n- storage.buckets.create — Create bucket.  \n- storage.buckets.list — List buckets.  \n- storage.buckets.setIamPolicy — Update bucket IAM policy.  \n- storage.buckets.update — Update bucket metadata.  \n- storage.objects.delete — Delete object.  \n- storage.objects.get — Read object data and metadata.  \n- storage.objects.getIamPolicy — Read object IAM policy.  \n- storage.objects.create — Create object.  \n- storage.objects.list — List objects.  \n- storage.objects.setIamPolicy — Update object IAM policy.  \n- storage.objects.update — Update object metadata. \n- storage.managedFolders.delete — Delete managed folder.  \n- storage.managedFolders.get — Read managed folder metadata.  \n- storage.managedFolders.getIamPolicy — Read managed folder IAM policy.  \n- storage.managedFolders.create — Create managed folder.  \n- storage.managedFolders.list — List managed folders.  \n- storage.managedFolders.setIamPolicy — Update managed folder IAM policy.',
  ),
}).describe('A storage.(buckets|objects|managedFolders).testIamPermissions response.')

export type TestIamPermissionsResponse = typeof TestIamPermissionsResponseSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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

export const getBHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      project: 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'prefix?': 'string',
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketsSchema['~standard'] },
})

export const postBHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      project: 'string',
      'enableObjectRetention?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'predefinedAcl?':
        "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
      'predefinedDefaultObjectAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketSchema['~standard'] },
  response: { '~standard': BucketSchema['~standard'] },
})

export const getBBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketSchema['~standard'] },
})

export const putBBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'predefinedAcl?':
        "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
      'predefinedDefaultObjectAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketSchema['~standard'] },
  response: { '~standard': BucketSchema['~standard'] },
})

export const deleteBBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const patchBBucketHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'predefinedAcl?':
        "'authenticatedRead' | 'private' | 'projectPrivate' | 'publicRead' | 'publicReadWrite'",
      'predefinedDefaultObjectAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketSchema['~standard'] },
  response: { '~standard': BucketSchema['~standard'] },
})

export const getBBucketAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketAccessControlsSchema['~standard'] },
})

export const postBBucketAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketAccessControlSchema['~standard'] },
  response: { '~standard': BucketAccessControlSchema['~standard'] },
})

export const getBBucketAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketAccessControlSchema['~standard'] },
})

export const putBBucketAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketAccessControlSchema['~standard'] },
  response: { '~standard': BucketAccessControlSchema['~standard'] },
})

export const deleteBBucketAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const patchBBucketAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': BucketAccessControlSchema['~standard'] },
  response: { '~standard': BucketAccessControlSchema['~standard'] },
})

export const getBBucketAnywhereCachesHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnywhereCachesSchema['~standard'] },
})

export const postBBucketAnywhereCachesHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnywhereCacheSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', anywhereCacheId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnywhereCacheSchema['~standard'] },
})

export const patchBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', anywhereCacheId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AnywhereCacheSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postBBucketAnywhereCachesAnywhereCacheIdDisableHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', anywhereCacheId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnywhereCacheSchema['~standard'] },
})

export const postBBucketAnywhereCachesAnywhereCacheIdPauseHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', anywhereCacheId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnywhereCacheSchema['~standard'] },
})

export const postBBucketAnywhereCachesAnywhereCacheIdResumeHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', anywhereCacheId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnywhereCacheSchema['~standard'] },
})

export const getBBucketDefaultObjectAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ObjectAccessControlsSchema['~standard'] },
})

export const postBBucketDefaultObjectAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const getBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const putBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const deleteBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const patchBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', entity: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const getBBucketFoldersHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'delimiter?': 'string',
      'endOffset?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'prefix?': 'string',
      'startOffset?': 'string',
    })['~standard'],
  },
  response: { '~standard': FoldersSchema['~standard'] },
})

export const postBBucketFoldersHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': FolderSchema['~standard'] },
  response: { '~standard': FolderSchema['~standard'] },
})

export const getBBucketFoldersFolderHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', folder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
    })['~standard'],
  },
  response: { '~standard': FolderSchema['~standard'] },
})

export const deleteBBucketFoldersFolderHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', folder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
    })['~standard'],
  },
})

export const postBBucketFoldersSourceFolderRenameToFoldersDestinationFolderHandler = defineHandler({
  param: {
    '~standard': type({ bucket: 'string', sourceFolder: 'string', destinationFolder: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifSourceMetagenerationMatch?': 'string',
      'ifSourceMetagenerationNotMatch?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getBBucketIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'optionsRequestedPolicyVersion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const putBBucketIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getBBucketIamTestPermissionsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      permissions: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const postBBucketLockRetentionPolicyHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      ifMetagenerationMatch: 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': BucketSchema['~standard'] },
})

export const getBBucketManagedFoldersHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'prefix?': 'string',
    })['~standard'],
  },
  response: { '~standard': ManagedFoldersSchema['~standard'] },
})

export const postBBucketManagedFoldersHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ManagedFolderSchema['~standard'] },
  response: { '~standard': ManagedFolderSchema['~standard'] },
})

export const getBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', managedFolder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
    })['~standard'],
  },
  response: { '~standard': ManagedFolderSchema['~standard'] },
})

export const deleteBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', managedFolder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
    })['~standard'],
  },
})

export const getBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', managedFolder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'optionsRequestedPolicyVersion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const putBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', managedFolder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getBBucketManagedFoldersManagedFolderIamTestPermissionsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', managedFolder: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      permissions: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const getBBucketNotificationConfigsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': NotificationsSchema['~standard'] },
})

export const postBBucketNotificationConfigsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': NotificationSchema['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const getBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', notification: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const deleteBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', notification: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const getBBucketOHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'delimiter?': 'string',
      'endOffset?': 'string',
      'includeFoldersAsPrefixes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeTrailingDelimiter?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'matchGlob?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'prefix?': 'string',
      'projection?': "'full' | 'noAcl'",
      'softDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startOffset?': 'string',
      'userProject?': 'string',
      'versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ObjectsSchema['~standard'] },
})

export const postBBucketOHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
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
    })['~standard'],
  },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const postBBucketOBulkRestoreHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': BulkRestoreObjectsRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postBBucketOWatchHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'delimiter?': 'string',
      'endOffset?': 'string',
      'includeTrailingDelimiter?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'prefix?': 'string',
      'projection?': "'full' | 'noAcl'",
      'startOffset?': 'string',
      'userProject?': 'string',
      'versions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
  response: { '~standard': ChannelSchema['~standard'] },
})

export const getBBucketOObjectHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'ifGenerationMatch?': 'string',
      'ifGenerationNotMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'projection?': "'full' | 'noAcl'",
      'softDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const putBBucketOObjectHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'ifGenerationMatch?': 'string',
      'ifGenerationNotMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'overrideUnlockedRetention?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'predefinedAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const deleteBBucketOObjectHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'ifGenerationMatch?': 'string',
      'ifGenerationNotMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const patchBBucketOObjectHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'ifGenerationMatch?': 'string',
      'ifGenerationNotMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'overrideUnlockedRetention?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'predefinedAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getBBucketOObjectAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ObjectAccessControlsSchema['~standard'] },
})

export const postBBucketOObjectAclHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const getBBucketOObjectAclEntityHandler = defineHandler({
  param: {
    '~standard': type({ bucket: 'string', object: 'string', entity: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const putBBucketOObjectAclEntityHandler = defineHandler({
  param: {
    '~standard': type({ bucket: 'string', object: 'string', entity: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const deleteBBucketOObjectAclEntityHandler = defineHandler({
  param: {
    '~standard': type({ bucket: 'string', object: 'string', entity: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const patchBBucketOObjectAclEntityHandler = defineHandler({
  param: {
    '~standard': type({ bucket: 'string', object: 'string', entity: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectAccessControlSchema['~standard'] },
  response: { '~standard': ObjectAccessControlSchema['~standard'] },
})

export const getBBucketOObjectIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const putBBucketOObjectIamHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': PolicySchema['~standard'] },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getBBucketOObjectIamTestPermissionsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      permissions: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'generation?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': TestIamPermissionsResponseSchema['~standard'] },
})

export const postBBucketOObjectRestoreHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', object: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'copySourceAcl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      generation: 'string',
      'ifGenerationMatch?': 'string',
      'ifGenerationNotMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'ifMetagenerationNotMatch?': 'string',
      'projection?': "'full' | 'noAcl'",
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObjectSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getBBucketOperationsHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'filter?': 'string',
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const getBBucketOperationsOperationIdHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postBBucketOperationsOperationIdCancelHandler = defineHandler({
  param: { '~standard': type({ bucket: 'string', operationId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const postBDestinationBucketODestinationObjectComposeHandler = defineHandler({
  param: {
    '~standard': type({ destinationBucket: 'string', destinationObject: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'destinationPredefinedAcl?':
        "'authenticatedRead' | 'bucketOwnerFullControl' | 'bucketOwnerRead' | 'private' | 'projectPrivate' | 'publicRead'",
      'ifGenerationMatch?': 'string',
      'ifMetagenerationMatch?': 'string',
      'kmsKeyName?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': ComposeRequestSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: {
      '~standard': type({
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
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
      })['~standard'],
    },
    json: { '~standard': ObjectSchema['~standard'] },
    response: { '~standard': ObjectSchema['~standard'] },
  })

export const postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: {
      '~standard': type({
        sourceBucket: 'string',
        sourceObject: 'string',
        destinationBucket: 'string',
        destinationObject: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'uploadType?': 'string',
        'userIp?': 'string',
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
      })['~standard'],
    },
    json: { '~standard': ObjectSchema['~standard'] },
    response: { '~standard': RewriteResponseSchema['~standard'] },
  })

export const postChannelsStopHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChannelSchema['~standard'] },
})

export const getProjectsProjectIdHmacKeysHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': 'string',
      'serviceAccountEmail?': 'string',
      'showDeletedKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': HmacKeysMetadataSchema['~standard'] },
})

export const postProjectsProjectIdHmacKeysHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      serviceAccountEmail: 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': HmacKeySchema['~standard'] },
})

export const getProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', accessId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': HmacKeyMetadataSchema['~standard'] },
})

export const putProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', accessId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  json: { '~standard': HmacKeyMetadataSchema['~standard'] },
  response: { '~standard': HmacKeyMetadataSchema['~standard'] },
})

export const deleteProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', accessId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'uploadType?': 'string',
      'userIp?': 'string',
      'userProject?': 'string',
    })['~standard'],
  },
  response: { '~standard': ServiceAccountSchema['~standard'] },
})
