import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnywhereCacheSchema = v.pipe(
  v.object({
    admissionPolicy: v.optional(
      v.pipe(v.string(), v.description('The cache-level entry admission policy.')),
    ),
    anywhereCacheId: v.optional(
      v.pipe(v.string(), v.description('The ID of the Anywhere cache instance.')),
    ),
    bucket: v.optional(
      v.pipe(v.string(), v.description('The name of the bucket containing this cache instance.')),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the cache instance in RFC 3339 format.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#anywhereCache'),
      v.description(
        'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
      ),
    ),
    pendingUpdate: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if the cache instance has an active Update long-running operation.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('The link to this cache instance.'))),
    state: v.optional(
      v.pipe(v.string(), v.description('The current state of the cache instance.')),
    ),
    ttl: v.optional(
      v.pipe(
        v.string(),
        v.description('The TTL of all cache entries in whole seconds. e.g., "7200s". '),
      ),
    ),
    updateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The modification time of the cache instance metadata in RFC 3339 format.'),
      ),
    ),
    zone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The zone in which the cache instance is running. For example, us-central1-a.',
        ),
      ),
    ),
  }),
  v.description('An Anywhere Cache instance.'),
)

export type AnywhereCache = v.InferOutput<typeof AnywhereCacheSchema>

export const AnywhereCachesSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(AnywhereCacheSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#anywhereCaches'),
      v.description(
        'The kind of item this is. For lists of Anywhere Caches, this is always storage#anywhereCaches.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('A list of Anywhere Caches.'),
)

export type AnywhereCaches = v.InferOutput<typeof AnywhereCachesSchema>

export const BucketAccessControlSchema = v.pipe(
  v.object({
    bucket: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
    domain: v.optional(
      v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
    ),
    email: v.optional(
      v.pipe(v.string(), v.description('The email address associated with the entity, if any.')),
    ),
    entity: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
        ),
      ),
    ),
    entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
    etag: v.optional(
      v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#bucketAccessControl'),
      v.description(
        'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
      ),
    ),
    projectTeam: v.optional(
      v.pipe(
        v.partial(
          v.object({
            projectNumber: v.pipe(v.string(), v.description('The project number.')),
            team: v.pipe(v.string(), v.description('The team.')),
          }),
        ),
        v.description('The project team associated with the entity, if any.'),
      ),
    ),
    role: v.optional(v.pipe(v.string(), v.description('The access permission for the entity.'))),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('The link to this access-control entry.')),
    ),
  }),
  v.description('An access-control entry.'),
)

export type BucketAccessControl = v.InferOutput<typeof BucketAccessControlSchema>

export const ObjectAccessControlSchema = v.pipe(
  v.object({
    bucket: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
    domain: v.optional(
      v.pipe(v.string(), v.description('The domain associated with the entity, if any.')),
    ),
    email: v.optional(
      v.pipe(v.string(), v.description('The email address associated with the entity, if any.')),
    ),
    entity: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
        ),
      ),
    ),
    entityId: v.optional(v.pipe(v.string(), v.description('The ID for the entity, if any.'))),
    etag: v.optional(
      v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the access-control entry.')),
    ),
    generation: v.optional(
      v.pipe(
        v.string(),
        v.description('The content generation of the object, if applied to an object.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the access-control entry.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#objectAccessControl'),
      v.description(
        'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
      ),
    ),
    object: v.optional(
      v.pipe(v.string(), v.description('The name of the object, if applied to an object.')),
    ),
    projectTeam: v.optional(
      v.pipe(
        v.partial(
          v.object({
            projectNumber: v.pipe(v.string(), v.description('The project number.')),
            team: v.pipe(v.string(), v.description('The team.')),
          }),
        ),
        v.description('The project team associated with the entity, if any.'),
      ),
    ),
    role: v.optional(v.pipe(v.string(), v.description('The access permission for the entity.'))),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('The link to this access-control entry.')),
    ),
  }),
  v.description('An access-control entry.'),
)

export type ObjectAccessControl = v.InferOutput<typeof ObjectAccessControlSchema>

