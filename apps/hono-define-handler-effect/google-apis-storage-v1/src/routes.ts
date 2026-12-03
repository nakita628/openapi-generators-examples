import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnywhereCacheSchema = Schema.Struct({
  admissionPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cache-level entry admission policy.' }),
  ),
  anywhereCacheId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the Anywhere cache instance.' }),
  ),
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the bucket containing this cache instance.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the cache instance in RFC 3339 format.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#anywhereCache')),
  ).annotate({
    description:
      'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
  }),
  pendingUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the cache instance has an active Update long-running operation.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to this cache instance.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current state of the cache instance.' }),
  ),
  ttl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The modification time of the cache instance metadata in RFC 3339 format.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The zone in which the cache instance is running. For example, us-central1-a.',
    }),
  ),
}).annotate({ description: 'An Anywhere Cache instance.' })

export type AnywhereCache = Schema.Schema.Type<typeof AnywhereCacheSchema>

export const AnywhereCachesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AnywhereCacheSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#anywhereCaches')),
  ).annotate({
    description:
      'The kind of item this is. For lists of Anywhere Caches, this is always storage#anywhereCaches.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of Anywhere Caches.' })

export type AnywhereCaches = Schema.Schema.Type<typeof AnywhereCachesSchema>

export const BucketAccessControlSchema = Schema.Struct({
  bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bucket.' })),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain associated with the entity, if any.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address associated with the entity, if any.',
    }),
  ),
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the access-control entry.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#bucketAccessControl')),
  ).annotate({
    description:
      'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
  }),
  projectTeam: Schema.optionalKey(
    Schema.Struct({
      projectNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'The project number.' }),
      ),
      team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
    }).annotate({ description: 'The project team associated with the entity, if any.' }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The access permission for the entity.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to this access-control entry.' }),
  ),
}).annotate({ description: 'An access-control entry.' })

export type BucketAccessControl = Schema.Schema.Type<typeof BucketAccessControlSchema>

export const ObjectAccessControlSchema = Schema.Struct({
  bucket: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bucket.' })),
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The domain associated with the entity, if any.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address associated with the entity, if any.',
    }),
  ),
  entity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the access-control entry.' }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content generation of the object, if applied to an object.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
  ).annotate({
    description:
      'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
  }),
  object: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the object, if applied to an object.' }),
  ),
  projectTeam: Schema.optionalKey(
    Schema.Struct({
      projectNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'The project number.' }),
      ),
      team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
    }).annotate({ description: 'The project team associated with the entity, if any.' }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The access permission for the entity.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to this access-control entry.' }),
  ),
}).annotate({ description: 'An access-control entry.' })

export type ObjectAccessControl = Schema.Schema.Type<typeof ObjectAccessControlSchema>

export const BucketSchema = Schema.Struct({
  acl: Schema.optionalKey(
    Schema.Array(BucketAccessControlSchema).annotate({
      description: 'Access controls on the bucket.',
    }),
  ),
  autoclass: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not Autoclass is enabled on this bucket',
        }),
      ),
      terminalStorageClass: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
        }),
      ),
      terminalStorageClassUpdateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
        }),
      ),
      toggleTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
        }),
      ),
    }).annotate({ description: "The bucket's Autoclass configuration." }),
  ),
  billing: Schema.optionalKey(
    Schema.Struct({
      requesterPays: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When set to true, Requester Pays is enabled for this bucket.',
        }),
      ),
    }).annotate({ description: "The bucket's billing configuration." }),
  ),
  cors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        maxAgeSeconds: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description:
              'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
          }),
        ),
        method: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
          }),
        ),
        origin: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
          }),
        ),
        responseHeader: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
          }),
        ),
      }),
    ).annotate({ description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration." }),
  ),
  customPlacementConfig: Schema.optionalKey(
    Schema.Struct({
      dataLocations: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The list of regional locations in which data is placed.',
        }),
      ),
    }).annotate({
      description: "The bucket's custom placement configuration for Custom Dual Regions.",
    }),
  ),
  defaultEventBasedHold: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
    }),
  ),
  defaultObjectAcl: Schema.optionalKey(
    Schema.Array(ObjectAccessControlSchema).annotate({
      description: 'Default access controls to apply to new objects when no ACL is provided.',
    }),
  ),
  encryption: Schema.optionalKey(
    Schema.Struct({
      defaultKmsKeyName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
        }),
      ),
    }).annotate({ description: 'Encryption configuration for a bucket.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the bucket.' }),
  ),
  hierarchicalNamespace: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When set to true, hierarchical namespace is enabled for this bucket.',
        }),
      ),
    }).annotate({ description: "The bucket's hierarchical namespace configuration." }),
  ),
  iamConfiguration: Schema.optionalKey(
    Schema.Struct({
      bucketPolicyOnly: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, access is controlled only by bucket-level or above IAM policies.',
            }),
          ),
          lockedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            }),
          ),
        }).annotate({
          description:
            "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
        }),
      ),
      publicAccessPrevention: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
        }),
      ),
      uniformBucketLevelAccess: Schema.optionalKey(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, access is controlled only by bucket-level or above IAM policies.',
            }),
          ),
          lockedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
            }),
          ),
        }).annotate({ description: "The bucket's uniform bucket-level access configuration." }),
      ),
    }).annotate({ description: "The bucket's IAM configuration." }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the bucket. For buckets, the id and name properties are the same.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#bucket'))).annotate({
    description: 'The kind of item this is. For buckets, this is always storage#bucket.',
  }),
  labels: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'An individual label entry.' }),
    ).annotate({ description: 'User-provided labels, in key/value pairs.' }),
  ),
  lifecycle: Schema.optionalKey(
    Schema.Struct({
      rule: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            action: Schema.optionalKey(
              Schema.Struct({
                storageClass: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Target storage class. Required iff the type of the action is SetStorageClass.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                  }),
                ),
              }).annotate({ description: 'The action to take.' }),
            ),
            condition: Schema.optionalKey(
              Schema.Struct({
                age: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                  }),
                ),
                createdBefore: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description:
                      'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                  }),
                ),
                customTimeBefore: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description:
                      'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                  }),
                ),
                daysSinceCustomTime: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                  }),
                ),
                daysSinceNoncurrentTime: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                  }),
                ),
                isLive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                  }),
                ),
                matchesPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                  }),
                ),
                matchesPrefix: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                  }),
                ),
                matchesStorageClass: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                  }),
                ),
                matchesSuffix: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                  }),
                ),
                noncurrentTimeBefore: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({
                    description:
                      'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                  }),
                ),
                numNewerVersions: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                  }),
                ),
              }).annotate({
                description: 'The condition(s) under which the action will be taken.',
              }),
            ),
          }),
        ).annotate({
          description:
            'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
        }),
      ),
    }).annotate({
      description:
        "The bucket's lifecycle configuration. See lifecycle management for more information.",
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
    }),
  ),
  locationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the bucket location.' }),
  ),
  logging: Schema.optionalKey(
    Schema.Struct({
      logBucket: Schema.optionalKey(
        Schema.String.annotate({
          description: "The destination bucket where the current bucket's logs should be placed.",
        }),
      ),
      logObjectPrefix: Schema.optionalKey(
        Schema.String.annotate({ description: 'A prefix for log object names.' }),
      ),
    }).annotate({
      description:
        "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
    }),
  ),
  metageneration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metadata generation of this bucket.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bucket.' })),
  objectRetention: Schema.optionalKey(
    Schema.Struct({
      mode: Schema.optionalKey(
        Schema.String.annotate({
          description: "The bucket's object retention mode. Can be Enabled.",
        }),
      ),
    }).annotate({ description: "The bucket's object retention config." }),
  ),
  owner: Schema.optionalKey(
    Schema.Struct({
      entity: Schema.optionalKey(
        Schema.String.annotate({ description: 'The entity, in the form project-owner-projectId.' }),
      ),
      entityId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID for the entity.' }),
      ),
    }).annotate({
      description: "The owner of the bucket. This is always the project team's owner group.",
    }),
  ),
  projectNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project number of the project the bucket belongs to.',
    }),
  ),
  retentionPolicy: Schema.optionalKey(
    Schema.Struct({
      effectiveTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
        }),
      ),
      isLocked: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Once locked, an object retention policy cannot be modified.',
        }),
      ),
      retentionPeriod: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
        }),
      ),
    }).annotate({
      description:
        "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
    }),
  ),
  rpo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
    }),
  ),
  satisfiesPZS: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Reserved for future use.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'The URI of this bucket.' })),
  softDeletePolicy: Schema.optionalKey(
    Schema.Struct({
      effectiveTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
        }),
      ),
      retentionDurationSeconds: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
        }),
      ),
    }).annotate({
      description:
        "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
    }),
  ),
  storageClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
    }),
  ),
  timeCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the bucket in RFC 3339 format.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The modification time of the bucket in RFC 3339 format.' }),
  ),
  versioning: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'While set to true, versioning is fully enabled for this bucket.',
        }),
      ),
    }).annotate({ description: "The bucket's versioning configuration." }),
  ),
  website: Schema.optionalKey(
    Schema.Struct({
      mainPageSuffix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
        }),
      ),
      notFoundPage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
        }),
      ),
    }).annotate({
      description:
        "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
    }),
  ),
}).annotate({ description: 'A bucket.' })

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const BucketAccessControlsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(BucketAccessControlSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#bucketAccessControls')),
  ).annotate({
    description:
      'The kind of item this is. For lists of bucket access control entries, this is always storage#bucketAccessControls.',
  }),
}).annotate({ description: 'An access-control list.' })