export const BucketSchema = v.pipe(
  v.object({
    acl: v.optional(
      v.pipe(v.array(BucketAccessControlSchema), v.description('Access controls on the bucket.')),
    ),
    autoclass: v.optional(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether or not Autoclass is enabled on this bucket'),
            ),
            terminalStorageClass: v.pipe(
              v.string(),
              v.description(
                'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
              ),
            ),
            terminalStorageClassUpdateTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
              ),
            ),
            toggleTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
              ),
            ),
          }),
        ),
        v.description("The bucket's Autoclass configuration."),
      ),
    ),
    billing: v.optional(
      v.pipe(
        v.partial(
          v.object({
            requesterPays: v.pipe(
              v.boolean(),
              v.description('When set to true, Requester Pays is enabled for this bucket.'),
            ),
          }),
        ),
        v.description("The bucket's billing configuration."),
      ),
    ),
    cors: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              maxAgeSeconds: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                ),
              ),
              method: v.pipe(
                v.array(v.string()),
                v.description(
                  'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                ),
              ),
              origin: v.pipe(
                v.array(v.string()),
                v.description(
                  'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                ),
              ),
              responseHeader: v.pipe(
                v.array(v.string()),
                v.description(
                  'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                ),
              ),
            }),
          ),
        ),
        v.description("The bucket's Cross-Origin Resource Sharing (CORS) configuration."),
      ),
    ),
    customPlacementConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            dataLocations: v.pipe(
              v.array(v.string()),
              v.description('The list of regional locations in which data is placed.'),
            ),
          }),
        ),
        v.description("The bucket's custom placement configuration for Custom Dual Regions."),
      ),
    ),
    defaultEventBasedHold: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
        ),
      ),
    ),
    defaultObjectAcl: v.optional(
      v.pipe(
        v.array(ObjectAccessControlSchema),
        v.description('Default access controls to apply to new objects when no ACL is provided.'),
      ),
    ),
    encryption: v.optional(
      v.pipe(
        v.partial(
          v.object({
            defaultKmsKeyName: v.pipe(
              v.string(),
              v.description(
                'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
              ),
            ),
          }),
        ),
        v.description('Encryption configuration for a bucket.'),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the bucket.'))),
    hierarchicalNamespace: v.optional(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('When set to true, hierarchical namespace is enabled for this bucket.'),
            ),
          }),
        ),
        v.description("The bucket's hierarchical namespace configuration."),
      ),
    ),
    iamConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bucketPolicyOnly: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                    ),
                  ),
                  lockedTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    ),
                  ),
                }),
              ),
              v.description(
                "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
              ),
            ),
            publicAccessPrevention: v.pipe(
              v.string(),
              v.description(
                "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
              ),
            ),
            uniformBucketLevelAccess: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set, access is controlled only by bucket-level or above IAM policies.',
                    ),
                  ),
                  lockedTime: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    ),
                  ),
                }),
              ),
              v.description("The bucket's uniform bucket-level access configuration."),
            ),
          }),
        ),
        v.description("The bucket's IAM configuration."),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the bucket. For buckets, the id and name properties are the same.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#bucket'),
      v.description('The kind of item this is. For buckets, this is always storage#bucket.'),
    ),
    labels: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('An individual label entry.'))),
        v.description('User-provided labels, in key/value pairs.'),
      ),
    ),
    lifecycle: v.optional(
      v.pipe(
        v.partial(
          v.object({
            rule: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.partial(
                        v.object({
                          storageClass: v.pipe(
                            v.string(),
                            v.description(
                              'Target storage class. Required iff the type of the action is SetStorageClass.',
                            ),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                            ),
                          ),
                        }),
                      ),
                      v.description('The action to take.'),
                    ),
                    condition: v.pipe(
                      v.partial(
                        v.object({
                          age: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                            ),
                          ),
                          createdBefore: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                            ),
                          ),
                          customTimeBefore: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                            ),
                          ),
                          daysSinceCustomTime: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                            ),
                          ),
                          daysSinceNoncurrentTime: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                            ),
                          ),
                          isLive: v.pipe(
                            v.boolean(),
                            v.description(
                              'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                            ),
                          ),
                          matchesPattern: v.pipe(
                            v.string(),
                            v.description(
                              'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                            ),
                          ),
                          matchesPrefix: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                            ),
                          ),
                          matchesStorageClass: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                            ),
                          ),
                          matchesSuffix: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                            ),
                          ),
                          noncurrentTimeBefore: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description(
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                            ),
                          ),
                          numNewerVersions: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description(
                              'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                            ),
                          ),
                        }),
                      ),
                      v.description('The condition(s) under which the action will be taken.'),
                    ),
                  }),
                ),
              ),
              v.description(
                'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
              ),
            ),
          }),
        ),
        v.description(
          "The bucket's lifecycle configuration. See lifecycle management for more information.",
        ),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
        ),
      ),
    ),
    locationType: v.optional(v.pipe(v.string(), v.description('The type of the bucket location.'))),
    logging: v.optional(
      v.pipe(
        v.partial(
          v.object({
            logBucket: v.pipe(
              v.string(),
              v.description(
                "The destination bucket where the current bucket's logs should be placed.",
              ),
            ),
            logObjectPrefix: v.pipe(v.string(), v.description('A prefix for log object names.')),
          }),
        ),
        v.description(
          "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
        ),
      ),
    ),
    metageneration: v.optional(
      v.pipe(v.string(), v.description('The metadata generation of this bucket.')),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of the bucket.'))),
    objectRetention: v.optional(
      v.pipe(
        v.partial(
          v.object({
            mode: v.pipe(
              v.string(),
              v.description("The bucket's object retention mode. Can be Enabled."),
            ),
          }),
        ),
        v.description("The bucket's object retention config."),
      ),
    ),
    owner: v.optional(
      v.pipe(
        v.partial(
          v.object({
            entity: v.pipe(
              v.string(),
              v.description('The entity, in the form project-owner-projectId.'),
            ),
            entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
          }),
        ),
        v.description("The owner of the bucket. This is always the project team's owner group."),
      ),
    ),
    projectNumber: v.optional(
      v.pipe(v.string(), v.description('The project number of the project the bucket belongs to.')),
    ),
    retentionPolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effectiveTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
              ),
            ),
            isLocked: v.pipe(
              v.boolean(),
              v.description('Once locked, an object retention policy cannot be modified.'),
            ),
            retentionPeriod: v.pipe(
              v.string(),
              v.description(
                'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
              ),
            ),
          }),
        ),
        v.description(
          "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
        ),
      ),
    ),
    rpo: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
        ),
      ),
    ),
    satisfiesPZS: v.optional(v.pipe(v.boolean(), v.description('Reserved for future use.'))),
    selfLink: v.optional(v.pipe(v.string(), v.description('The URI of this bucket.'))),
    softDeletePolicy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effectiveTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
              ),
            ),
            retentionDurationSeconds: v.pipe(
              v.string(),
              v.description(
                'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
              ),
            ),
          }),
        ),
        v.description(
          "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
        ),
      ),
    ),
    storageClass: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
        ),
      ),
    ),
    timeCreated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the bucket in RFC 3339 format.'),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The modification time of the bucket in RFC 3339 format.'),
      ),
    ),
    versioning: v.optional(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('While set to true, versioning is fully enabled for this bucket.'),
            ),
          }),
        ),
        v.description("The bucket's versioning configuration."),
      ),
    ),
    website: v.optional(
      v.pipe(
        v.partial(
          v.object({
            mainPageSuffix: v.pipe(
              v.string(),
              v.description(
                "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
              ),
            ),
            notFoundPage: v.pipe(
              v.string(),
              v.description(
                'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
              ),
            ),
          }),
        ),
        v.description(
          "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
        ),
      ),
    ),
  }),
  v.description('A bucket.'),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketAccessControlsSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(BucketAccessControlSchema), v.description('The list of items.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#bucketAccessControls'),
      v.description(
        'The kind of item this is. For lists of bucket access control entries, this is always storage#bucketAccessControls.',
      ),
    ),
  }),
  v.description('An access-control list.'),
)