export type BucketAccessControls = Schema.Schema.Type<typeof BucketAccessControlsSchema>

export const BucketsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(BucketSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#buckets'))).annotate({
    description: 'The kind of item this is. For lists of buckets, this is always storage#buckets.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of buckets.' })

export type Buckets = Schema.Schema.Type<typeof BucketsSchema>

export const BulkRestoreObjectsRequestSchema = Schema.Struct({
  allowOverwrite: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
    }),
  ),
  copySourceAcl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
    }),
  ),
  matchGlobs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
    }),
  ),
  softDeletedAfterTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Restores only the objects that were soft-deleted after this time.',
    }),
  ),
  softDeletedBeforeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Restores only the objects that were soft-deleted before this time.',
    }),
  ),
}).annotate({ description: 'A bulk restore objects request.' })

export type BulkRestoreObjectsRequest = Schema.Schema.Type<typeof BulkRestoreObjectsRequestSchema>

export const ChannelSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The address where notifications are delivered for this channel.',
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID or similar unique string that identifies this channel.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api#channel'))).annotate({
    description:
      'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
  }),
  params: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'Declares a new parameter by name.' }),
    ).annotate({
      description: 'Additional parameters controlling delivery channel behavior. Optional.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A Boolean value to indicate whether payload is wanted. Optional.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
    }),
  ),
  resourceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A version-specific identifier for the watched resource.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of delivery mechanism used for this channel.',
    }),
  ),
}).annotate({ description: 'An notification channel used to watch for resource changes.' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ObjectSchema = Schema.Struct({
  acl: Schema.optionalKey(
    Schema.Array(ObjectAccessControlSchema).annotate({
      description: 'Access controls on the object.',
    }),
  ),
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the bucket containing this object.' }),
  ),
  cacheControl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
    }),
  ),
  componentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of underlying components that make up this object. Components are accumulated by compose operations.',
    }),
  ),
  contentDisposition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
  ),
  contentEncoding: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
  ),
  contentLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content-Language of the object data.' }),
  ),
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
    }),
  ),
  crc32c: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
    }),
  ),
  customTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A timestamp in RFC 3339 format specified by the user for an object.',
    }),
  ),
  customerEncryption: Schema.optionalKey(
    Schema.Struct({
      encryptionAlgorithm: Schema.optionalKey(
        Schema.String.annotate({ description: 'The encryption algorithm.' }),
      ),
      keySha256: Schema.optionalKey(
        Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
      ),
    }).annotate({
      description:
        'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
  ),
  eventBasedHold: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
    }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content generation of this object. Used for object versioning.',
    }),
  ),
  hardDeleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the object, including the bucket name, object name, and generation number.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#object'))).annotate({
    description: 'The kind of item this is. For objects, this is always storage#object.',
  }),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
    }),
  ),
  md5Hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
    }),
  ),
  mediaLink: Schema.optionalKey(Schema.String.annotate({ description: 'Media download link.' })),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'An individual metadata entry.' }),
    ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
  ),
  metageneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the object. Required if not specified by URL parameter.',
    }),
  ),
  owner: Schema.optionalKey(
    Schema.Struct({
      entity: Schema.optionalKey(
        Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
      ),
      entityId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID for the entity.' }),
      ),
    }).annotate({
      description: 'The owner of the object. This will always be the uploader of the object.',
    }),
  ),
  retention: Schema.optionalKey(
    Schema.Struct({
      mode: Schema.optionalKey(
        Schema.String.annotate({
          description: "The bucket's object retention mode, can only be Unlocked or Locked.",
        }),
      ),
      retainUntilTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'A time in RFC 3339 format until which object retention protects this object.',
        }),
      ),
    }).annotate({ description: 'A collection of object level retention parameters.' }),
  ),
  retentionExpirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'The link to this object.' })),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
  ),
  softDeleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the object became soft-deleted in RFC 3339 format.',
    }),
  ),
  storageClass: Schema.optionalKey(
    Schema.String.annotate({ description: 'Storage class of the object.' }),
  ),
  temporaryHold: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
    }),
  ),
  timeCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
  ),
  timeDeleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
    }),
  ),
  timeStorageClassUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
    }),
  ),
}).annotate({ description: 'An object.' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const ComposeRequestSchema = Schema.Struct({
  destination: Schema.optionalKey(
    ObjectSchema.annotate({ description: 'Properties of the resulting object.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#composeRequest')),
  ).annotate({ description: 'The kind of item this is.' }),
  sourceObjects: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        generation: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The generation of this object to use as the source.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The source object's name. All source objects must reside in the same bucket.",
          }),
        ),
        objectPreconditions: Schema.optionalKey(
          Schema.Struct({
            ifGenerationMatch: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
              }),
            ),
          }).annotate({
            description: 'Conditions that must be met for this operation to execute.',
          }),
        ),
      }),
    ).annotate({
      description: 'The list of source objects that will be concatenated into a single object.',
    }),
  ),
}).annotate({ description: 'A Compose request.' })

export type ComposeRequest = Schema.Schema.Type<typeof ComposeRequestSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Textual representation of an expression in Common Expression Language syntax. The application context of the containing message determines which well-known feature set of CEL is supported.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional string indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
}).annotate({
  description:
    'Represents an expression text. Example: title: "User account presence" description: "Determines whether the request has a user account" expression: "size(request.user) > 0"',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const FolderSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the bucket containing this folder.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the folder in RFC 3339 format.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the folder, including the bucket name, folder name.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#folder'))).annotate({
    description: 'The kind of item this is. For folders, this is always storage#folder.',
  }),
  metageneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder. Required if not specified by URL parameter.',
    }),
  ),
  pendingRenameInfo: Schema.optionalKey(
    Schema.Struct({
      operationId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the rename folder operation.' }),
      ),
    }).annotate({
      description:
        'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'The link to this folder.' })),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The modification time of the folder metadata in RFC 3339 format.' }),
  ),
}).annotate({
  description: 'A folder. Only available in buckets with hierarchical namespace enabled.',
})

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const FoldersSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(FolderSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#folders'))).annotate({
    description: 'The kind of item this is. For lists of folders, this is always storage#folders.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of folders.' })

export type Folders = Schema.Schema.Type<typeof FoldersSchema>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A developer-facing error message, which should be in English.',
    }),
  ),
}).annotate({
  description:
    'The "Status" type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each "Status" message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is "false", it means the operation is still in progress. If "true", the operation is completed, and either "error" or "response" is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the "name" should be a resource name ending with "operations/{operationId}".',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as "Delete", the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type "XxxResponse", where "Xxx" is the original method name. For example, if the original method name is "TakeSnapshot()", the inferred response type is "TakeSnapshotResponse".',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for storage.buckets.operations.list.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const HmacKeyMetadataSchema = Schema.Struct({
  accessId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the HMAC Key.' })),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the HMAC key.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the HMAC key, including the Project ID and the Access ID.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#hmacKeyMetadata')),
  ).annotate({
    description:
      'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
  }),
  projectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project ID owning the service account to which the key authenticates.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to this resource.' }),
  ),
  serviceAccountEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: "The email address of the key's associated service account.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
    }),
  ),
  timeCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the HMAC key in RFC 3339 format.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last modification time of the HMAC key metadata in RFC 3339 format.',
    }),
  ),
}).annotate({ description: 'JSON template to produce a JSON-style HMAC Key metadata resource.' })