export type BucketAccessControls = v.InferOutput<typeof BucketAccessControlsSchema>

export const BucketsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(BucketSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#buckets'),
      v.description(
        'The kind of item this is. For lists of buckets, this is always storage#buckets.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('A list of buckets.'),
)

export type Buckets = v.InferOutput<typeof BucketsSchema>

export const BulkRestoreObjectsRequestSchema = v.pipe(
  v.partial(
    v.object({
      allowOverwrite: v.pipe(
        v.boolean(),
        v.description(
          'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
        ),
      ),
      copySourceAcl: v.pipe(
        v.boolean(),
        v.description(
          "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
        ),
      ),
      matchGlobs: v.pipe(
        v.array(v.string()),
        v.description(
          'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
        ),
      ),
      softDeletedAfterTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Restores only the objects that were soft-deleted after this time.'),
      ),
      softDeletedBeforeTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Restores only the objects that were soft-deleted before this time.'),
      ),
    }),
  ),
  v.description('A bulk restore objects request.'),
)

export type BulkRestoreObjectsRequest = v.InferOutput<typeof BulkRestoreObjectsRequestSchema>

export const ChannelSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('The address where notifications are delivered for this channel.'),
      ),
    ),
    expiration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A UUID or similar unique string that identifies this channel.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'api#channel'),
      v.description(
        'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
      ),
    ),
    params: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(v.string(), v.description('Declares a new parameter by name.')),
        ),
        v.description('Additional parameters controlling delivery channel behavior. Optional.'),
      ),
    ),
    payload: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
        ),
      ),
    ),
    resourceUri: v.optional(
      v.pipe(v.string(), v.description('A version-specific identifier for the watched resource.')),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description('The type of delivery mechanism used for this channel.')),
    ),
  }),
  v.description('An notification channel used to watch for resource changes.'),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ObjectSchema = v.pipe(
  v.object({
    acl: v.optional(
      v.pipe(v.array(ObjectAccessControlSchema), v.description('Access controls on the object.')),
    ),
    bucket: v.optional(
      v.pipe(v.string(), v.description('The name of the bucket containing this object.')),
    ),
    cacheControl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
        ),
      ),
    ),
    componentCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of underlying components that make up this object. Components are accumulated by compose operations.',
        ),
      ),
    ),
    contentDisposition: v.optional(
      v.pipe(v.string(), v.description('Content-Disposition of the object data.')),
    ),
    contentEncoding: v.optional(
      v.pipe(v.string(), v.description('Content-Encoding of the object data.')),
    ),
    contentLanguage: v.optional(
      v.pipe(v.string(), v.description('Content-Language of the object data.')),
    ),
    contentType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
        ),
      ),
    ),
    crc32c: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
        ),
      ),
    ),
    customTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in RFC 3339 format specified by the user for an object.'),
      ),
    ),
    customerEncryption: v.optional(
      v.pipe(
        v.partial(
          v.object({
            encryptionAlgorithm: v.pipe(v.string(), v.description('The encryption algorithm.')),
            keySha256: v.pipe(
              v.string(),
              v.description('SHA256 hash value of the encryption key.'),
            ),
          }),
        ),
        v.description(
          'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the object.'))),
    eventBasedHold: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
        ),
      ),
    ),
    generation: v.optional(
      v.pipe(
        v.string(),
        v.description('The content generation of this object. Used for object versioning.'),
      ),
    ),
    hardDeleteTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the object, including the bucket name, object name, and generation number.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#object'),
      v.description('The kind of item this is. For objects, this is always storage#object.'),
    ),
    kmsKeyName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
        ),
      ),
    ),
    md5Hash: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
        ),
      ),
    ),
    mediaLink: v.optional(v.pipe(v.string(), v.description('Media download link.'))),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('An individual metadata entry.'))),
        v.description('User-provided metadata, in key/value pairs.'),
      ),
    ),
    metageneration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the object. Required if not specified by URL parameter.'),
      ),
    ),
    owner: v.optional(
      v.pipe(
        v.partial(
          v.object({
            entity: v.pipe(v.string(), v.description('The entity, in the form user-userId.')),
            entityId: v.pipe(v.string(), v.description('The ID for the entity.')),
          }),
        ),
        v.description('The owner of the object. This will always be the uploader of the object.'),
      ),
    ),
    retention: v.optional(
      v.pipe(
        v.partial(
          v.object({
            mode: v.pipe(
              v.string(),
              v.description("The bucket's object retention mode, can only be Unlocked or Locked."),
            ),
            retainUntilTime: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A time in RFC 3339 format until which object retention protects this object.',
              ),
            ),
          }),
        ),
        v.description('A collection of object level retention parameters.'),
      ),
    ),
    retentionExpirationTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
        ),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('The link to this object.'))),
    size: v.optional(v.pipe(v.string(), v.description('Content-Length of the data in bytes.'))),
    softDeleteTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the object became soft-deleted in RFC 3339 format.'),
      ),
    ),
    storageClass: v.optional(v.pipe(v.string(), v.description('Storage class of the object.'))),
    temporaryHold: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
        ),
      ),
    ),
    timeCreated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the object in RFC 3339 format.'),
      ),
    ),
    timeDeleted: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
        ),
      ),
    ),
    timeStorageClassUpdated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
        ),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
        ),
      ),
    ),
  }),
  v.description('An object.'),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const ComposeRequestSchema = v.pipe(
  v.object({
    destination: v.optional(
      v.pipe(ObjectSchema, v.description('Properties of the resulting object.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#composeRequest'),
      v.description('The kind of item this is.'),
    ),
    sourceObjects: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              generation: v.pipe(
                v.string(),
                v.description('The generation of this object to use as the source.'),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  "The source object's name. All source objects must reside in the same bucket.",
                ),
              ),
              objectPreconditions: v.pipe(
                v.partial(
                  v.object({
                    ifGenerationMatch: v.pipe(
                      v.string(),
                      v.description(
                        'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
                      ),
                    ),
                  }),
                ),
                v.description('Conditions that must be met for this operation to execute.'),
              ),
            }),
          ),
        ),
        v.description('The list of source objects that will be concatenated into a single object.'),
      ),
    ),
  }),
  v.description('A Compose request.'),
)