export type HmacKeyMetadata = Schema.Schema.Type<typeof HmacKeyMetadataSchema>

export const HmacKeySchema = Schema.Struct({
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#hmacKey'))).annotate({
    description: 'The kind of item this is. For HMAC keys, this is always storage#hmacKey.',
  }),
  metadata: Schema.optionalKey(HmacKeyMetadataSchema.annotate({ description: 'Key metadata.' })),
  secret: Schema.optionalKey(Schema.String.annotate({ description: 'HMAC secret key material.' })),
}).annotate({
  description: 'JSON template to produce a JSON-style HMAC Key resource for Create responses.',
})

export type HmacKey = Schema.Schema.Type<typeof HmacKeySchema>

export const HmacKeysMetadataSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(HmacKeyMetadataSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#hmacKeysMetadata')),
  ).annotate({
    description:
      'The kind of item this is. For lists of hmacKeys, this is always storage#hmacKeysMetadata.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of hmacKeys.' })

export type HmacKeysMetadata = Schema.Schema.Type<typeof HmacKeysMetadataSchema>

export const ManagedFolderSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the bucket containing this managed folder.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time of the managed folder in RFC 3339 format.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the managed folder, including the bucket name and managed folder name.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#managedFolder')),
  ).annotate({
    description:
      'The kind of item this is. For managed folders, this is always storage#managedFolder.',
  }),
  metageneration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the managed folder. Required if not specified by URL parameter.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to this managed folder.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The last update time of the managed folder metadata in RFC 3339 format.',
    }),
  ),
}).annotate({ description: 'A managed folder.' })

export type ManagedFolder = Schema.Schema.Type<typeof ManagedFolderSchema>

export const ManagedFoldersSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ManagedFolderSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#managedFolders')),
  ).annotate({
    description:
      'The kind of item this is. For lists of managed folders, this is always storage#managedFolders.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'A list of managed folders.' })

export type ManagedFolders = Schema.Schema.Type<typeof ManagedFoldersSchema>

export const NotificationSchema = Schema.Struct({
  custom_attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTTP 1.1 Entity tag for this subscription notification.',
    }),
  ),
  event_types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the notification.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#notification')),
  ).annotate({
    description:
      'The kind of item this is. For notifications, this is always storage#notification.',
  }),
  object_name_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If present, only apply this notification configuration to object names that begin with this prefix.',
    }),
  ),
  payload_format: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('JSON_API_V1')),
  ).annotate({ description: 'The desired content of the Payload.' }),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The canonical URL of this notification.' }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
    }),
  ),
}).annotate({ description: 'A subscription to receive Google PubSub notifications.' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(NotificationSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#notifications')),
  ).annotate({
    description:
      'The kind of item this is. For lists of notifications, this is always storage#notifications.',
  }),
}).annotate({ description: 'A list of notification subscriptions.' })

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const ObjectAccessControlsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ObjectAccessControlSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControls')),
  ).annotate({
    description:
      'The kind of item this is. For lists of object access control entries, this is always storage#objectAccessControls.',
  }),
}).annotate({ description: 'An access-control list.' })