export type ComposeRequest = v.InferOutput<typeof ComposeRequestSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'An optional description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax. The application context of the containing message determines which well-known feature set of CEL is supported.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'An optional string indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'An optional title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents an expression text. Example: title: "User account presence" description: "Determines whether the request has a user account" expression: "size(request.user) > 0"',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const FolderSchema = v.pipe(
  v.object({
    bucket: v.optional(
      v.pipe(v.string(), v.description('The name of the bucket containing this folder.')),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the folder in RFC 3339 format.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the folder, including the bucket name, folder name.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#folder'),
      v.description('The kind of item this is. For folders, this is always storage#folder.'),
    ),
    metageneration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the folder. Required if not specified by URL parameter.'),
      ),
    ),
    pendingRenameInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            operationId: v.pipe(
              v.string(),
              v.description('The ID of the rename folder operation.'),
            ),
          }),
        ),
        v.description(
          'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
        ),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('The link to this folder.'))),
    updateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The modification time of the folder metadata in RFC 3339 format.'),
      ),
    ),
  }),
  v.description('A folder. Only available in buckets with hierarchical namespace enabled.'),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const FoldersSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(FolderSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#folders'),
      v.description(
        'The kind of item this is. For lists of folders, this is always storage#folders.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('A list of folders.'),
)

export type Folders = v.InferOutput<typeof FoldersSchema>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A developer-facing error message, which should be in English.'),
      ),
    }),
  ),
  v.description(
    'The "Status" type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each "Status" message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is "false", it means the operation is still in progress. If "true", the operation is completed, and either "error" or "response" is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the "name" should be a resource name ending with "operations/{operationId}".',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as "Delete", the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type "XxxResponse", where "Xxx" is the original method name. For example, if the original method name is "TakeSnapshot()", the inferred response type is "TakeSnapshotResponse".',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for storage.buckets.operations.list.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const HmacKeyMetadataSchema = v.pipe(
  v.object({
    accessId: v.optional(v.pipe(v.string(), v.description('The ID of the HMAC Key.'))),
    etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the HMAC key.'))),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the HMAC key, including the Project ID and the Access ID.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#hmacKeyMetadata'),
      v.description(
        'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
      ),
    ),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.description('Project ID owning the service account to which the key authenticates.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('The link to this resource.'))),
    serviceAccountEmail: v.optional(
      v.pipe(
        v.string(),
        v.description("The email address of the key's associated service account."),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description('The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.'),
      ),
    ),
    timeCreated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the HMAC key in RFC 3339 format.'),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last modification time of the HMAC key metadata in RFC 3339 format.'),
      ),
    ),
  }),
  v.description('JSON template to produce a JSON-style HMAC Key metadata resource.'),
)

export type HmacKeyMetadata = v.InferOutput<typeof HmacKeyMetadataSchema>

export const HmacKeySchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'storage#hmacKey'),
      v.description('The kind of item this is. For HMAC keys, this is always storage#hmacKey.'),
    ),
    metadata: v.optional(v.pipe(HmacKeyMetadataSchema, v.description('Key metadata.'))),
    secret: v.optional(v.pipe(v.string(), v.description('HMAC secret key material.'))),
  }),
  v.description('JSON template to produce a JSON-style HMAC Key resource for Create responses.'),
)

export type HmacKey = v.InferOutput<typeof HmacKeySchema>

export const HmacKeysMetadataSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(HmacKeyMetadataSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#hmacKeysMetadata'),
      v.description(
        'The kind of item this is. For lists of hmacKeys, this is always storage#hmacKeysMetadata.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('A list of hmacKeys.'),
)

export type HmacKeysMetadata = v.InferOutput<typeof HmacKeysMetadataSchema>

export const ManagedFolderSchema = v.pipe(
  v.object({
    bucket: v.optional(
      v.pipe(v.string(), v.description('The name of the bucket containing this managed folder.')),
    ),
    createTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the managed folder in RFC 3339 format.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the managed folder, including the bucket name and managed folder name.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#managedFolder'),
      v.description(
        'The kind of item this is. For managed folders, this is always storage#managedFolder.',
      ),
    ),
    metageneration: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the managed folder. Required if not specified by URL parameter.',
        ),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('The link to this managed folder.'))),
    updateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The last update time of the managed folder metadata in RFC 3339 format.'),
      ),
    ),
  }),
  v.description('A managed folder.'),
)

export type ManagedFolder = v.InferOutput<typeof ManagedFolderSchema>

export const ManagedFoldersSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(ManagedFolderSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#managedFolders'),
      v.description(
        'The kind of item this is. For lists of managed folders, this is always storage#managedFolders.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
  }),
  v.description('A list of managed folders.'),
)

export type ManagedFolders = v.InferOutput<typeof ManagedFoldersSchema>

export const NotificationSchema = v.pipe(
  v.object({
    custom_attributes: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
        ),
      ),
    ),
    etag: v.optional(
      v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for this subscription notification.')),
    ),
    event_types: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
        ),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('The ID of the notification.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#notification'),
      v.description(
        'The kind of item this is. For notifications, this is always storage#notification.',
      ),
    ),
    object_name_prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If present, only apply this notification configuration to object names that begin with this prefix.',
        ),
      ),
    ),
    payload_format: v.pipe(
      v.optional(v.string(), 'JSON_API_V1'),
      v.description('The desired content of the Payload.'),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('The canonical URL of this notification.')),
    ),
    topic: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
        ),
      ),
    ),
  }),
  v.description('A subscription to receive Google PubSub notifications.'),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(NotificationSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#notifications'),
      v.description(
        'The kind of item this is. For lists of notifications, this is always storage#notifications.',
      ),
    ),
  }),
  v.description('A list of notification subscriptions.'),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const ObjectAccessControlsSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(ObjectAccessControlSchema), v.description('The list of items.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#objectAccessControls'),
      v.description(
        'The kind of item this is. For lists of object access control entries, this is always storage#objectAccessControls.',
      ),
    ),
  }),
  v.description('An access-control list.'),
)

export type ObjectAccessControls = v.InferOutput<typeof ObjectAccessControlsSchema>

export const ObjectsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(ObjectSchema), v.description('The list of items.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#objects'),
      v.description(
        'The kind of item this is. For lists of objects, this is always storage#objects.',
      ),
    ),
    nextPageToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    ),
    prefixes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The list of prefixes of objects matching-but-not-listed up to and including the requested delimiter.',
        ),
      ),
    ),
  }),
  v.description('A list of objects.'),
)

export type Objects = v.InferOutput<typeof ObjectsSchema>

export const PolicySchema = v.pipe(
  v.object({
    bindings: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              condition: v.pipe(
                ExprSchema,
                v.description(
                  'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                ),
              ),
              members: v.pipe(
                v.array(v.string()),
                v.description(
                  'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                ),
              ),
              role: v.pipe(
                v.string(),
                v.description(
                  'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'An association between a role, which comes with a set of permissions, and members who may assume that role.',
        ),
      ),
    ),
    etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1  Entity tag for the policy.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#policy'),
      v.description(
        'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
        ),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The IAM policy format version.'),
      ),
    ),
  }),
  v.description('A bucket/object/managedFolder IAM policy.'),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const RewriteResponseSchema = v.pipe(
  v.object({
    done: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'true if the copy is finished; otherwise, false if the copy is in progress. This property is always present in the response.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'storage#rewriteResponse'),
      v.description('The kind of item this is.'),
    ),
    objectSize: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The total size of the object being copied in bytes. This property is always present in the response.',
        ),
      ),
    ),
    resource: v.optional(
      v.pipe(
        ObjectSchema,
        v.description(
          'A resource containing the metadata for the copied-to object. This property is present in the response only when copying completes.',
        ),
      ),
    ),
    rewriteToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A token to use in subsequent requests to continue copying data. This token is present in the response only when there is more data to copy.',
        ),
      ),
    ),
    totalBytesRewritten: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The total bytes written so far, which can be used to provide a waiting user with a progress indicator. This property is always present in the response.',
        ),
      ),
    ),
  }),
  v.description('A rewrite response.'),
)