export type ObjectAccessControls = Schema.Schema.Type<typeof ObjectAccessControlsSchema>

export const ObjectsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ObjectSchema).annotate({ description: 'The list of items.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#objects'))).annotate({
    description: 'The kind of item this is. For lists of objects, this is always storage#objects.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  prefixes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of prefixes of objects matching-but-not-listed up to and including the requested delimiter.',
    }),
  ),
}).annotate({ description: 'A list of objects.' })

export type Objects = Schema.Schema.Type<typeof ObjectsSchema>

export const PolicySchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        condition: Schema.optionalKey(
          ExprSchema.annotate({
            description:
              'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
          }),
        ),
        members: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
          }),
        ),
        role: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
          }),
        ),
      }),
    ).annotate({
      description:
        'An association between a role, which comes with a set of permissions, and members who may assume that role.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP 1.1  Entity tag for the policy.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('storage#policy'))).annotate({
    description:
      'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
  }),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The IAM policy format version.',
    }),
  ),
}).annotate({ description: 'A bucket/object/managedFolder IAM policy.' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const RewriteResponseSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true if the copy is finished; otherwise, false if the copy is in progress. This property is always present in the response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#rewriteResponse')),
  ).annotate({ description: 'The kind of item this is.' }),
  objectSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total size of the object being copied in bytes. This property is always present in the response.',
    }),
  ),
  resource: Schema.optionalKey(
    ObjectSchema.annotate({
      description:
        'A resource containing the metadata for the copied-to object. This property is present in the response only when copying completes.',
    }),
  ),
  rewriteToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to use in subsequent requests to continue copying data. This token is present in the response only when there is more data to copy.',
    }),
  ),
  totalBytesRewritten: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total bytes written so far, which can be used to provide a waiting user with a progress indicator. This property is always present in the response.',
    }),
  ),
}).annotate({ description: 'A rewrite response.' })

export type RewriteResponse = Schema.Schema.Type<typeof RewriteResponseSchema>

export const ServiceAccountSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the notification.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#serviceAccount')),
  ).annotate({
    description:
      'The kind of item this is. For notifications, this is always storage#notification.',
  }),
}).annotate({ description: 'A subscription to receive Google PubSub notifications.' })

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const TestIamPermissionsResponseSchema = Schema.Struct({
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('storage#testIamPermissionsResponse')),
  ).annotate({ description: 'The kind of item this is.' }),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The permissions held by the caller. Permissions are always of the format storage.resource.capability, where resource is one of buckets, objects, or managedFolders. The supported permissions are as follows:  \n- storage.buckets.delete — Delete bucket.  \n- storage.buckets.get — Read bucket metadata.  \n- storage.buckets.getIamPolicy — Read bucket IAM policy.  \n- storage.buckets.create — Create bucket.  \n- storage.buckets.list — List buckets.  \n- storage.buckets.setIamPolicy — Update bucket IAM policy.  \n- storage.buckets.update — Update bucket metadata.  \n- storage.objects.delete — Delete object.  \n- storage.objects.get — Read object data and metadata.  \n- storage.objects.getIamPolicy — Read object IAM policy.  \n- storage.objects.create — Create object.  \n- storage.objects.list — List objects.  \n- storage.objects.setIamPolicy — Update object IAM policy.  \n- storage.objects.update — Update object metadata. \n- storage.managedFolders.delete — Delete managed folder.  \n- storage.managedFolders.get — Read managed folder metadata.  \n- storage.managedFolders.getIamPolicy — Read managed folder IAM policy.  \n- storage.managedFolders.create — Create managed folder.  \n- storage.managedFolders.list — List managed folders.  \n- storage.managedFolders.setIamPolicy — Update managed folder IAM policy.',
    }),
  ),
}).annotate({
  description: 'A storage.(buckets|objects|managedFolders).testIamPermissions response.',
})

export type TestIamPermissionsResponse = Schema.Schema.Type<typeof TestIamPermissionsResponseSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      project: Schema.String,
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketsSchema),
})