export type RewriteResponse = v.InferOutput<typeof RewriteResponseSchema>

export const ServiceAccountSchema = v.pipe(
  v.object({
    email_address: v.optional(v.pipe(v.string(), v.description('The ID of the notification.'))),
    kind: v.pipe(
      v.optional(v.string(), 'storage#serviceAccount'),
      v.description(
        'The kind of item this is. For notifications, this is always storage#notification.',
      ),
    ),
  }),
  v.description('A subscription to receive Google PubSub notifications.'),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.object({
    kind: v.pipe(
      v.optional(v.string(), 'storage#testIamPermissionsResponse'),
      v.description('The kind of item this is.'),
    ),
    permissions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The permissions held by the caller. Permissions are always of the format storage.resource.capability, where resource is one of buckets, objects, or managedFolders. The supported permissions are as follows:  \n- storage.buckets.delete — Delete bucket.  \n- storage.buckets.get — Read bucket metadata.  \n- storage.buckets.getIamPolicy — Read bucket IAM policy.  \n- storage.buckets.create — Create bucket.  \n- storage.buckets.list — List buckets.  \n- storage.buckets.setIamPolicy — Update bucket IAM policy.  \n- storage.buckets.update — Update bucket metadata.  \n- storage.objects.delete — Delete object.  \n- storage.objects.get — Read object data and metadata.  \n- storage.objects.getIamPolicy — Read object IAM policy.  \n- storage.objects.create — Create object.  \n- storage.objects.list — List objects.  \n- storage.objects.setIamPolicy — Update object IAM policy.  \n- storage.objects.update — Update object metadata. \n- storage.managedFolders.delete — Delete managed folder.  \n- storage.managedFolders.get — Read managed folder metadata.  \n- storage.managedFolders.getIamPolicy — Read managed folder IAM policy.  \n- storage.managedFolders.create — Create managed folder.  \n- storage.managedFolders.list — List managed folders.  \n- storage.managedFolders.setIamPolicy — Update managed folder IAM policy.',
        ),
      ),
    ),
  }),
  v.description('A storage.(buckets|objects|managedFolders).testIamPermissions response.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    project: v.string(),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    pageToken: v.optional(v.string()),
    prefix: v.optional(v.string()),
    projection: v.optional(v.picklist(['full', 'noAcl'])),
    userProject: v.optional(v.string()),
  }),
  response: BucketsSchema,
})

export const postBHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    project: v.string(),
    enableObjectRetention: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    predefinedAcl: v.optional(
      v.picklist([
        'authenticatedRead',
        'private',
        'projectPrivate',
        'publicRead',
        'publicReadWrite',
      ]),
    ),
    predefinedDefaultObjectAcl: v.optional(
      v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
    ),
    projection: v.optional(v.picklist(['full', 'noAcl'])),
    userProject: v.optional(v.string()),
  }),
  json: BucketSchema,
  response: BucketSchema,
})

export const getBBucketHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  response: BucketSchema,
})

export const putBBucketHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      predefinedAcl: v.picklist([
        'authenticatedRead',
        'private',
        'projectPrivate',
        'publicRead',
        'publicReadWrite',
      ]),
      predefinedDefaultObjectAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  json: BucketSchema,
  response: BucketSchema,
})

export const deleteBBucketHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const patchBBucketHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      predefinedAcl: v.picklist([
        'authenticatedRead',
        'private',
        'projectPrivate',
        'publicRead',
        'publicReadWrite',
      ]),
      predefinedDefaultObjectAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  json: BucketSchema,
  response: BucketSchema,
})

export const getBBucketAclHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: BucketAccessControlsSchema,
})

export const postBBucketAclHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: BucketAccessControlSchema,
  response: BucketAccessControlSchema,
})

export const getBBucketAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: BucketAccessControlSchema,
})

export const putBBucketAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: BucketAccessControlSchema,
  response: BucketAccessControlSchema,
})

export const deleteBBucketAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const patchBBucketAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: BucketAccessControlSchema,
  response: BucketAccessControlSchema,
})

export const getBBucketAnywhereCachesHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AnywhereCachesSchema,
})

export const postBBucketAnywhereCachesHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AnywhereCacheSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: v.object({ bucket: v.string(), anywhereCacheId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AnywhereCacheSchema,
})

export const patchBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: v.object({ bucket: v.string(), anywhereCacheId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AnywhereCacheSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postBBucketAnywhereCachesAnywhereCacheIdDisableHandler = defineHandler({
  param: v.object({ bucket: v.string(), anywhereCacheId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AnywhereCacheSchema,
})

export const postBBucketAnywhereCachesAnywhereCacheIdPauseHandler = defineHandler({
  param: v.object({ bucket: v.string(), anywhereCacheId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AnywhereCacheSchema,
})

export const postBBucketAnywhereCachesAnywhereCacheIdResumeHandler = defineHandler({
  param: v.object({ bucket: v.string(), anywhereCacheId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  response: AnywhereCacheSchema,
})

export const getBBucketDefaultObjectAclHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      userProject: v.string(),
    }),
  ),
  response: ObjectAccessControlsSchema,
})

export const postBBucketDefaultObjectAclHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const getBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: ObjectAccessControlSchema,
})

export const putBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const deleteBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const patchBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const getBBucketFoldersHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      delimiter: v.string(),
      endOffset: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
      prefix: v.string(),
      startOffset: v.string(),
    }),
  ),
  response: FoldersSchema,
})

export const postBBucketFoldersHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: FolderSchema,
  response: FolderSchema,
})

export const getBBucketFoldersFolderHandler = defineHandler({
  param: v.object({ bucket: v.string(), folder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
    }),
  ),
  response: FolderSchema,
})

export const deleteBBucketFoldersFolderHandler = defineHandler({
  param: v.object({ bucket: v.string(), folder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
    }),
  ),
})

export const postBBucketFoldersSourceFolderRenameToFoldersDestinationFolderHandler = defineHandler({
  param: v.object({ bucket: v.string(), sourceFolder: v.string(), destinationFolder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifSourceMetagenerationMatch: v.string(),
      ifSourceMetagenerationNotMatch: v.string(),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const getBBucketIamHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      optionsRequestedPolicyVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      userProject: v.string(),
    }),
  ),
  response: PolicySchema,
})

export const putBBucketIamHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PolicySchema,
})

export const getBBucketIamTestPermissionsHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    permissions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    userProject: v.optional(v.string()),
  }),
  response: TestIamPermissionsResponseSchema,
})

export const postBBucketLockRetentionPolicyHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    ifMetagenerationMatch: v.string(),
    userProject: v.optional(v.string()),
  }),
  response: BucketSchema,
})

export const getBBucketManagedFoldersHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
      prefix: v.string(),
    }),
  ),
  response: ManagedFoldersSchema,
})

export const postBBucketManagedFoldersHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  json: ManagedFolderSchema,
  response: ManagedFolderSchema,
})

export const getBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: v.object({ bucket: v.string(), managedFolder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
    }),
  ),
  response: ManagedFolderSchema,
})

export const deleteBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: v.object({ bucket: v.string(), managedFolder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
    }),
  ),
})

export const getBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: v.object({ bucket: v.string(), managedFolder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      optionsRequestedPolicyVersion: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      userProject: v.string(),
    }),
  ),
  response: PolicySchema,
})

export const putBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: v.object({ bucket: v.string(), managedFolder: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PolicySchema,
})

export const getBBucketManagedFoldersManagedFolderIamTestPermissionsHandler = defineHandler({
  param: v.object({ bucket: v.string(), managedFolder: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    permissions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    userProject: v.optional(v.string()),
  }),
  response: TestIamPermissionsResponseSchema,
})

export const getBBucketNotificationConfigsHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: NotificationsSchema,
})

export const postBBucketNotificationConfigsHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: NotificationSchema,
  response: NotificationSchema,
})

export const getBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: v.object({ bucket: v.string(), notification: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: NotificationSchema,
})

export const deleteBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: v.object({ bucket: v.string(), notification: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const getBBucketOHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      delimiter: v.string(),
      endOffset: v.string(),
      includeFoldersAsPrefixes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeTrailingDelimiter: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      matchGlob: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
      prefix: v.string(),
      projection: v.picklist(['full', 'noAcl']),
      softDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      startOffset: v.string(),
      userProject: v.string(),
      versions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ObjectsSchema,
})

export const postBBucketOHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      contentEncoding: v.string(),
      ifGenerationMatch: v.string(),
      ifGenerationNotMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      kmsKeyName: v.string(),
      name: v.string(),
      predefinedAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  response: ObjectSchema,
})

export const postBBucketOBulkRestoreHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  json: BulkRestoreObjectsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postBBucketOWatchHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      delimiter: v.string(),
      endOffset: v.string(),
      includeTrailingDelimiter: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
      prefix: v.string(),
      projection: v.picklist(['full', 'noAcl']),
      startOffset: v.string(),
      userProject: v.string(),
      versions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: ChannelSchema,
  response: ChannelSchema,
})

export const getBBucketOObjectHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      ifGenerationMatch: v.string(),
      ifGenerationNotMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      projection: v.picklist(['full', 'noAcl']),
      softDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      userProject: v.string(),
    }),
  ),
  response: ObjectSchema,
})

export const putBBucketOObjectHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      ifGenerationMatch: v.string(),
      ifGenerationNotMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      overrideUnlockedRetention: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      predefinedAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  json: ObjectSchema,
  response: ObjectSchema,
})

export const deleteBBucketOObjectHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      ifGenerationMatch: v.string(),
      ifGenerationNotMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const patchBBucketOObjectHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      ifGenerationMatch: v.string(),
      ifGenerationNotMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      ifMetagenerationNotMatch: v.string(),
      overrideUnlockedRetention: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      predefinedAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      projection: v.picklist(['full', 'noAcl']),
      userProject: v.string(),
    }),
  ),
  json: ObjectSchema,
  response: ObjectSchema,
})

export const getBBucketOObjectAclHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  response: ObjectAccessControlsSchema,
})