export const postBHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      project: Schema.String,
      enableObjectRetention: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'private',
          'projectPrivate',
          'publicRead',
          'publicReadWrite',
        ]),
      ),
      predefinedDefaultObjectAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketSchema),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getBBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const putBBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'private',
          'projectPrivate',
          'publicRead',
          'publicReadWrite',
        ]),
      ),
      predefinedDefaultObjectAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketSchema),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const deleteBBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchBBucketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'private',
          'projectPrivate',
          'publicRead',
          'publicReadWrite',
        ]),
      ),
      predefinedDefaultObjectAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketSchema),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getBBucketAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketAccessControlsSchema),
})

export const postBBucketAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketAccessControlSchema),
  response: Schema.toStandardSchemaV1(BucketAccessControlSchema),
})

export const getBBucketAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketAccessControlSchema),
})

export const putBBucketAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketAccessControlSchema),
  response: Schema.toStandardSchemaV1(BucketAccessControlSchema),
})

export const deleteBBucketAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchBBucketAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BucketAccessControlSchema),
  response: Schema.toStandardSchemaV1(BucketAccessControlSchema),
})

export const getBBucketAnywhereCachesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnywhereCachesSchema),
})

export const postBBucketAnywhereCachesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnywhereCacheSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, anywhereCacheId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnywhereCacheSchema),
})

export const patchBBucketAnywhereCachesAnywhereCacheIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, anywhereCacheId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnywhereCacheSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postBBucketAnywhereCachesAnywhereCacheIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, anywhereCacheId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnywhereCacheSchema),
})

export const postBBucketAnywhereCachesAnywhereCacheIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, anywhereCacheId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnywhereCacheSchema),
})

export const postBBucketAnywhereCachesAnywhereCacheIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, anywhereCacheId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnywhereCacheSchema),
})

export const getBBucketDefaultObjectAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectAccessControlsSchema),
})

export const postBBucketDefaultObjectAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const getBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const putBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const deleteBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchBBucketDefaultObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const getBBucketFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      delimiter: Schema.optionalKey(Schema.String),
      endOffset: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      startOffset: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FoldersSchema),
})

export const postBBucketFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      recursive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FolderSchema),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const getBBucketFoldersFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, folder: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FolderSchema),
})

export const deleteBBucketFoldersFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, folder: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postBBucketFoldersSourceFolderRenameToFoldersDestinationFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      bucket: Schema.String,
      sourceFolder: Schema.String,
      destinationFolder: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getBBucketIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      optionsRequestedPolicyVersion: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const putBBucketIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getBBucketIamTestPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      permissions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})

export const postBBucketLockRetentionPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.String,
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BucketSchema),
})

export const getBBucketManagedFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ManagedFoldersSchema),
})

export const postBBucketManagedFoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManagedFolderSchema),
  response: Schema.toStandardSchemaV1(ManagedFolderSchema),
})

export const getBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, managedFolder: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ManagedFolderSchema),
})

export const deleteBBucketManagedFoldersManagedFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, managedFolder: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, managedFolder: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      optionsRequestedPolicyVersion: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const putBBucketManagedFoldersManagedFolderIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, managedFolder: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getBBucketManagedFoldersManagedFolderIamTestPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, managedFolder: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      permissions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})

export const getBBucketNotificationConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationsSchema),
})

export const postBBucketNotificationConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSchema),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const getBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, notification: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const deleteBBucketNotificationConfigsNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, notification: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBBucketOHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      delimiter: Schema.optionalKey(Schema.String),
      endOffset: Schema.optionalKey(Schema.String),
      includeFoldersAsPrefixes: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeTrailingDelimiter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      matchGlob: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      softDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      startOffset: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
      versions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectsSchema),
})

export const postBBucketOHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      contentEncoding: Schema.optionalKey(Schema.String),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      kmsKeyName: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const postBBucketOBulkRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BulkRestoreObjectsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postBBucketOWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      delimiter: Schema.optionalKey(Schema.String),
      endOffset: Schema.optionalKey(Schema.String),
      includeTrailingDelimiter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      startOffset: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
      versions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
  response: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getBBucketOObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      softDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const putBBucketOObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      overrideUnlockedRetention: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectSchema),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const deleteBBucketOObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchBBucketOObjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      overrideUnlockedRetention: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      predefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectSchema),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getBBucketOObjectAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectAccessControlsSchema),
})

export const postBBucketOObjectAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const getBBucketOObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const putBBucketOObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const deleteBBucketOObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchBBucketOObjectAclEntityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
  response: Schema.toStandardSchemaV1(ObjectAccessControlSchema),
})

export const getBBucketOObjectIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const putBBucketOObjectIamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PolicySchema),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getBBucketOObjectIamTestPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      permissions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      generation: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema),
})

export const postBBucketOObjectRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      copySourceAcl: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      generation: Schema.String,
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifGenerationNotMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObjectSchema),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getBBucketOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const getBBucketOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postBBucketOperationsOperationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postBDestinationBucketODestinationObjectComposeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ destinationBucket: Schema.String, destinationObject: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      destinationPredefinedAcl: Schema.optionalKey(
        Schema.Literals([
          'authenticatedRead',
          'bucketOwnerFullControl',
          'bucketOwnerRead',
          'private',
          'projectPrivate',
          'publicRead',
        ]),
      ),
      ifGenerationMatch: Schema.optionalKey(Schema.String),
      ifMetagenerationMatch: Schema.optionalKey(Schema.String),
      kmsKeyName: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ComposeRequestSchema),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceBucket: Schema.String,
        sourceObject: Schema.String,
        destinationBucket: Schema.String,
        destinationObject: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        destinationKmsKeyName: Schema.optionalKey(Schema.String),
        destinationPredefinedAcl: Schema.optionalKey(
          Schema.Literals([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        ifGenerationMatch: Schema.optionalKey(Schema.String),
        ifGenerationNotMatch: Schema.optionalKey(Schema.String),
        ifMetagenerationMatch: Schema.optionalKey(Schema.String),
        ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
        ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
        ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
        ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
        sourceGeneration: Schema.optionalKey(Schema.String),
        userProject: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ObjectSchema),
    response: Schema.toStandardSchemaV1(ObjectSchema),
  })

export const postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceBucket: Schema.String,
        sourceObject: Schema.String,
        destinationBucket: Schema.String,
        destinationObject: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        destinationKmsKeyName: Schema.optionalKey(Schema.String),
        destinationPredefinedAcl: Schema.optionalKey(
          Schema.Literals([
            'authenticatedRead',
            'bucketOwnerFullControl',
            'bucketOwnerRead',
            'private',
            'projectPrivate',
            'publicRead',
          ]),
        ),
        ifGenerationMatch: Schema.optionalKey(Schema.String),
        ifGenerationNotMatch: Schema.optionalKey(Schema.String),
        ifMetagenerationMatch: Schema.optionalKey(Schema.String),
        ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
        ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
        ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
        ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        maxBytesRewrittenPerCall: Schema.optionalKey(Schema.String),
        projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
        rewriteToken: Schema.optionalKey(Schema.String),
        sourceGeneration: Schema.optionalKey(Schema.String),
        userProject: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ObjectSchema),
    response: Schema.toStandardSchemaV1(RewriteResponseSchema),
  })

export const postChannelsStopHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelSchema),
})

export const getProjectsProjectIdHmacKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      serviceAccountEmail: Schema.optionalKey(Schema.String),
      showDeletedKeys: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HmacKeysMetadataSchema),
})

export const postProjectsProjectIdHmacKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      serviceAccountEmail: Schema.String,
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HmacKeySchema),
})

export const getProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, accessId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HmacKeyMetadataSchema),
})

export const putProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, accessId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HmacKeyMetadataSchema),
  response: Schema.toStandardSchemaV1(HmacKeyMetadataSchema),
})

export const deleteProjectsProjectIdHmacKeysAccessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, accessId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProjectsProjectIdServiceAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      userProject: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceAccountSchema),
})