export const postBBucketOObjectAclHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const getBBucketOObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  response: ObjectAccessControlSchema,
})

export const putBBucketOObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const deleteBBucketOObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const patchBBucketOObjectAclEntityHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string(), entity: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ObjectAccessControlSchema,
  response: ObjectAccessControlSchema,
})

export const getBBucketOObjectIamHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  response: PolicySchema,
})

export const putBBucketOObjectIamHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      generation: v.string(),
      userProject: v.string(),
    }),
  ),
  json: PolicySchema,
  response: PolicySchema,
})

export const getBBucketOObjectIamTestPermissionsHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    permissions: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    generation: v.optional(v.string()),
    userProject: v.optional(v.string()),
  }),
  response: TestIamPermissionsResponseSchema,
})

export const postBBucketOObjectRestoreHandler = defineHandler({
  param: v.object({ bucket: v.string(), object: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    copySourceAcl: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    generation: v.string(),
    ifGenerationMatch: v.optional(v.string()),
    ifGenerationNotMatch: v.optional(v.string()),
    ifMetagenerationMatch: v.optional(v.string()),
    ifMetagenerationNotMatch: v.optional(v.string()),
    projection: v.optional(v.picklist(['full', 'noAcl'])),
    userProject: v.optional(v.string()),
  }),
  json: ObjectSchema,
  response: ObjectSchema,
})

export const getBBucketOperationsHandler = defineHandler({
  param: v.object({ bucket: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const getBBucketOperationsOperationIdHandler = defineHandler({
  param: v.object({ bucket: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  response: GoogleLongrunningOperationSchema,
})

export const postBBucketOperationsOperationIdCancelHandler = defineHandler({
  param: v.object({ bucket: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const postBDestinationBucketODestinationObjectComposeHandler = defineHandler({
  param: v.object({ destinationBucket: v.string(), destinationObject: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      destinationPredefinedAcl: v.picklist([
        'authenticatedRead',
        'bucketOwnerFullControl',
        'bucketOwnerRead',
        'private',
        'projectPrivate',
        'publicRead',
      ]),
      ifGenerationMatch: v.string(),
      ifMetagenerationMatch: v.string(),
      kmsKeyName: v.string(),
      userProject: v.string(),
    }),
  ),
  json: ComposeRequestSchema,
  response: ObjectSchema,
})

export const postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: v.object({
      sourceBucket: v.string(),
      sourceObject: v.string(),
      destinationBucket: v.string(),
      destinationObject: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        uploadType: v.string(),
        userIp: v.string(),
        destinationKmsKeyName: v.string(),
        destinationPredefinedAcl: v.picklist([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
        ifGenerationMatch: v.string(),
        ifGenerationNotMatch: v.string(),
        ifMetagenerationMatch: v.string(),
        ifMetagenerationNotMatch: v.string(),
        ifSourceGenerationMatch: v.string(),
        ifSourceGenerationNotMatch: v.string(),
        ifSourceMetagenerationMatch: v.string(),
        ifSourceMetagenerationNotMatch: v.string(),
        projection: v.picklist(['full', 'noAcl']),
        sourceGeneration: v.string(),
        userProject: v.string(),
      }),
    ),
    json: ObjectSchema,
    response: ObjectSchema,
  })

export const postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: v.object({
      sourceBucket: v.string(),
      sourceObject: v.string(),
      destinationBucket: v.string(),
      destinationObject: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        uploadType: v.string(),
        userIp: v.string(),
        destinationKmsKeyName: v.string(),
        destinationPredefinedAcl: v.picklist([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
        ifGenerationMatch: v.string(),
        ifGenerationNotMatch: v.string(),
        ifMetagenerationMatch: v.string(),
        ifMetagenerationNotMatch: v.string(),
        ifSourceGenerationMatch: v.string(),
        ifSourceGenerationNotMatch: v.string(),
        ifSourceMetagenerationMatch: v.string(),
        ifSourceMetagenerationNotMatch: v.string(),
        maxBytesRewrittenPerCall: v.string(),
        projection: v.picklist(['full', 'noAcl']),
        rewriteToken: v.string(),
        sourceGeneration: v.string(),
        userProject: v.string(),
      }),
    ),
    json: ObjectSchema,
    response: RewriteResponseSchema,
  })

export const postChannelsStopHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
    }),
  ),
  json: ChannelSchema,
})

export const getProjectsProjectIdHmacKeysHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      pageToken: v.string(),
      serviceAccountEmail: v.string(),
      showDeletedKeys: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      userProject: v.string(),
    }),
  ),
  response: HmacKeysMetadataSchema,
})

export const postProjectsProjectIdHmacKeysHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    uploadType: v.optional(v.string()),
    userIp: v.optional(v.string()),
    serviceAccountEmail: v.string(),
    userProject: v.optional(v.string()),
  }),
  response: HmacKeySchema,
})

export const getProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), accessId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: HmacKeyMetadataSchema,
})

export const putProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), accessId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  json: HmacKeyMetadataSchema,
  response: HmacKeyMetadataSchema,
})

export const deleteProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: v.object({ projectId: v.string(), accessId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      uploadType: v.string(),
      userIp: v.string(),
      userProject: v.string(),
    }),
  ),
  response: ServiceAccountSchema,
})
