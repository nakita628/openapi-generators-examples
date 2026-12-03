import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const EncryptionInfoSchema = z
  .object({
    encryptionStatus: StatusSchema.meta({
      description:
        'Output only. If present, the status of a recent encrypt/decrypt call on underlying data for this database or backup. Regardless of status, data is always encrypted at rest.',
      readOnly: true,
    }).exactOptional(),
    encryptionType: z
      .enum(['TYPE_UNSPECIFIED', 'GOOGLE_DEFAULT_ENCRYPTION', 'CUSTOMER_MANAGED_ENCRYPTION'])
      .meta({ description: 'Output only. The type of encryption.', readOnly: true })
      .exactOptional(),
    kmsKeyVersion: z
      .string()
      .meta({
        description:
          'Output only. A Cloud KMS key version that is being used to protect the database or backup.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption information for a Cloud Spanner database or backup.' })

export type EncryptionInfo = z.infer<typeof EncryptionInfoSchema>

export const BackupSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time the CreateBackup request is received. If the request does not specify `version_time`, the `version_time` of the backup will be equivalent to the `create_time`.',
        readOnly: true,
      })
      .exactOptional(),
    database: z
      .string()
      .meta({
        description:
          'Required for the CreateBackup operation. Name of the database from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects//instances//databases/`.',
      })
      .exactOptional(),
    databaseDialect: z
      .enum(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL'])
      .meta({
        description: 'Output only. The database dialect information for the backup.',
        readOnly: true,
      })
      .exactOptional(),
    encryptionInfo: EncryptionInfoSchema.meta({
      description: 'Output only. The encryption information for the backup.',
      readOnly: true,
    }).exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Required for the CreateBackup operation. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 366 days from the time the CreateBackup request is processed. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
      })
      .exactOptional(),
    maxExpireTime: z
      .string()
      .meta({
        description:
          "Output only. The max allowed expiration time of the backup, with microseconds granularity. A backup's expiration time can be configured in multiple APIs: CreateBackup, UpdateBackup, CopyBackup. When updating or copying an existing backup, the expiration time specified must be less than `Backup.max_expire_time`.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only for the CreateBackup operation. Required for the UpdateBackup operation. A globally unique identifier for the backup which cannot be changed. Values are of the form `projects//instances//backups/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length. The backup is stored in the location(s) specified in the instance configuration of the instance containing the backup, identified by the prefix of the backup name of the form `projects//instances/`.',
      })
      .exactOptional(),
    referencingBackups: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of the destination backups being created by copying this source backup. The backup names are of the form `projects//instances//backups/`. Referencing backups may exist in different instances. The existence of any referencing backup prevents the backup from being deleted. When the copy operation is done (either successfully completed or cancelled or the destination backup is deleted), the reference to the backup is removed.',
        readOnly: true,
      })
      .exactOptional(),
    referencingDatabases: z
      .array(z.string())
      .meta({
        description:
          'Output only. The names of the restored databases that reference the backup. The database names are of the form `projects//instances//databases/`. Referencing databases may exist in different instances. The existence of any referencing database prevents the backup from being deleted. When a restored database from the backup enters the `READY` state, the reference to the backup is removed.',
        readOnly: true,
      })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. Size of the backup in bytes.', readOnly: true })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY'])
      .meta({ description: 'Output only. The current state of the backup.', readOnly: true })
      .exactOptional(),
    versionTime: z
      .string()
      .meta({
        description:
          'The backup will contain an externally consistent copy of the database at the timestamp specified by `version_time`. If `version_time` is not specified, the system will set `version_time` to the `create_time` of the backup.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A backup of a Cloud Spanner database.' })

export type Backup = z.infer<typeof BackupSchema>

export const BackupInfoSchema = z
  .object({
    backup: z.string().meta({ description: 'Name of the backup.' }).exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the CreateBackup request was received.' })
      .exactOptional(),
    sourceDatabase: z
      .string()
      .meta({ description: 'Name of the database the backup was created from.' })
      .exactOptional(),
    versionTime: z
      .string()
      .meta({
        description:
          'The backup contains an externally consistent copy of `source_database` at the timestamp specified by `version_time`. If the CreateBackup request did not specify `version_time`, the `version_time` of the backup is equivalent to the `create_time`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a backup.' })

export type BackupInfo = z.infer<typeof BackupInfoSchema>

export const SessionSchema = z
  .object({
    approximateLastUseTime: z
      .string()
      .meta({
        description:
          'Output only. The approximate timestamp when the session is last used. It is typically earlier than the actual last use time.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp when the session is created.',
        readOnly: true,
      })
      .exactOptional(),
    creatorRole: z
      .string()
      .meta({ description: 'The database role which created this session.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The labels for the session. * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. * No more than 64 labels can be associated with a given session. See https://goo.gl/xmQnxf for more information on and examples of labels.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. The name of the session. This is always system-assigned.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A session in the Cloud Spanner API.' })

export type Session = z.infer<typeof SessionSchema>

export const BatchCreateSessionsRequestSchema = z
  .object({
    sessionCount: z
      .int32()
      .meta({
        description:
          'Required. The number of sessions to be created in this batch call. The API may return fewer than the requested number of sessions. If a specific number of sessions are desired, the client can make additional calls to BatchCreateSessions (adjusting session_count as necessary).',
      })
      .exactOptional(),
    sessionTemplate: SessionSchema.meta({
      description: 'Parameters to be applied to each created session.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for BatchCreateSessions.' })

export type BatchCreateSessionsRequest = z.infer<typeof BatchCreateSessionsRequestSchema>

export const BatchCreateSessionsResponseSchema = z
  .object({
    session: z
      .array(SessionSchema)
      .meta({ description: 'The freshly created sessions.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for BatchCreateSessions.' })

export type BatchCreateSessionsResponse = z.infer<typeof BatchCreateSessionsResponseSchema>

export const PartitionedDmlSchema = z
  .object({})
  .meta({ description: 'Message type to initiate a Partitioned DML transaction.' })

export type PartitionedDml = z.infer<typeof PartitionedDmlSchema>

export const ReadOnlySchema = z
  .object({
    exactStaleness: z
      .string()
      .meta({
        description:
          "Executes all reads at a timestamp that is `exact_staleness` old. The timestamp is chosen soon after the read is started. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading at nearby replicas without the distributed timestamp negotiation overhead of `max_staleness`.",
      })
      .exactOptional(),
    maxStaleness: z
      .string()
      .meta({
        description:
          "Read data at a timestamp >= `NOW - max_staleness` seconds. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading the freshest data available at a nearby replica, while bounding the possible staleness if the local replica has fallen behind. Note that this option can only be used in single-use transactions.",
      })
      .exactOptional(),
    minReadTimestamp: z
      .string()
      .meta({
        description:
          'Executes all reads at a timestamp >= `min_read_timestamp`. This is useful for requesting fresher data than some previous read, or data that is fresh enough to observe the effects of some previously committed transaction whose timestamp is known. Note that this option can only be used in single-use transactions. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      })
      .exactOptional(),
    readTimestamp: z
      .string()
      .meta({
        description:
          'Executes all reads at the given timestamp. Unlike other modes, reads at a specific timestamp are repeatable; the same read at the same timestamp always returns the same data. If the timestamp is in the future, the read will block until the specified timestamp, modulo the read\'s deadline. Useful for large scale consistent reads such as mapreduces, or for coordinating many reads against a consistent snapshot of the data. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      })
      .exactOptional(),
    returnReadTimestamp: z
      .boolean()
      .meta({
        description:
          'If true, the Cloud Spanner-selected read timestamp is included in the Transaction message that describes the transaction.',
      })
      .exactOptional(),
    strong: z
      .boolean()
      .meta({
        description: 'Read at a timestamp where all previously committed transactions are visible.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message type to initiate a read-only transaction.' })

export type ReadOnly = z.infer<typeof ReadOnlySchema>

export const ReadWriteSchema = z
  .object({
    readLockMode: z
      .enum(['READ_LOCK_MODE_UNSPECIFIED', 'PESSIMISTIC', 'OPTIMISTIC'])
      .meta({ description: 'Read lock mode for the transaction.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message type to initiate a read-write transaction. Currently this transaction type has no options.',
  })

export type ReadWrite = z.infer<typeof ReadWriteSchema>

export const TransactionOptionsSchema = z
  .object({
    partitionedDml: PartitionedDmlSchema.meta({
      description:
        'Partitioned DML transaction. Authorization to begin a Partitioned DML transaction requires `spanner.databases.beginPartitionedDmlTransaction` permission on the `session` resource.',
    }).exactOptional(),
    readOnly: ReadOnlySchema.meta({
      description:
        'Transaction will not write. Authorization to begin a read-only transaction requires `spanner.databases.beginReadOnlyTransaction` permission on the `session` resource.',
    }).exactOptional(),
    readWrite: ReadWriteSchema.meta({
      description:
        'Transaction may write. Authorization to begin a read-write transaction requires `spanner.databases.beginOrRollbackReadWriteTransaction` permission on the `session` resource.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Transactions: Each session can have at most one active transaction at a time (note that standalone reads and queries use a transaction internally and do count towards the one transaction limit). After the active transaction is completed, the session can immediately be re-used for the next transaction. It is not necessary to create a new session for each transaction. Transaction modes: Cloud Spanner supports three transaction modes: 1. Locking read-write. This type of transaction is the only way to write data into Cloud Spanner. These transactions rely on pessimistic locking and, if necessary, two-phase commit. Locking read-write transactions may abort, requiring the application to retry. 2. Snapshot read-only. Snapshot read-only transactions provide guaranteed consistency across several reads, but do not allow writes. Snapshot read-only transactions can be configured to read at timestamps in the past, or configured to perform a strong read (where Spanner will select a timestamp such that the read is guaranteed to see the effects of all transactions that have committed before the start of the read). Snapshot read-only transactions do not need to be committed. Queries on change streams must be performed with the snapshot read-only transaction mode, specifying a strong read. Please see TransactionOptions.ReadOnly.strong for more details. 3. Partitioned DML. This type of transaction is used to execute a single Partitioned DML statement. Partitioned DML partitions the key space and runs the DML statement over each partition in parallel using separate, internal transactions that commit independently. Partitioned DML transactions do not need to be committed. For transactions that only read, snapshot read-only transactions provide simpler semantics and are almost always faster. In particular, read-only transactions do not take locks, so they do not conflict with read-write transactions. As a consequence of not taking locks, they also do not abort, so retry loops are not needed. Transactions may only read-write data in a single database. They may, however, read-write data in different tables within that database. Locking read-write transactions: Locking transactions may be used to atomically read-modify-write data anywhere in a database. This type of transaction is externally consistent. Clients should attempt to minimize the amount of time a transaction is active. Faster transactions commit with higher probability and cause less contention. Cloud Spanner attempts to keep read locks active as long as the transaction continues to do reads, and the transaction has not been terminated by Commit or Rollback. Long periods of inactivity at the client may cause Cloud Spanner to release a transaction\'s locks and abort it. Conceptually, a read-write transaction consists of zero or more reads or SQL statements followed by Commit. At any time before Commit, the client can send a Rollback request to abort the transaction. Semantics: Cloud Spanner can commit the transaction if all read locks it acquired are still valid at commit time, and it is able to acquire write locks for all writes. Cloud Spanner can abort the transaction for any reason. If a commit attempt returns `ABORTED`, Cloud Spanner guarantees that the transaction has not modified any user data in Cloud Spanner. Unless the transaction commits, Cloud Spanner makes no guarantees about how long the transaction\'s locks were held for. It is an error to use Cloud Spanner locks for any sort of mutual exclusion other than between Cloud Spanner transactions themselves. Retrying aborted transactions: When a transaction aborts, the application can choose to retry the whole transaction again. To maximize the chances of successfully committing the retry, the client should execute the retry in the same session as the original attempt. The original session\'s lock priority increases with each consecutive abort, meaning that each attempt has a slightly better chance of success than the previous. Under some circumstances (for example, many transactions attempting to modify the same row(s)), a transaction can abort many times in a short period before successfully committing. Thus, it is not a good idea to cap the number of retries a transaction can attempt; instead, it is better to limit the total amount of time spent retrying. Idle transactions: A transaction is considered idle if it has no outstanding reads or SQL queries and has not started a read or SQL query within the last 10 seconds. Idle transactions can be aborted by Cloud Spanner so that they don\'t hold on to locks indefinitely. If an idle transaction is aborted, the commit will fail with error `ABORTED`. If this behavior is undesirable, periodically executing a simple SQL query in the transaction (for example, `SELECT 1`) prevents the transaction from becoming idle. Snapshot read-only transactions: Snapshot read-only transactions provides a simpler method than locking read-write transactions for doing several consistent reads. However, this type of transaction does not support writes. Snapshot transactions do not take locks. Instead, they work by choosing a Cloud Spanner timestamp, then executing all reads at that timestamp. Since they do not acquire locks, they do not block concurrent read-write transactions. Unlike locking read-write transactions, snapshot read-only transactions never abort. They can fail if the chosen read timestamp is garbage collected; however, the default garbage collection policy is generous enough that most applications do not need to worry about this in practice. Snapshot read-only transactions do not need to call Commit or Rollback (and in fact are not permitted to do so). To execute a snapshot transaction, the client specifies a timestamp bound, which tells Cloud Spanner how to choose a read timestamp. The types of timestamp bound are: - Strong (the default). - Bounded staleness. - Exact staleness. If the Cloud Spanner database to be read is geographically distributed, stale read-only transactions can execute more quickly than strong or read-write transactions, because they are able to execute far from the leader replica. Each type of timestamp bound is discussed in detail below. Strong: Strong reads are guaranteed to see the effects of all transactions that have committed before the start of the read. Furthermore, all rows yielded by a single read are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Strong reads are not repeatable: two consecutive strong read-only transactions might return inconsistent results if there are concurrent writes. If consistency across reads is required, the reads should be executed within a transaction or at an exact read timestamp. Queries on change streams (see below for more details) must also specify the strong read timestamp bound. See TransactionOptions.ReadOnly.strong. Exact staleness: These timestamp bounds execute reads at a user-specified timestamp. Reads at a timestamp are guaranteed to see a consistent prefix of the global transaction history: they observe modifications done by all transactions with a commit timestamp less than or equal to the read timestamp, and observe none of the modifications done by transactions with a larger commit timestamp. They will block until all conflicting transactions that may be assigned commit timestamps <= the read timestamp have finished. The timestamp can either be expressed as an absolute Cloud Spanner commit timestamp or a staleness relative to the current time. These modes do not require a "negotiation phase" to pick a timestamp. As a result, they execute slightly faster than the equivalent boundedly stale concurrency modes. On the other hand, boundedly stale reads usually return fresher results. See TransactionOptions.ReadOnly.read_timestamp and TransactionOptions.ReadOnly.exact_staleness. Bounded staleness: Bounded staleness modes allow Cloud Spanner to pick the read timestamp, subject to a user-provided staleness bound. Cloud Spanner chooses the newest timestamp within the staleness bound that allows execution of the reads at the closest available replica without blocking. All rows yielded are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Boundedly stale reads are not repeatable: two stale reads, even if they use the same staleness bound, can execute at different timestamps and thus return inconsistent results. Boundedly stale reads execute in two phases: the first phase negotiates a timestamp among all replicas needed to serve the read. In the second phase, reads are executed at the negotiated timestamp. As a result of the two phase execution, bounded staleness reads are usually a little slower than comparable exact staleness reads. However, they are typically able to return fresher results, and are more likely to execute at the closest replica. Because the timestamp negotiation requires up-front knowledge of which rows will be read, it can only be used with single-use read-only transactions. See TransactionOptions.ReadOnly.max_staleness and TransactionOptions.ReadOnly.min_read_timestamp. Old read timestamps and garbage collection: Cloud Spanner continuously garbage collects deleted and overwritten data in the background to reclaim storage space. This process is known as "version GC". By default, version GC reclaims versions after they are one hour old. Because of this, Cloud Spanner cannot perform reads at read timestamps more than one hour in the past. This restriction also applies to in-progress reads and/or SQL queries whose timestamp become too old while executing. Reads and SQL queries with too-old read timestamps fail with the error `FAILED_PRECONDITION`. You can configure and extend the `VERSION_RETENTION_PERIOD` of a database up to a period as long as one week, which allows Cloud Spanner to perform reads up to one week in the past. Querying change Streams: A Change Stream is a schema object that can be configured to watch data changes on the entire database, a set of tables, or a set of columns in a database. When a change stream is created, Spanner automatically defines a corresponding SQL Table-Valued Function (TVF) that can be used to query the change records in the associated change stream using the ExecuteStreamingSql API. The name of the TVF for a change stream is generated from the name of the change stream: READ_. All queries on change stream TVFs must be executed using the ExecuteStreamingSql API with a single-use read-only transaction with a strong read-only timestamp_bound. The change stream TVF allows users to specify the start_timestamp and end_timestamp for the time range of interest. All change records within the retention period is accessible using the strong read-only timestamp_bound. All other TransactionOptions are invalid for change stream queries. In addition, if TransactionOptions.read_only.return_read_timestamp is set to true, a special value of 2^63 - 2 will be returned in the Transaction message that describes the transaction, instead of a valid read timestamp. This special value should be discarded and not used for any subsequent queries. Please see https://cloud.google.com/spanner/docs/change-streams for more details on how to query the change stream TVFs. Partitioned DML transactions: Partitioned DML transactions are used to execute DML statements with a different execution strategy that provides different, and often better, scalability properties for large, table-wide operations than DML in a ReadWrite transaction. Smaller scoped statements, such as an OLTP workload, should prefer using ReadWrite transactions. Partitioned DML partitions the keyspace and runs the DML statement on each partition in separate, internal transactions. These transactions commit automatically when complete, and run independently from one another. To reduce lock contention, this execution strategy only acquires read locks on rows that match the WHERE clause of the statement. Additionally, the smaller per-partition transactions hold locks for less time. That said, Partitioned DML is not a drop-in replacement for standard DML used in ReadWrite transactions. - The DML statement must be fully-partitionable. Specifically, the statement must be expressible as the union of many statements which each access only a single row of the table. - The statement is not applied atomically to all rows of the table. Rather, the statement is applied atomically to partitions of the table, in independent transactions. Secondary index rows are updated atomically with the base table rows. - Partitioned DML does not guarantee exactly-once execution semantics against a partition. The statement will be applied at least once to each partition. It is strongly recommended that the DML statement should be idempotent to avoid unexpected results. For instance, it is potentially dangerous to run a statement such as `UPDATE table SET column = column + 1` as it could be run multiple times against some rows. - The partitions are committed automatically - there is no support for Commit or Rollback. If the call returns an error, or if the client issuing the ExecuteSql call dies, it is possible that some rows had the statement executed on them successfully. It is also possible that statement was never executed against other rows. - Partitioned DML transactions may only contain the execution of a single DML statement via ExecuteSql or ExecuteStreamingSql. - If any error is encountered during the execution of the partitioned DML operation (for instance, a UNIQUE INDEX violation, division by zero, or a value that cannot be stored due to schema constraints), then the operation is stopped at that point and an error is returned. It is possible that at this point, some partitions have been committed (or even committed multiple times), and other partitions have not been run at all. Given the above, Partitioned DML is good fit for large, database-wide, operations that are idempotent, such as deleting old rows from a very large table.',
  })

export type TransactionOptions = z.infer<typeof TransactionOptionsSchema>

export const RequestOptionsSchema = z
  .object({
    priority: z
      .enum(['PRIORITY_UNSPECIFIED', 'PRIORITY_LOW', 'PRIORITY_MEDIUM', 'PRIORITY_HIGH'])
      .meta({ description: 'Priority for the request.' })
      .exactOptional(),
    requestTag: z
      .string()
      .meta({
        description:
          "A per-request tag which can be applied to queries or reads, used for statistics collection. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. This field is ignored for requests where it's not applicable (e.g. CommitRequest). Legal characters for `request_tag` values are all printable characters (ASCII 32 - 126) and the length of a request_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
      })
      .exactOptional(),
    transactionTag: z
      .string()
      .meta({
        description:
          "A tag used for statistics collection about this transaction. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. The value of transaction_tag should be the same for all requests belonging to the same transaction. If this request doesn't belong to any transaction, transaction_tag will be ignored. Legal characters for `transaction_tag` values are all printable characters (ASCII 32 - 126) and the length of a transaction_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Common request options for various APIs.' })

export type RequestOptions = z.infer<typeof RequestOptionsSchema>

export const BeginTransactionRequestSchema = z
  .object({
    options: TransactionOptionsSchema.meta({
      description: 'Required. Options for the new transaction.',
    }).exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description:
        'Common options for this request. Priority is ignored for this request. Setting the priority in this request_options struct will not do anything. To set the priority for a transaction, set it on the reads and writes that are part of this transaction instead.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for BeginTransaction.' })

export type BeginTransactionRequest = z.infer<typeof BeginTransactionRequestSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const ChildLinkSchema = z
  .object({
    childIndex: z
      .int32()
      .meta({ description: 'The node to which the link points.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the link. For example, in Hash Joins this could be used to distinguish between the build child and the probe child, or in the case of the child being an output variable, to represent the tag associated with the output variable.',
      })
      .exactOptional(),
    variable: z
      .string()
      .meta({
        description:
          'Only present if the child node is SCALAR and corresponds to an output variable of the parent node. The field carries the name of the output variable. For example, a `TableScan` operator that reads rows from a table will have child links to the `SCALAR` nodes representing the output variables created for each column that is read by the operator. The corresponding `variable` fields will be set to the variable names assigned to the columns.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata associated with a parent-child relationship appearing in a PlanNode.',
  })

export type ChildLink = z.infer<typeof ChildLinkSchema>

export const KeyRangeSchema = z
  .object({
    endClosed: z
      .array(z.any())
      .meta({
        description:
          'If the end is closed, then the range includes all rows whose first `len(end_closed)` key columns exactly match `end_closed`.',
      })
      .exactOptional(),
    endOpen: z
      .array(z.any())
      .meta({
        description:
          'If the end is open, then the range excludes rows whose first `len(end_open)` key columns exactly match `end_open`.',
      })
      .exactOptional(),
    startClosed: z
      .array(z.any())
      .meta({
        description:
          'If the start is closed, then the range includes all rows whose first `len(start_closed)` key columns exactly match `start_closed`.',
      })
      .exactOptional(),
    startOpen: z
      .array(z.any())
      .meta({
        description:
          'If the start is open, then the range excludes rows whose first `len(start_open)` key columns exactly match `start_open`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'KeyRange represents a range of rows in a table or index. A range has a start key and an end key. These keys can be open or closed, indicating if the range includes rows with that key. Keys are represented by lists, where the ith value in the list corresponds to the ith component of the table or index primary key. Individual values are encoded as described here. For example, consider the following table definition: CREATE TABLE UserEvents ( UserName STRING(MAX), EventDate STRING(10) ) PRIMARY KEY(UserName, EventDate); The following keys name rows in this table: "Bob", "2014-09-23" Since the `UserEvents` table\'s `PRIMARY KEY` clause names two columns, each `UserEvents` key has two elements; the first is the `UserName`, and the second is the `EventDate`. Key ranges with multiple components are interpreted lexicographically by component using the table or index key\'s declared sort order. For example, the following range returns all events for user `"Bob"` that occurred in the year 2015: "start_closed": ["Bob", "2015-01-01"] "end_closed": ["Bob", "2015-12-31"] Start and end keys can omit trailing key components. This affects the inclusion and exclusion of rows that exactly match the provided key components: if the key is closed, then rows that exactly match the provided components are included; if the key is open, then rows that exactly match are not included. For example, the following range includes all events for `"Bob"` that occurred during and after the year 2000: "start_closed": ["Bob", "2000-01-01"] "end_closed": ["Bob"] The next example retrieves all events for `"Bob"`: "start_closed": ["Bob"] "end_closed": ["Bob"] To retrieve events before the year 2000: "start_closed": ["Bob"] "end_open": ["Bob", "2000-01-01"] The following range includes all rows in the table: "start_closed": [] "end_closed": [] This range returns all users whose `UserName` begins with any character from A to C: "start_closed": ["A"] "end_open": ["D"] This range returns all users whose `UserName` begins with B: "start_closed": ["B"] "end_open": ["C"] Key ranges honor column sort order. For example, suppose a table is defined as follows: CREATE TABLE DescendingSortedTable { Key INT64, ... ) PRIMARY KEY(Key DESC); The following range retrieves all rows with key values between 1 and 100 inclusive: "start_closed": ["100"] "end_closed": ["1"] Note that 100 is passed as the start, and 1 is passed as the end, because `Key` is a descending column in the schema.',
  })

export type KeyRange = z.infer<typeof KeyRangeSchema>

export const KeySetSchema = z
  .object({
    all: z
      .boolean()
      .meta({
        description:
          'For convenience `all` can be set to `true` to indicate that this `KeySet` matches all keys in the table or index. Note that any keys specified in `keys` or `ranges` are only yielded once.',
      })
      .exactOptional(),
    keys: z
      .array(z.array(z.any()))
      .meta({
        description:
          'A list of specific keys. Entries in `keys` should have exactly as many elements as there are columns in the primary or index key with which this `KeySet` is used. Individual key values are encoded as described here.',
      })
      .exactOptional(),
    ranges: z
      .array(KeyRangeSchema)
      .meta({
        description:
          'A list of key ranges. See KeyRange for more information about key range specifications.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.',
  })

export type KeySet = z.infer<typeof KeySetSchema>

export const DeleteSchema = z
  .object({
    keySet: KeySetSchema.meta({
      description:
        "Required. The primary keys of the rows within table to delete. The primary keys must be specified in the order in which they appear in the `PRIMARY KEY()` clause of the table's equivalent DDL statement (the DDL statement used to create the table). Delete is idempotent. The transaction will succeed even if some or all rows do not exist.",
    }).exactOptional(),
    table: z
      .string()
      .meta({ description: 'Required. The table whose rows will be deleted.' })
      .exactOptional(),
  })
  .meta({ description: 'Arguments to delete operations.' })

export type Delete = z.infer<typeof DeleteSchema>

export const WriteSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({
        description:
          'The names of the columns in table to be written. The list of columns must contain enough columns to allow Cloud Spanner to derive values for all primary key columns in the row(s) to be modified.',
      })
      .exactOptional(),
    table: z
      .string()
      .meta({ description: 'Required. The table whose rows will be written.' })
      .exactOptional(),
    values: z
      .array(z.array(z.any()))
      .meta({
        description:
          'The values to be written. `values` can contain more than one list of values. If it does, then multiple rows are written, one for each entry in `values`. Each list in `values` must have exactly as many entries as there are entries in columns above. Sending multiple lists is equivalent to sending multiple `Mutation`s, each containing one `values` entry and repeating table and columns. Individual values in each list are encoded as described here.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Arguments to insert, update, insert_or_update, and replace operations.' })

export type Write = z.infer<typeof WriteSchema>

export const MutationSchema = z
  .object({
    delete: DeleteSchema.meta({
      description: 'Delete rows from a table. Succeeds whether or not the named rows were present.',
    }).exactOptional(),
    insert: WriteSchema.meta({
      description:
        'Insert new rows in a table. If any of the rows already exist, the write or transaction fails with error `ALREADY_EXISTS`.',
    }).exactOptional(),
    insertOrUpdate: WriteSchema.meta({
      description:
        'Like insert, except that if the row already exists, then its column values are overwritten with the ones provided. Any column values not explicitly written are preserved. When using insert_or_update, just as when using insert, all `NOT NULL` columns in the table must be given a value. This holds true even when the row already exists and will therefore actually be updated.',
    }).exactOptional(),
    replace: WriteSchema.meta({
      description:
        'Like insert, except that if the row already exists, it is deleted, and the column values provided are inserted instead. Unlike insert_or_update, this means any values not explicitly written become `NULL`. In an interleaved table, if you create the child table with the `ON DELETE CASCADE` annotation, then replacing a parent row also deletes the child rows. Otherwise, you must delete the child rows before you replace the parent row.',
    }).exactOptional(),
    update: WriteSchema.meta({
      description:
        'Update existing rows in a table. If any of the rows does not already exist, the transaction fails with error `NOT_FOUND`.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A modification to one or more Cloud Spanner rows. Mutations can be applied to a Cloud Spanner database by sending them in a Commit call.',
  })

export type Mutation = z.infer<typeof MutationSchema>

export const CommitRequestSchema = z
  .object({
    mutations: z
      .array(MutationSchema)
      .meta({
        description:
          'The mutations to be executed when this transaction commits. All mutations are applied atomically, in the order they appear in this list.',
      })
      .exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description: 'Common options for this request.',
    }).exactOptional(),
    returnCommitStats: z
      .boolean()
      .meta({
        description:
          'If `true`, then statistics related to the transaction will be included in the CommitResponse. Default value is `false`.',
      })
      .exactOptional(),
    singleUseTransaction: TransactionOptionsSchema.meta({
      description:
        'Execute mutations in a temporary transaction. Note that unlike commit of a previously-started transaction, commit with a temporary transaction is non-idempotent. That is, if the `CommitRequest` is sent to Cloud Spanner more than once (for instance, due to retries in the application, or in the transport library), it is possible that the mutations are executed more than once. If this is undesirable, use BeginTransaction and Commit instead.',
    }).exactOptional(),
    transactionId: z
      .string()
      .meta({ description: 'Commit a previously-started transaction.' })
      .exactOptional(),
  })
  .meta({ description: 'The request for Commit.' })

export type CommitRequest = z.infer<typeof CommitRequestSchema>

export const CommitStatsSchema = z
  .object({
    mutationCount: z
      .string()
      .meta({
        description:
          'The total number of mutations for the transaction. Knowing the `mutation_count` value can help you maximize the number of mutations in a transaction and minimize the number of API round trips. You can also monitor this value to prevent transactions from exceeding the system [limit](https://cloud.google.com/spanner/quotas#limits_for_creating_reading_updating_and_deleting_data). If the number of mutations exceeds the limit, the server returns [INVALID_ARGUMENT](https://cloud.google.com/spanner/docs/reference/rest/v1/Code#ENUM_VALUES.INVALID_ARGUMENT).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional statistics about a commit.' })

export type CommitStats = z.infer<typeof CommitStatsSchema>

export const CommitResponseSchema = z
  .object({
    commitStats: CommitStatsSchema.meta({
      description:
        'The statistics about this Commit. Not returned by default. For more information, see CommitRequest.return_commit_stats.',
    }).exactOptional(),
    commitTimestamp: z
      .string()
      .meta({ description: 'The Cloud Spanner timestamp at which the transaction committed.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for Commit.' })

export type CommitResponse = z.infer<typeof CommitResponseSchema>

export const LocalizedStringSchema = z
  .object({
    args: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of arguments used when creating the localized message. Keys represent parameter names which may be used by the localized version when substituting dynamic values.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The canonical English version of this message. If no token is provided or the front-end has no message associated with the token, this text will be displayed as-is.',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          "The token identifying the message, e.g. 'METRIC_READ_CPU'. This should be unique within the service.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a user-facing string whose value may need to be translated before being displayed.',
  })

export type LocalizedString = z.infer<typeof LocalizedStringSchema>

export const ContextValueSchema = z
  .object({
    label: LocalizedStringSchema.meta({
      description: 'The label for the context value. e.g. "latency".',
    }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR', 'FATAL'])
      .meta({ description: 'The severity of this context.' })
      .exactOptional(),
    unit: z.string().meta({ description: 'The unit of the context value.' }).exactOptional(),
    value: z.float32().meta({ description: 'The value for the context.' }).exactOptional(),
  })
  .meta({
    description:
      'A message representing context for a KeyRangeInfo, including a label, value, unit, and severity.',
  })

export type ContextValue = z.infer<typeof ContextValueSchema>

export const CopyBackupEncryptionConfigSchema = z
  .object({
    encryptionType: z
      .enum([
        'ENCRYPTION_TYPE_UNSPECIFIED',
        'USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION',
        'GOOGLE_DEFAULT_ENCRYPTION',
        'CUSTOMER_MANAGED_ENCRYPTION',
      ])
      .meta({ description: 'Required. The encryption type of the backup.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Optional. The Cloud KMS key that will be used to protect the backup. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption configuration for the copied backup.' })

export type CopyBackupEncryptionConfig = z.infer<typeof CopyBackupEncryptionConfigSchema>

export const OperationProgressSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      })
      .exactOptional(),
    startTime: z.string().meta({ description: 'Time the request was received.' }).exactOptional(),
  })
  .meta({
    description:
      'Encapsulates progress related information for a Cloud Spanner long running operation.',
  })

export type OperationProgress = z.infer<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which cancellation of CopyBackup operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//backups/`.',
      })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the CopyBackup operation.',
    }).exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'The name of the source backup that is being copied. Values are of the form `projects//instances//backups/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CopyBackup.' })

export type CopyBackupMetadata = z.infer<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = z
  .object({
    backupId: z
      .string()
      .meta({
        description:
          'Required. The id of the backup copy. The `backup_id` appended to `parent` forms the full backup_uri of the form `projects//instances//backups/`.',
      })
      .exactOptional(),
    encryptionConfig: CopyBackupEncryptionConfigSchema.meta({
      description:
        'Optional. The encryption configuration used to encrypt the backup. If this field is not specified, the backup will use the same encryption configuration as the source backup by default, namely encryption_type = `USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION`.',
    }).exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Required. The expiration time of the backup in microsecond granularity. The expiration time must be at least 6 hours and at most 366 days from the `create_time` of the source backup. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
      })
      .exactOptional(),
    sourceBackup: z
      .string()
      .meta({
        description:
          'Required. The source backup to be copied. The source backup needs to be in READY state for it to be copied. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//backups/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for CopyBackup.' })

export type CopyBackupRequest = z.infer<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    database: z
      .string()
      .meta({ description: 'The name of the database the backup is created from.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the backup being created.' }).exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the CreateBackup operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CreateBackup.' })

export type CreateBackupMetadata = z.infer<typeof CreateBackupMetadataSchema>

export const CreateDatabaseMetadataSchema = z
  .object({
    database: z.string().meta({ description: 'The database being created.' }).exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CreateDatabase.' })

export type CreateDatabaseMetadata = z.infer<typeof CreateDatabaseMetadataSchema>

export const EncryptionConfigSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({
        description:
          'The Cloud KMS key to be used for encrypting and decrypting the database. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption configuration for a Cloud Spanner database.' })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const CreateDatabaseRequestSchema = z
  .object({
    createStatement: z
      .string()
      .meta({
        description:
          'Required. A `CREATE DATABASE` statement, which specifies the ID of the new database. The database ID must conform to the regular expression `a-z*[a-z0-9]` and be between 2 and 30 characters in length. If the database ID is a reserved word or if it contains a hyphen, the database ID must be enclosed in backticks (`` ` ``).',
      })
      .exactOptional(),
    databaseDialect: z
      .enum(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL'])
      .meta({ description: 'Optional. The dialect of the Cloud Spanner Database.' })
      .exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description:
        'Optional. The encryption configuration for the database. If this field is not specified, Cloud Spanner will encrypt/decrypt all data at rest using Google default encryption.',
    }).exactOptional(),
    extraStatements: z
      .array(z.string())
      .meta({
        description:
          'Optional. A list of DDL statements to run inside the newly created database. Statements can create tables, indexes, etc. These statements execute atomically with the creation of the database: if there is an error in any statement, the database is not created.',
      })
      .exactOptional(),
    protoDescriptors: z
      .string()
      .meta({
        description:
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements in \'extra_statements\' above. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for CreateDatabase.' })

export type CreateDatabaseRequest = z.infer<typeof CreateDatabaseRequestSchema>

export const ReplicaInfoSchema = z.object({
  defaultLeaderLocation: z
    .boolean()
    .meta({
      description:
        'If true, this location is designated as the default leader location where leader replicas are placed. See the [region types documentation](https://cloud.google.com/spanner/docs/instances#region_types) for more details.',
    })
    .exactOptional(),
  location: z
    .string()
    .meta({ description: 'The location of the serving resources, e.g. "us-central1".' })
    .exactOptional(),
  type: z
    .enum(['TYPE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY', 'WITNESS'])
    .meta({ description: 'The type of replica.' })
    .exactOptional(),
})

export type ReplicaInfo = z.infer<typeof ReplicaInfoSchema>

export const InstanceConfigSchema = z
  .object({
    baseConfig: z
      .string()
      .meta({
        description:
          'Base configuration name, e.g. projects//instanceConfigs/nam3, based on which this configuration is created. Only set for user managed configurations. `base_config` must refer to a configuration of type GOOGLE_MANAGED in the same project as this configuration.',
      })
      .exactOptional(),
    configType: z
      .enum(['TYPE_UNSPECIFIED', 'GOOGLE_MANAGED', 'USER_MANAGED'])
      .meta({
        description:
          'Output only. Whether this instance config is a Google or User Managed Configuration.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The name of this instance configuration as it appears in UIs.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a instance config from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform instance config updates in order to avoid race conditions: An etag is returned in the response which contains instance configs, and systems are expected to put that etag in the request to update instance config to ensure that their change will be applied to the same version of the instance config. If no etag is provided in the call to update instance config, then the existing instance config is overwritten blindly.',
      })
      .exactOptional(),
    freeInstanceAvailability: z
      .enum([
        'FREE_INSTANCE_AVAILABILITY_UNSPECIFIED',
        'AVAILABLE',
        'UNSUPPORTED',
        'DISABLED',
        'QUOTA_EXCEEDED',
      ])
      .meta({
        description:
          'Output only. Describes whether free instances are available to be created in this instance config.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. Therefore, you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
      })
      .exactOptional(),
    leaderOptions: z
      .array(z.string())
      .meta({
        description:
          'Allowed values of the "default_leader" schema option for databases in instances that use this instance configuration.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A unique identifier for the instance configuration. Values are of the form `projects//instanceConfigs/a-z*`.',
      })
      .exactOptional(),
    optionalReplicas: z
      .array(ReplicaInfoSchema)
      .meta({
        description:
          'Output only. The available optional replicas to choose from for user managed configurations. Populated for Google managed configurations.',
        readOnly: true,
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          'Output only. If true, the instance config is being created or updated. If false, there are no ongoing operations for the instance config.',
        readOnly: true,
      })
      .exactOptional(),
    replicas: z
      .array(ReplicaInfoSchema)
      .meta({
        description:
          'The geographic placement of nodes in this instance configuration and their replication properties.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY'])
      .meta({ description: 'Output only. The current instance config state.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A possible configuration for a Cloud Spanner instance. Configurations define the geographic placement of nodes and their replication.',
  })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const InstanceOperationProgressSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      })
      .exactOptional(),
    startTime: z.string().meta({ description: 'Time the request was received.' }).exactOptional(),
  })
  .meta({
    description:
      'Encapsulates progress related information for a Cloud Spanner long running instance operations.',
  })

export type InstanceOperationProgress = z.infer<typeof InstanceOperationProgressSchema>

export const CreateInstanceConfigMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({ description: 'The time at which this operation was cancelled.' })
      .exactOptional(),
    instanceConfig: InstanceConfigSchema.meta({
      description: 'The target instance config end state.',
    }).exactOptional(),
    progress: InstanceOperationProgressSchema.meta({
      description: 'The progress of the CreateInstanceConfig operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CreateInstanceConfig.' })

export type CreateInstanceConfigMetadata = z.infer<typeof CreateInstanceConfigMetadataSchema>

export const CreateInstanceConfigRequestSchema = z
  .object({
    instanceConfig: InstanceConfigSchema.meta({
      description:
        'Required. The InstanceConfig proto of the configuration to create. instance_config.name must be `/instanceConfigs/`. instance_config.base_config must be a Google managed configuration name, e.g. /instanceConfigs/us-east1, /instanceConfigs/nam3.',
    }).exactOptional(),
    instanceConfigId: z
      .string()
      .meta({
        description:
          'Required. The ID of the instance config to create. Valid identifiers are of the form `custom-[-a-z0-9]*[a-z0-9]` and must be between 2 and 64 characters in length. The `custom-` prefix is required to avoid name conflicts with Google managed configurations.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'An option to validate, but not actually execute, a request, and provide the same response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for CreateInstanceConfigRequest.' })

export type CreateInstanceConfigRequest = z.infer<typeof CreateInstanceConfigRequestSchema>

export const FreeInstanceMetadataSchema = z
  .object({
    expireBehavior: z
      .enum(['EXPIRE_BEHAVIOR_UNSPECIFIED', 'FREE_TO_PROVISIONED', 'REMOVE_AFTER_GRACE_PERIOD'])
      .meta({
        description:
          'Specifies the expiration behavior of a free instance. The default of ExpireBehavior is `REMOVE_AFTER_GRACE_PERIOD`. This can be modified during or after creation, and before expiration.',
      })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp after which the instance will either be upgraded or scheduled for deletion after a grace period. ExpireBehavior is used to choose between upgrading or scheduling the free instance for deletion. This timestamp is set during the creation of a free instance.',
        readOnly: true,
      })
      .exactOptional(),
    upgradeTime: z
      .string()
      .meta({
        description:
          'Output only. If present, the timestamp at which the free instance was upgraded to a provisioned instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Free instance specific metadata that is kept even after an instance has been upgraded for tracking purposes.',
  })

export type FreeInstanceMetadata = z.infer<typeof FreeInstanceMetadataSchema>

export const InstanceSchema = z
  .object({
    config: z
      .string()
      .meta({
        description:
          "Required. The name of the instance's configuration. Values are of the form `projects//instanceConfigs/`. See also InstanceConfig and ListInstanceConfigs.",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the instance was created.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Required. The descriptive name for this instance as it appears in UIs. Must be unique per project and between 4 and 30 characters in length.',
      })
      .exactOptional(),
    endpointUris: z
      .array(z.string())
      .meta({ description: 'Deprecated. This field is not populated.' })
      .exactOptional(),
    freeInstanceMetadata: FreeInstanceMetadataSchema.meta({
      description: 'Free instance metadata. Only populated for free instances.',
    }).exactOptional(),
    instanceType: z
      .enum(['INSTANCE_TYPE_UNSPECIFIED', 'PROVISIONED', 'FREE_INSTANCE'])
      .meta({ description: 'The `InstanceType` of the current instance.' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. And so you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. A unique identifier for the instance, which cannot be changed after the instance is created. Values are of the form `projects//instances/a-z*[a-z0-9]`. The final segment of the name must be between 2 and 64 characters in length.',
      })
      .exactOptional(),
    nodeCount: z
      .int32()
      .meta({
        description:
          'The number of nodes allocated to this instance. At most one of either node_count or processing_units should be present in the message. Users can set the node_count field to specify the target number of nodes allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
      })
      .exactOptional(),
    processingUnits: z
      .int32()
      .meta({
        description:
          'The number of processing units allocated to this instance. At most one of processing_units or node_count should be present in the message. Users can set the processing_units field to specify the target number of processing units allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY'])
      .meta({
        description:
          'Output only. The current instance state. For CreateInstance, the state must be either omitted or set to `CREATING`. For UpdateInstance, the state must be either omitted or set to `READY`.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the instance was most recently updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'An isolated set of Cloud Spanner resources on which databases can be hosted.',
  })

export type Instance = z.infer<typeof InstanceSchema>

export const CreateInstanceMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'The time at which this operation failed or was completed successfully.',
      })
      .exactOptional(),
    instance: InstanceSchema.meta({ description: 'The instance being created.' }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the CreateInstance request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by CreateInstance.' })

export type CreateInstanceMetadata = z.infer<typeof CreateInstanceMetadataSchema>

export const CreateInstanceRequestSchema = z
  .object({
    instance: InstanceSchema.meta({
      description:
        'Required. The instance to create. The name may be omitted, but if specified must be `/instances/`.',
    }).exactOptional(),
    instanceId: z
      .string()
      .meta({
        description:
          'Required. The ID of the instance to create. Valid identifiers are of the form `a-z*[a-z0-9]` and must be between 2 and 64 characters in length.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for CreateInstance.' })

export type CreateInstanceRequest = z.infer<typeof CreateInstanceRequestSchema>

export const CreateSessionRequestSchema = z
  .object({
    session: SessionSchema.meta({
      description: 'Required. The session to create.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for CreateSession.' })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const RestoreInfoSchema = z
  .object({
    backupInfo: BackupInfoSchema.meta({
      description:
        'Information about the backup used to restore the database. The backup may no longer exist.',
    }).exactOptional(),
    sourceType: z
      .enum(['TYPE_UNSPECIFIED', 'BACKUP'])
      .meta({ description: 'The type of the restore source.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the database restore.' })

export type RestoreInfo = z.infer<typeof RestoreInfoSchema>

export const DatabaseSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description: 'Output only. If exists, the time at which the database creation started.',
        readOnly: true,
      })
      .exactOptional(),
    databaseDialect: z
      .enum(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL'])
      .meta({
        description: 'Output only. The dialect of the Cloud Spanner Database.',
        readOnly: true,
      })
      .exactOptional(),
    defaultLeader: z
      .string()
      .meta({
        description:
          "Output only. The read-write region which contains the database's leader replicas. This is the same as the value of default_leader database option set using DatabaseAdmin.CreateDatabase or DatabaseAdmin.UpdateDatabaseDdl. If not explicitly set, this is empty.",
        readOnly: true,
      })
      .exactOptional(),
    earliestVersionTime: z
      .string()
      .meta({
        description:
          'Output only. Earliest timestamp at which older versions of the data can be read. This value is continuously updated by Cloud Spanner and becomes stale the moment it is queried. If you are using this value to recover data, make sure to account for the time from the moment when the value is queried to the moment when you initiate the recovery.',
        readOnly: true,
      })
      .exactOptional(),
    enableDropProtection: z
      .boolean()
      .meta({
        description:
          'Whether drop protection is enabled for this database. Defaults to false, if not set.',
      })
      .exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description:
        'Output only. For databases that are using customer managed encryption, this field contains the encryption configuration for the database. For databases that are using Google default or other types of encryption, this field is empty.',
      readOnly: true,
    }).exactOptional(),
    encryptionInfo: z
      .array(EncryptionInfoSchema)
      .meta({
        description:
          "Output only. For databases that are using customer managed encryption, this field contains the encryption information for the database, such as all Cloud KMS key versions that are in use. The `encryption_status' field inside of each `EncryptionInfo` is not populated. For databases that are using Google default or other types of encryption, this field is empty. This field is propagated lazily from the backend. There might be a delay from when a key version is being used and when it appears in this field.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The name of the database. Values are of the form `projects//instances//databases/`, where `` is as specified in the `CREATE DATABASE` statement. This name can be passed to other API methods to identify the database.',
      })
      .exactOptional(),
    reconciling: z
      .boolean()
      .meta({
        description:
          'Output only. If true, the database is being updated. If false, there are no ongoing update operations for the database.',
        readOnly: true,
      })
      .exactOptional(),
    restoreInfo: RestoreInfoSchema.meta({
      description:
        'Output only. Applicable only for restored databases. Contains information about the restore source.',
      readOnly: true,
    }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'READY_OPTIMIZING'])
      .meta({ description: 'Output only. The current database state.', readOnly: true })
      .exactOptional(),
    versionRetentionPeriod: z
      .string()
      .meta({
        description:
          'Output only. The period in which Cloud Spanner retains all versions of data for the database. This is the same as the value of version_retention_period database option set using UpdateDatabaseDdl. Defaults to 1 hour, if not set.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud Spanner database.' })

export type Database = z.infer<typeof DatabaseSchema>

export const DatabaseRoleSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The name of the database role. Values are of the form `projects//instances//databases//databaseRoles/` where `` is as specified in the `CREATE ROLE` DDL statement.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud Spanner database role.' })

export type DatabaseRole = z.infer<typeof DatabaseRoleSchema>

export const DerivedMetricSchema = z
  .object({
    denominator: LocalizedStringSchema.meta({
      description: 'The name of the denominator metric. e.g. "rows".',
    }).exactOptional(),
    numerator: LocalizedStringSchema.meta({
      description: 'The name of the numerator metric. e.g. "latency".',
    }).exactOptional(),
  })
  .meta({ description: 'A message representing a derived metric.' })

export type DerivedMetric = z.infer<typeof DerivedMetricSchema>

export const DiagnosticMessageSchema = z
  .object({
    info: LocalizedStringSchema.meta({
      description: 'Information about this diagnostic information.',
    }).exactOptional(),
    metric: LocalizedStringSchema.meta({ description: 'The metric.' }).exactOptional(),
    metricSpecific: z
      .boolean()
      .meta({
        description:
          'Whether this message is specific only for the current metric. By default Diagnostics are shown for all metrics, regardless which metric is the currently selected metric in the UI. However occasionally a metric will generate so many messages that the resulting visual clutter becomes overwhelming. In this case setting this to true, will show the diagnostic messages for that metric only if it is the currently selected metric.',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR', 'FATAL'])
      .meta({ description: 'The severity of the diagnostic message.' })
      .exactOptional(),
    shortMessage: LocalizedStringSchema.meta({ description: 'The short message.' }).exactOptional(),
  })
  .meta({ description: 'A message representing the key visualizer diagnostic messages.' })

export type DiagnosticMessage = z.infer<typeof DiagnosticMessageSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

type TypeType = {
  arrayElementType?: TypeType
  code?:
    | 'TYPE_CODE_UNSPECIFIED'
    | 'BOOL'
    | 'INT64'
    | 'FLOAT64'
    | 'TIMESTAMP'
    | 'DATE'
    | 'STRING'
    | 'BYTES'
    | 'ARRAY'
    | 'STRUCT'
    | 'NUMERIC'
    | 'JSON'
    | 'PROTO'
    | 'ENUM'
  protoTypeFqn?: string
  structType?: z.infer<typeof StructTypeSchema>
  typeAnnotation?: 'TYPE_ANNOTATION_CODE_UNSPECIFIED' | 'PG_NUMERIC' | 'PG_JSONB'
}

export const TypeSchema: z.ZodType<TypeType> = z
  .object({
    arrayElementType: z
      .lazy(() => TypeSchema)
      .meta({
        description:
          'If code == ARRAY, then `array_element_type` is the type of the array elements.',
      })
      .exactOptional(),
    code: z
      .enum([
        'TYPE_CODE_UNSPECIFIED',
        'BOOL',
        'INT64',
        'FLOAT64',
        'TIMESTAMP',
        'DATE',
        'STRING',
        'BYTES',
        'ARRAY',
        'STRUCT',
        'NUMERIC',
        'JSON',
        'PROTO',
        'ENUM',
      ])
      .meta({ description: 'Required. The TypeCode for this type.' })
      .exactOptional(),
    protoTypeFqn: z
      .string()
      .meta({
        description:
          'If code == PROTO or code == ENUM, then `proto_type_fqn` is the fully qualified name of the proto type representing the proto/enum definition.',
      })
      .exactOptional(),
    structType: z
      .lazy(() => StructTypeSchema)
      .meta({
        description:
          "If code == STRUCT, then `struct_type` provides type information for the struct's fields.",
      })
      .exactOptional(),
    typeAnnotation: z
      .enum(['TYPE_ANNOTATION_CODE_UNSPECIFIED', 'PG_NUMERIC', 'PG_JSONB'])
      .meta({
        description:
          "The TypeAnnotationCode that disambiguates SQL type that Spanner will use to represent values of this type during query processing. This is necessary for some type codes because a single TypeCode can be mapped to different SQL types depending on the SQL dialect. type_annotation typically is not needed to process the content of a value (it doesn't affect serialization) and clients can ignore it on the read path.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`Type` indicates the type of a Cloud Spanner value, as might be stored in a table cell or returned from an SQL query.',
  })

export type Type = z.infer<typeof TypeSchema>

type StructTypeType = { fields?: z.infer<typeof FieldSchema>[] }

export const StructTypeSchema: z.ZodType<StructTypeType> = z
  .object({
    fields: z
      .array(z.lazy(() => FieldSchema))
      .meta({
        description:
          'The list of fields that make up this struct. Order is significant, because values of this struct type are represented as lists, where the order of field values matches the order of fields in the StructType. In turn, the order of fields matches the order of columns in a read request, or the order of fields in the `SELECT` clause of a query.',
      })
      .exactOptional(),
  })
  .meta({ description: '`StructType` defines the fields of a STRUCT type.' })

export type StructType = z.infer<typeof StructTypeSchema>

type FieldType = { name?: string; type?: z.infer<typeof TypeSchema> }

export const FieldSchema: z.ZodType<FieldType> = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the field. For reads, this is the column name. For SQL queries, it is the column alias (e.g., `"Word"` in the query `"SELECT \'hello\' AS Word"`), or the column name (e.g., `"ColName"` in the query `"SELECT ColName FROM Table"`). Some columns might have an empty name (e.g., `"SELECT UPPER(ColName)"`). Note that a query result can contain multiple fields with the same name.',
      })
      .exactOptional(),
    type: z
      .lazy(() => TypeSchema)
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
  })
  .meta({ description: 'Message representing a single field of a struct.' })

export type Field = z.infer<typeof FieldSchema>

export const StatementSchema = z
  .object({
    paramTypes: z
      .record(z.string(), TypeSchema)
      .meta({
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameter names and values that bind to placeholders in the DML string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      })
      .exactOptional(),
    sql: z.string().meta({ description: 'Required. The DML string.' }).exactOptional(),
  })
  .meta({ description: 'A single DML statement.' })

export type Statement = z.infer<typeof StatementSchema>

export const TransactionSelectorSchema = z
  .object({
    begin: TransactionOptionsSchema.meta({
      description:
        'Begin a new transaction and execute this read or SQL query in it. The transaction ID of the new transaction is returned in ResultSetMetadata.transaction, which is a Transaction.',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Execute the read or SQL query in a previously-started transaction.' })
      .exactOptional(),
    singleUse: TransactionOptionsSchema.meta({
      description:
        'Execute the read or SQL query in a temporary transaction. This is the most efficient way to execute a transaction that consists of a single SQL query.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.',
  })

export type TransactionSelector = z.infer<typeof TransactionSelectorSchema>

export const ExecuteBatchDmlRequestSchema = z
  .object({
    requestOptions: RequestOptionsSchema.meta({
      description: 'Common options for this request.',
    }).exactOptional(),
    seqno: z
      .string()
      .meta({
        description:
          'Required. A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution.',
      })
      .exactOptional(),
    statements: z
      .array(StatementSchema)
      .meta({
        description:
          'Required. The list of statements to execute in this batch. Statements are executed serially, such that the effects of statement `i` are visible to statement `i+1`. Each statement must be a DML statement. Execution stops at the first failed statement; the remaining statements are not executed. Callers must provide at least one statement.',
      })
      .exactOptional(),
    transaction: TransactionSelectorSchema.meta({
      description:
        'Required. The transaction to use. Must be a read-write transaction. To protect against replays, single-use transactions are not supported. The caller must either supply an existing transaction ID or begin a new transaction.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for ExecuteBatchDml.' })

export type ExecuteBatchDmlRequest = z.infer<typeof ExecuteBatchDmlRequestSchema>

export const TransactionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          '`id` may be used to identify the transaction in subsequent Read, ExecuteSql, Commit, or Rollback calls. Single-use read-only transactions do not have IDs, because single-use transactions do not support multiple requests.',
      })
      .exactOptional(),
    readTimestamp: z
      .string()
      .meta({
        description:
          'For snapshot read-only transactions, the read timestamp chosen for the transaction. Not returned by default: see TransactionOptions.ReadOnly.return_read_timestamp. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A transaction.' })

export type Transaction = z.infer<typeof TransactionSchema>

export const ResultSetMetadataSchema = z
  .object({
    rowType: StructTypeSchema.meta({
      description:
        'Indicates the field names and types for the rows in the result set. For example, a SQL query like `"SELECT UserId, UserName FROM Users"` could return a `row_type` value like: "fields": [ { "name": "UserId", "type": { "code": "INT64" } }, { "name": "UserName", "type": { "code": "STRING" } }, ]',
    }).exactOptional(),
    transaction: TransactionSchema.meta({
      description:
        'If the read or SQL query began a transaction as a side-effect, the information about the new transaction is yielded here.',
    }).exactOptional(),
    undeclaredParameters: StructTypeSchema.meta({
      description:
        'A SQL query can be parameterized. In PLAN mode, these parameters can be undeclared. This indicates the field names and types for those undeclared parameters in the SQL query. For example, a SQL query like `"SELECT * FROM Users where UserId = @userId and UserName = @userName "` could return a `undeclared_parameters` value like: "fields": [ { "name": "UserId", "type": { "code": "INT64" } }, { "name": "UserName", "type": { "code": "STRING" } }, ]',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata about a ResultSet or PartialResultSet.' })

export type ResultSetMetadata = z.infer<typeof ResultSetMetadataSchema>

export const ShortRepresentationSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string representation of the expression subtree rooted at this node.',
      })
      .exactOptional(),
    subqueries: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A mapping of (subquery variable name) -> (subquery node id) for cases where the `description` string of this node references a `SCALAR` subquery contained in the expression subtree rooted at this node. The referenced `SCALAR` subquery may not necessarily be a direct child of this node.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Condensed representation of a node and its subtree. Only present for `SCALAR` PlanNode(s).',
  })

export type ShortRepresentation = z.infer<typeof ShortRepresentationSchema>

export const PlanNodeSchema = z
  .object({
    childLinks: z
      .array(ChildLinkSchema)
      .meta({ description: 'List of child node `index`es and their relationship to this parent.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The display name for the node.' }).exactOptional(),
    executionStats: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The execution statistics associated with the node, contained in a group of key-value pairs. Only present if the plan was returned as a result of a profile query. For example, number of executions, number of rows/time per execution etc.',
      })
      .exactOptional(),
    index: z.int32().meta({ description: "The `PlanNode`'s index in node list." }).exactOptional(),
    kind: z
      .enum(['KIND_UNSPECIFIED', 'RELATIONAL', 'SCALAR'])
      .meta({
        description:
          'Used to determine the type of node. May be needed for visualizing different kinds of nodes differently. For example, If the node is a SCALAR node, it will have a condensed representation which can be used to directly embed a description of the node in its parent.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Attributes relevant to the node contained in a group of key-value pairs. For example, a Parameter Reference node could have the following information in its metadata: { "parameter_reference": "param1", "parameter_type": "array" }',
      })
      .exactOptional(),
    shortRepresentation: ShortRepresentationSchema.meta({
      description: 'Condensed representation for SCALAR nodes.',
    }).exactOptional(),
  })
  .meta({ description: 'Node information for nodes appearing in a QueryPlan.plan_nodes.' })

export type PlanNode = z.infer<typeof PlanNodeSchema>

export const QueryPlanSchema = z
  .object({
    planNodes: z
      .array(PlanNodeSchema)
      .meta({
        description:
          "The nodes in the query plan. Plan nodes are returned in pre-order starting with the plan root. Each PlanNode's `id` corresponds to its index in `plan_nodes`.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains an ordered list of nodes appearing in the query plan.' })

export type QueryPlan = z.infer<typeof QueryPlanSchema>

export const ResultSetStatsSchema = z
  .object({
    queryPlan: QueryPlanSchema.meta({
      description: 'QueryPlan for the query associated with this result.',
    }).exactOptional(),
    queryStats: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Aggregated statistics from the execution of the query. Only present when the query is profiled. For example, a query could return the statistics as follows: { "rows_returned": "3", "elapsed_time": "1.22 secs", "cpu_time": "1.19 secs" }',
      })
      .exactOptional(),
    rowCountExact: z
      .string()
      .meta({ description: 'Standard DML returns an exact count of rows that were modified.' })
      .exactOptional(),
    rowCountLowerBound: z
      .string()
      .meta({
        description:
          'Partitioned DML does not offer exactly-once semantics, so it returns a lower bound of the rows modified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional statistics about a ResultSet or PartialResultSet.' })

export type ResultSetStats = z.infer<typeof ResultSetStatsSchema>

export const ResultSetSchema = z
  .object({
    metadata: ResultSetMetadataSchema.meta({
      description: 'Metadata about the result set, such as row type information.',
    }).exactOptional(),
    rows: z
      .array(z.array(z.any()))
      .meta({
        description:
          'Each element in `rows` is a row whose format is defined by metadata.row_type. The ith element in each row matches the ith field in metadata.row_type. Elements are encoded based on type as described here.',
      })
      .exactOptional(),
    stats: ResultSetStatsSchema.meta({
      description:
        'Query plan and execution statistics for the SQL statement that produced this result set. These can be requested by setting ExecuteSqlRequest.query_mode. DML statements always produce stats containing the number of rows modified, unless executed using the ExecuteSqlRequest.QueryMode.PLAN ExecuteSqlRequest.query_mode. Other fields may or may not be populated, based on the ExecuteSqlRequest.query_mode.',
    }).exactOptional(),
  })
  .meta({ description: 'Results from Read or ExecuteSql.' })

export type ResultSet = z.infer<typeof ResultSetSchema>

export const ExecuteBatchDmlResponseSchema = z
  .object({
    resultSets: z
      .array(ResultSetSchema)
      .meta({
        description:
          'One ResultSet for each statement in the request that ran successfully, in the same order as the statements in the request. Each ResultSet does not contain any rows. The ResultSetStats in each ResultSet contain the number of rows modified by the statement. Only the first ResultSet in the response contains valid ResultSetMetadata.',
      })
      .exactOptional(),
    status: StatusSchema.meta({
      description:
        'If all DML statements are executed successfully, the status is `OK`. Otherwise, the error status of the first failed statement.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The response for ExecuteBatchDml. Contains a list of ResultSet messages, one for each DML statement that has successfully executed, in the same order as the statements in the request. If a statement fails, the status in the response body identifies the cause of the failure. To check for DML statements that failed, use the following approach: 1. Check the status in the response message. The google.rpc.Code enum value `OK` indicates that all statements were executed successfully. 2. If the status was not `OK`, check the number of result sets in the response. If the response contains `N` ResultSet messages, then statement `N+1` in the request failed. Example 1: * Request: 5 DML statements, all executed successfully. * Response: 5 ResultSet messages, with the status `OK`. Example 2: * Request: 5 DML statements. The third statement has a syntax error. * Response: 2 ResultSet messages, and a syntax error (`INVALID_ARGUMENT`) status. The number of ResultSet messages indicates that the third statement failed, and the fourth and fifth statements were not executed.',
  })

export type ExecuteBatchDmlResponse = z.infer<typeof ExecuteBatchDmlResponseSchema>

export const QueryOptionsSchema = z
  .object({
    optimizerStatisticsPackage: z
      .string()
      .meta({
        description:
          'An option to control the selection of optimizer statistics package. This parameter allows individual queries to use a different query optimizer statistics package. Specifying `latest` as a value instructs Cloud Spanner to use the latest generated statistics package. If not specified, Cloud Spanner uses the statistics package set at the database level options, or the latest package if the database option is not set. The statistics package requested by the query has to be exempt from garbage collection. This can be achieved with the following DDL statement: ``` ALTER STATISTICS SET OPTIONS (allow_gc=false) ``` The list of available statistics packages can be queried from `INFORMATION_SCHEMA.SPANNER_STATISTICS`. Executing a SQL statement with an invalid optimizer statistics package or with a statistics package that allows garbage collection fails with an `INVALID_ARGUMENT` error.',
      })
      .exactOptional(),
    optimizerVersion: z
      .string()
      .meta({
        description:
          'An option to control the selection of optimizer version. This parameter allows individual queries to pick different query optimizer versions. Specifying `latest` as a value instructs Cloud Spanner to use the latest supported query optimizer version. If not specified, Cloud Spanner uses the optimizer version set at the database level options. Any other positive integer (from the list of supported optimizer versions) overrides the default optimizer version for query execution. The list of supported optimizer versions can be queried from SPANNER_SYS.SUPPORTED_OPTIMIZER_VERSIONS. Executing a SQL statement with an invalid optimizer version fails with an `INVALID_ARGUMENT` error. See https://cloud.google.com/spanner/docs/query-optimizer/manage-query-optimizer for more information on managing the query optimizer. The `optimizer_version` statement hint has precedence over this setting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Query optimizer configuration.' })

export type QueryOptions = z.infer<typeof QueryOptionsSchema>

export const ExecuteSqlRequestSchema = z
  .object({
    dataBoostEnabled: z
      .boolean()
      .meta({
        description:
          'If this is for a partitioned query and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
      })
      .exactOptional(),
    paramTypes: z
      .record(z.string(), TypeSchema)
      .meta({
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names must conform to the naming requirements of identifiers as specified at https://cloud.google.com/spanner/docs/lexical#identifiers. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      })
      .exactOptional(),
    partitionToken: z
      .string()
      .meta({
        description:
          'If present, results will be restricted to the specified partition previously created using PartitionQuery(). There must be an exact match for the values of fields common to this message and the PartitionQueryRequest message used to create this partition_token.',
      })
      .exactOptional(),
    queryMode: z
      .enum(['NORMAL', 'PLAN', 'PROFILE'])
      .meta({
        description:
          'Used to control the amount of debugging information returned in ResultSetStats. If partition_token is set, query_mode can only be set to QueryMode.NORMAL.',
      })
      .exactOptional(),
    queryOptions: QueryOptionsSchema.meta({
      description: 'Query optimizer configuration to use for the given query.',
    }).exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description: 'Common options for this request.',
    }).exactOptional(),
    resumeToken: z
      .string()
      .meta({
        description:
          'If this request is resuming a previously interrupted SQL statement execution, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new SQL statement execution to resume where the last one left off. The rest of the request parameters must exactly match the request that yielded this token.',
      })
      .exactOptional(),
    seqno: z
      .string()
      .meta({
        description:
          'A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution. Required for DML statements. Ignored for queries.',
      })
      .exactOptional(),
    sql: z.string().meta({ description: 'Required. The SQL string.' }).exactOptional(),
    transaction: TransactionSelectorSchema.meta({
      description:
        'The transaction to use. For queries, if none is provided, the default is a temporary read-only transaction with strong concurrency. Standard DML statements require a read-write transaction. To protect against replays, single-use transactions are not supported. The caller must either supply an existing transaction ID or begin a new transaction. Partitioned DML requires an existing Partitioned DML transaction ID.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for ExecuteSql and ExecuteStreamingSql.' })

export type ExecuteSqlRequest = z.infer<typeof ExecuteSqlRequestSchema>

export const GetDatabaseDdlResponseSchema = z
  .object({
    protoDescriptors: z
      .string()
      .meta({
        description:
          'Proto descriptors stored in the database. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      })
      .exactOptional(),
    statements: z
      .array(z.string())
      .meta({
        description:
          'A list of formatted DDL statements defining the schema of the database specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for GetDatabaseDdl.' })

export type GetDatabaseDdlResponse = z.infer<typeof GetDatabaseDdlResponseSchema>

export const GetPolicyOptionsSchema = z
  .object({
    requestedPolicyVersion: z
      .int32()
      .meta({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encapsulates settings provided to GetIamPolicy.' })

export type GetPolicyOptions = z.infer<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = z
  .object({
    options: GetPolicyOptionsSchema.meta({
      description:
        'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `GetIamPolicy` method.' })

export type GetIamPolicyRequest = z.infer<typeof GetIamPolicyRequestSchema>

export const IndexedHotKeySchema = z
  .object({
    sparseHotKeys: z
      .record(z.string(), z.int32())
      .meta({
        description:
          'A (sparse) mapping from key bucket index to the index of the specific hot row key for that key bucket. The index of the hot row key can be translated to the actual row key via the ScanData.VisualizationData.indexed_keys repeated field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a (sparse) collection of hot keys for specific key buckets.',
  })

export type IndexedHotKey = z.infer<typeof IndexedHotKeySchema>

export const KeyRangeInfoSchema = z
  .object({
    contextValues: z
      .array(ContextValueSchema)
      .meta({ description: 'The list of context values for this key range.' })
      .exactOptional(),
    endKeyIndex: z
      .int32()
      .meta({ description: 'The index of the end key in indexed_keys.' })
      .exactOptional(),
    info: LocalizedStringSchema.meta({
      description: 'Information about this key range, for all metrics.',
    }).exactOptional(),
    keysCount: z
      .string()
      .meta({ description: 'The number of keys this range covers.' })
      .exactOptional(),
    metric: LocalizedStringSchema.meta({
      description: 'The name of the metric. e.g. "latency".',
    }).exactOptional(),
    startKeyIndex: z
      .int32()
      .meta({ description: 'The index of the start key in indexed_keys.' })
      .exactOptional(),
    timeOffset: z
      .string()
      .meta({
        description: 'The time offset. This is the time since the start of the time interval.',
      })
      .exactOptional(),
    unit: LocalizedStringSchema.meta({
      description:
        'The unit of the metric. This is an unstructured field and will be mapped as is to the user.',
    }).exactOptional(),
    value: z.float32().meta({ description: 'The value of the metric.' }).exactOptional(),
  })
  .meta({ description: 'A message representing information for a key range (possibly one key).' })

export type KeyRangeInfo = z.infer<typeof KeyRangeInfoSchema>

export const KeyRangeInfosSchema = z
  .object({
    infos: z
      .array(KeyRangeInfoSchema)
      .meta({ description: 'The list individual KeyRangeInfos.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({
        description:
          'The total size of the list of all KeyRangeInfos. This may be larger than the number of repeated messages above. If that is the case, this number may be used to determine how many are not being shown.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A message representing a list of specific information for multiple key ranges.',
  })

export type KeyRangeInfos = z.infer<typeof KeyRangeInfosSchema>

export const IndexedKeyRangeInfosSchema = z
  .object({
    keyRangeInfos: z
      .record(z.string(), KeyRangeInfosSchema)
      .meta({
        description:
          'A (sparse) mapping from key bucket index to the KeyRangeInfos for that key bucket.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a (sparse) collection of KeyRangeInfos for specific key buckets.',
  })

export type IndexedKeyRangeInfos = z.infer<typeof IndexedKeyRangeInfosSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListBackupOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListBackupOperations call to fetch more of the matching metadata.',
      })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description:
          "The list of matching backup long-running operations. Each operation's name will be prefixed by the backup's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that are pending or have completed/failed/canceled within the last 7 days. Operations returned are ordered by `operation.metadata.value.progress.start_time` in descending order starting from the most recently started operation.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListBackupOperations.' })

export type ListBackupOperationsResponse = z.infer<typeof ListBackupOperationsResponseSchema>

export const ListBackupsResponseSchema = z
  .object({
    backups: z
      .array(BackupSchema)
      .meta({
        description:
          'The list of matching backups. Backups returned are ordered by `create_time` in descending order, starting from the most recent `create_time`.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListBackups.' })

export type ListBackupsResponse = z.infer<typeof ListBackupsResponseSchema>

export const ListDatabaseOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabaseOperations call to fetch more of the matching metadata.',
      })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description:
          "The list of matching database long-running operations. Each operation's name will be prefixed by the database's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListDatabaseOperations.' })

export type ListDatabaseOperationsResponse = z.infer<typeof ListDatabaseOperationsResponseSchema>

export const ListDatabaseRolesResponseSchema = z
  .object({
    databaseRoles: z
      .array(DatabaseRoleSchema)
      .meta({ description: 'Database roles that matched the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabaseRoles call to fetch more of the matching roles.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListDatabaseRoles.' })

export type ListDatabaseRolesResponse = z.infer<typeof ListDatabaseRolesResponseSchema>

export const ListDatabasesResponseSchema = z
  .object({
    databases: z
      .array(DatabaseSchema)
      .meta({ description: 'Databases that matched the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabases call to fetch more of the matching databases.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListDatabases.' })

export type ListDatabasesResponse = z.infer<typeof ListDatabasesResponseSchema>

export const ListInstanceConfigOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListInstanceConfigOperations call to fetch more of the matching metadata.',
      })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description:
          "The list of matching instance config long-running operations. Each operation's name will be prefixed by the instance config's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListInstanceConfigOperations.' })

export type ListInstanceConfigOperationsResponse = z.infer<
  typeof ListInstanceConfigOperationsResponseSchema
>

export const ListInstanceConfigsResponseSchema = z
  .object({
    instanceConfigs: z
      .array(InstanceConfigSchema)
      .meta({ description: 'The list of requested instance configurations.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListInstanceConfigs call to fetch more of the matching instance configurations.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListInstanceConfigs.' })

export type ListInstanceConfigsResponse = z.infer<typeof ListInstanceConfigsResponseSchema>

export const ListInstancesResponseSchema = z
  .object({
    instances: z
      .array(InstanceSchema)
      .meta({ description: 'The list of requested instances.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListInstances call to fetch more of the matching instances.',
      })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({
        description:
          'The list of unreachable instances. It includes the names of instances whose metadata could not be retrieved within instance_deadline.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListInstances.' })

export type ListInstancesResponse = z.infer<typeof ListInstancesResponseSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const MetricMatrixRowSchema = z
  .object({
    cols: z.array(z.float32()).meta({ description: 'The columns of the row.' }).exactOptional(),
  })
  .meta({ description: 'A message representing a row of a matrix of floats.' })

export type MetricMatrixRow = z.infer<typeof MetricMatrixRowSchema>

export const MetricMatrixSchema = z
  .object({
    rows: z
      .array(MetricMatrixRowSchema)
      .meta({ description: 'The rows of the matrix.' })
      .exactOptional(),
  })
  .meta({ description: 'A message representing a matrix of floats.' })

export type MetricMatrix = z.infer<typeof MetricMatrixSchema>

export const MetricSchema = z
  .object({
    aggregation: z
      .enum(['AGGREGATION_UNSPECIFIED', 'MAX', 'SUM'])
      .meta({ description: 'The aggregation function used to aggregate each key bucket' })
      .exactOptional(),
    category: LocalizedStringSchema.meta({
      description: 'The category of the metric, e.g. "Activity", "Alerts", "Reads", etc.',
    }).exactOptional(),
    derived: DerivedMetricSchema.meta({
      description: 'The references to numerator and denominator metrics for a derived metric.',
    }).exactOptional(),
    displayLabel: LocalizedStringSchema.meta({
      description: 'The displayed label of the metric.',
    }).exactOptional(),
    hasNonzeroData: z
      .boolean()
      .meta({ description: 'Whether the metric has any non-zero data.' })
      .exactOptional(),
    hotValue: z
      .float32()
      .meta({
        description:
          'The value that is considered hot for the metric. On a per metric basis hotness signals high utilization and something that might potentially be a cause for concern by the end user. hot_value is used to calibrate and scale visual color scales.',
      })
      .exactOptional(),
    indexedHotKeys: z
      .record(z.string(), IndexedHotKeySchema)
      .meta({
        description:
          'The (sparse) mapping from time index to an IndexedHotKey message, representing those time intervals for which there are hot keys.',
      })
      .exactOptional(),
    indexedKeyRangeInfos: z
      .record(z.string(), IndexedKeyRangeInfosSchema)
      .meta({
        description:
          'The (sparse) mapping from time interval index to an IndexedKeyRangeInfos message, representing those time intervals for which there are informational messages concerning key ranges.',
      })
      .exactOptional(),
    info: LocalizedStringSchema.meta({
      description: 'Information about the metric.',
    }).exactOptional(),
    matrix: MetricMatrixSchema.meta({
      description: 'The data for the metric as a matrix.',
    }).exactOptional(),
    unit: LocalizedStringSchema.meta({ description: 'The unit of the metric.' }).exactOptional(),
    visible: z
      .boolean()
      .meta({ description: 'Whether the metric is visible to the end user.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing the actual monitoring data, values for each key bucket over time, of a metric.',
  })

export type Metric = z.infer<typeof MetricSchema>

export const PrefixNodeSchema = z
  .object({
    dataSourceNode: z
      .boolean()
      .meta({ description: 'Whether this corresponds to a data_source name.' })
      .exactOptional(),
    depth: z.int32().meta({ description: 'The depth in the prefix hierarchy.' }).exactOptional(),
    endIndex: z
      .int32()
      .meta({ description: 'The index of the end key bucket of the range that this node spans.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({ description: 'The index of the start key bucket of the range that this node spans.' })
      .exactOptional(),
    word: z
      .string()
      .meta({ description: 'The string represented by the prefix node.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A message representing a key prefix node in the key prefix hierarchy. for eg. Bigtable keyspaces are lexicographically ordered mappings of keys to values. Keys often have a shared prefix structure where users use the keys to organize data. Eg ///employee In this case Keysight will possibly use one node for a company and reuse it for all employees that fall under the company. Doing so improves legibility in the UI.',
  })

export type PrefixNode = z.infer<typeof PrefixNodeSchema>

export const VisualizationDataSchema = z.object({
  dataSourceEndToken: z
    .string()
    .meta({ description: 'The token signifying the end of a data_source.' })
    .exactOptional(),
  dataSourceSeparatorToken: z
    .string()
    .meta({
      description:
        'The token delimiting a datasource name from the rest of a key in a data_source.',
    })
    .exactOptional(),
  diagnosticMessages: z
    .array(DiagnosticMessageSchema)
    .meta({ description: 'The list of messages (info, alerts, ...)' })
    .exactOptional(),
  endKeyStrings: z
    .array(z.string())
    .meta({
      description:
        'We discretize the entire keyspace into buckets. Assuming each bucket has an inclusive keyrange and covers keys from k(i) ... k(n). In this case k(n) would be an end key for a given range. end_key_string is the collection of all such end keys',
    })
    .exactOptional(),
  hasPii: z.boolean().meta({ description: 'Whether this scan contains PII.' }).exactOptional(),
  indexedKeys: z
    .array(z.string())
    .meta({
      description:
        'Keys of key ranges that contribute significantly to a given metric Can be thought of as heavy hitters.',
    })
    .exactOptional(),
  keySeparator: z
    .string()
    .meta({ description: 'The token delimiting the key prefixes.' })
    .exactOptional(),
  keyUnit: z
    .enum(['KEY_UNIT_UNSPECIFIED', 'KEY', 'CHUNK'])
    .meta({ description: "The unit for the key: e.g. 'key' or 'chunk'." })
    .exactOptional(),
  metrics: z
    .array(MetricSchema)
    .meta({ description: 'The list of data objects for each metric.' })
    .exactOptional(),
  prefixNodes: z
    .array(PrefixNodeSchema)
    .meta({
      description: 'The list of extracted key prefix nodes used in the key prefix hierarchy.',
    })
    .exactOptional(),
})

export type VisualizationData = z.infer<typeof VisualizationDataSchema>

export const ScanDataSchema = z
  .object({
    data: VisualizationDataSchema.meta({
      description:
        'Cloud Key Visualizer scan data. The range of time this information covers is captured via the above time range fields. Note, this field is not available to the ListScans method.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The upper bound for when the contained data is defined.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'A range of time (inclusive) for when the contained data is defined. The lower bound for when the contained data is defined.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ScanData contains Cloud Key Visualizer scan data used by the caller to construct a visualization.',
  })

export type ScanData = z.infer<typeof ScanDataSchema>

export const ScanSchema = z
  .object({
    details: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'Additional information provided by the implementer.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The upper bound for when the scan is defined.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the scan, specific to the Database service implementing this interface.',
      })
      .exactOptional(),
    scanData: ScanDataSchema.meta({
      description:
        'Output only. Cloud Key Visualizer scan data. Note, this field is not available to the ListScans method.',
      readOnly: true,
    }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'A range of time (inclusive) for when the scan is defined. The lower bound for when the scan is defined.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Scan is a structure which describes Cloud Key Visualizer scan information.',
  })

export type Scan = z.infer<typeof ScanSchema>

export const ListScansResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    scans: z
      .array(ScanSchema)
      .meta({ description: 'Available scans based on the list query parameters.' })
      .exactOptional(),
  })
  .meta({ description: 'Response method from the ListScans method.' })

export type ListScansResponse = z.infer<typeof ListScansResponseSchema>

export const ListSessionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          '`next_page_token` can be sent in a subsequent ListSessions call to fetch more of the matching sessions.',
      })
      .exactOptional(),
    sessions: z
      .array(SessionSchema)
      .meta({ description: 'The list of requested sessions.' })
      .exactOptional(),
  })
  .meta({ description: 'The response for ListSessions.' })

export type ListSessionsResponse = z.infer<typeof ListSessionsResponseSchema>

export const OptimizeRestoredDatabaseMetadataSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the restored database being optimized.' })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the post-restore optimizations.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored database. This long-running operation is automatically created by the system after the successful completion of a database restore, and cannot be cancelled.',
  })

export type OptimizeRestoredDatabaseMetadata = z.infer<
  typeof OptimizeRestoredDatabaseMetadataSchema
>

export const PartialResultSetSchema = z
  .object({
    chunkedValue: z
      .boolean()
      .meta({
        description:
          'If true, then the final value in values is chunked, and must be combined with more values from subsequent `PartialResultSet`s to obtain a complete field value.',
      })
      .exactOptional(),
    metadata: ResultSetMetadataSchema.meta({
      description:
        'Metadata about the result set, such as row type information. Only present in the first response.',
    }).exactOptional(),
    resumeToken: z
      .string()
      .meta({
        description:
          'Streaming calls might be interrupted for a variety of reasons, such as TCP connection loss. If this occurs, the stream of results can be resumed by re-sending the original request and including `resume_token`. Note that executing any other transaction in the same session invalidates the token.',
      })
      .exactOptional(),
    stats: ResultSetStatsSchema.meta({
      description:
        'Query plan and execution statistics for the statement that produced this streaming result set. These can be requested by setting ExecuteSqlRequest.query_mode and are sent only once with the last response in the stream. This field will also be present in the last response for DML statements.',
    }).exactOptional(),
    values: z
      .array(z.any())
      .meta({
        description:
          'A streamed result set consists of a stream of values, which might be split into many `PartialResultSet` messages to accommodate large rows and/or large values. Every N complete values defines a row, where N is equal to the number of entries in metadata.row_type.fields. Most values are encoded based on type as described here. It is possible that the last value in values is "chunked", meaning that the rest of the value is sent in subsequent `PartialResultSet`(s). This is denoted by the chunked_value field. Two or more chunked values can be merged to form a complete value as follows: * `bool/number/null`: cannot be chunked * `string`: concatenate the strings * `list`: concatenate the lists. If the last element in a list is a `string`, `list`, or `object`, merge it with the first element in the next list by applying these rules recursively. * `object`: concatenate the (field name, field value) pairs. If a field name is duplicated, then apply these rules recursively to merge the field values. Some examples of merging: # Strings are concatenated. "foo", "bar" => "foobar" # Lists of non-strings are concatenated. [2, 3], [4] => [2, 3, 4] # Lists are concatenated, but the last and first elements are merged # because they are strings. ["a", "b"], ["c", "d"] => ["a", "bc", "d"] # Lists are concatenated, but the last and first elements are merged # because they are lists. Recursively, the last and first elements # of the inner lists are merged because they are strings. ["a", ["b", "c"]], [["d"], "e"] => ["a", ["b", "cd"], "e"] # Non-overlapping object fields are combined. {"a": "1"}, {"b": "2"} => {"a": "1", "b": 2"} # Overlapping object fields are merged. {"a": "1"}, {"a": "2"} => {"a": "12"} # Examples of merging objects containing lists of strings. {"a": ["1"]}, {"a": ["2"]} => {"a": ["12"]} For a more complete example, suppose a streaming SQL query is yielding a result set whose rows contain a single string field. The following `PartialResultSet`s might be yielded: { "metadata": { ... } "values": ["Hello", "W"] "chunked_value": true "resume_token": "Af65..." } { "values": ["orl"] "chunked_value": true } { "values": ["d"] "resume_token": "Zx1B..." } This sequence of `PartialResultSet`s encodes two rows, one containing the field value `"Hello"`, and a second containing the field value `"World" = "W" + "orl" + "d"`. Not all `PartialResultSet`s contain a `resume_token`. Execution can only be resumed from a previously yielded `resume_token`. For the above sequence of `PartialResultSet`s, resuming the query with `"resume_token": "Af65..."` will yield results from the `PartialResultSet` with value `["orl"]`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Partial results from a streaming read or SQL query. Streaming reads and SQL queries better tolerate large result sets, large rows, and large values, but are a little trickier to consume.',
  })

export type PartialResultSet = z.infer<typeof PartialResultSetSchema>

export const PartitionSchema = z
  .object({
    partitionToken: z
      .string()
      .meta({
        description:
          'This token can be passed to Read, StreamingRead, ExecuteSql, or ExecuteStreamingSql requests to restrict the results to those identified by this partition token.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information returned for each partition returned in a PartitionResponse.' })

export type Partition = z.infer<typeof PartitionSchema>

export const PartitionOptionsSchema = z
  .object({
    maxPartitions: z
      .string()
      .meta({
        description:
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired maximum number of partitions to return. For example, this may be set to the number of workers available. The default for this option is currently 10,000. The maximum value is currently 200,000. This is only a hint. The actual number of partitions returned may be smaller or larger than this maximum count request.',
      })
      .exactOptional(),
    partitionSizeBytes: z
      .string()
      .meta({
        description:
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired data size for each partition generated. The default for this option is currently 1 GiB. This is only a hint. The actual size of each partition may be smaller or larger than this size request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for a PartitionQueryRequest and PartitionReadRequest.' })

export type PartitionOptions = z.infer<typeof PartitionOptionsSchema>

export const PartitionQueryRequestSchema = z
  .object({
    paramTypes: z
      .record(z.string(), TypeSchema)
      .meta({
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL query parameters. See the definition of Type for more information about SQL types.',
      })
      .exactOptional(),
    params: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      })
      .exactOptional(),
    partitionOptions: PartitionOptionsSchema.meta({
      description: 'Additional options that affect how many partitions are created.',
    }).exactOptional(),
    sql: z
      .string()
      .meta({
        description:
          'Required. The query request to generate partitions for. The request will fail if the query is not root partitionable. The query plan of a root partitionable query has a single distributed union operator. A distributed union operator conceptually divides one or more tables into multiple splits, remotely evaluates a subquery independently on each split, and then unions all results. This must not contain DML commands, such as INSERT, UPDATE, or DELETE. Use ExecuteStreamingSql with a PartitionedDml transaction for large, partition-friendly DML operations.',
      })
      .exactOptional(),
    transaction: TransactionSelectorSchema.meta({
      description:
        'Read only snapshot transactions are supported, read/write and single use transactions are not.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for PartitionQuery' })

export type PartitionQueryRequest = z.infer<typeof PartitionQueryRequestSchema>

export const PartitionReadRequestSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({
        description: 'The columns of table to be returned for each row matching this request.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({
        description:
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
      })
      .exactOptional(),
    keySet: KeySetSchema.meta({
      description:
        'Required. `key_set` identifies the rows to be yielded. `key_set` names the primary keys of the rows in table to be yielded, unless index is present. If index is present, then key_set instead names index keys in index. It is not an error for the `key_set` to name rows that do not exist in the database. Read yields nothing for nonexistent rows.',
    }).exactOptional(),
    partitionOptions: PartitionOptionsSchema.meta({
      description: 'Additional options that affect how many partitions are created.',
    }).exactOptional(),
    table: z
      .string()
      .meta({ description: 'Required. The name of the table in the database to be read.' })
      .exactOptional(),
    transaction: TransactionSelectorSchema.meta({
      description:
        'Read only snapshot transactions are supported, read/write and single use transactions are not.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for PartitionRead' })

export type PartitionReadRequest = z.infer<typeof PartitionReadRequestSchema>

export const PartitionResponseSchema = z
  .object({
    partitions: z
      .array(PartitionSchema)
      .meta({ description: 'Partitions created by this request.' })
      .exactOptional(),
    transaction: TransactionSchema.meta({
      description: 'Transaction created by this request.',
    }).exactOptional(),
  })
  .meta({ description: 'The response for PartitionQuery or PartitionRead' })

export type PartitionResponse = z.infer<typeof PartitionResponseSchema>

export const PolicySchema = z
  .object({
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const ReadRequestSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({
        description:
          'Required. The columns of table to be returned for each row matching this request.',
      })
      .exactOptional(),
    dataBoostEnabled: z
      .boolean()
      .meta({
        description:
          'If this is for a partitioned read and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
      })
      .exactOptional(),
    index: z
      .string()
      .meta({
        description:
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
      })
      .exactOptional(),
    keySet: KeySetSchema.meta({
      description:
        'Required. `key_set` identifies the rows to be yielded. `key_set` names the primary keys of the rows in table to be yielded, unless index is present. If index is present, then key_set instead names index keys in index. If the partition_token field is empty, rows are yielded in table primary key order (if index is empty) or index key order (if index is non-empty). If the partition_token field is not empty, rows will be yielded in an unspecified order. It is not an error for the `key_set` to name rows that do not exist in the database. Read yields nothing for nonexistent rows.',
    }).exactOptional(),
    limit: z
      .string()
      .meta({
        description:
          'If greater than zero, only the first `limit` rows are yielded. If `limit` is zero, the default is no limit. A limit cannot be specified if `partition_token` is set.',
      })
      .exactOptional(),
    partitionToken: z
      .string()
      .meta({
        description:
          'If present, results will be restricted to the specified partition previously created using PartitionRead(). There must be an exact match for the values of fields common to this message and the PartitionReadRequest message used to create this partition_token.',
      })
      .exactOptional(),
    requestOptions: RequestOptionsSchema.meta({
      description: 'Common options for this request.',
    }).exactOptional(),
    resumeToken: z
      .string()
      .meta({
        description:
          'If this request is resuming a previously interrupted read, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new read to resume where the last read left off. The rest of the request parameters must exactly match the request that yielded this token.',
      })
      .exactOptional(),
    table: z
      .string()
      .meta({ description: 'Required. The name of the table in the database to be read.' })
      .exactOptional(),
    transaction: TransactionSelectorSchema.meta({
      description:
        'The transaction to use. If none is provided, the default is a temporary read-only transaction with strong concurrency.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for Read and StreamingRead.' })

export type ReadRequest = z.infer<typeof ReadRequestSchema>

export const RestoreDatabaseEncryptionConfigSchema = z
  .object({
    encryptionType: z
      .enum([
        'ENCRYPTION_TYPE_UNSPECIFIED',
        'USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION',
        'GOOGLE_DEFAULT_ENCRYPTION',
        'CUSTOMER_MANAGED_ENCRYPTION',
      ])
      .meta({ description: 'Required. The encryption type of the restored database.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({
        description:
          'Optional. The Cloud KMS key that will be used to encrypt/decrypt the restored database. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Encryption configuration for the restored database.' })

export type RestoreDatabaseEncryptionConfig = z.infer<typeof RestoreDatabaseEncryptionConfigSchema>

export const RestoreDatabaseMetadataSchema = z
  .object({
    backupInfo: BackupInfoSchema.meta({
      description: 'Information about the backup used to restore the database.',
    }).exactOptional(),
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the database being created and restored to.' })
      .exactOptional(),
    optimizeDatabaseOperationName: z
      .string()
      .meta({
        description:
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored database, and remove the dependency on the restore source. The name is of the form `projects//instances//databases//operations/` where the is the name of database being created and restored to. The metadata type of the long-running operation is OptimizeRestoredDatabaseMetadata. This long-running operation will be automatically created by the system after the RestoreDatabase long-running operation completes successfully. This operation will not be created if the restore was not successful.',
      })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the RestoreDatabase operation.',
    }).exactOptional(),
    sourceType: z
      .enum(['TYPE_UNSPECIFIED', 'BACKUP'])
      .meta({ description: 'The type of the restore source.' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata type for the long-running operation returned by RestoreDatabase.',
  })

export type RestoreDatabaseMetadata = z.infer<typeof RestoreDatabaseMetadataSchema>

export const RestoreDatabaseRequestSchema = z
  .object({
    backup: z
      .string()
      .meta({
        description:
          'Name of the backup from which to restore. Values are of the form `projects//instances//backups/`.',
      })
      .exactOptional(),
    databaseId: z
      .string()
      .meta({
        description:
          'Required. The id of the database to create and restore to. This database must not already exist. The `database_id` appended to `parent` forms the full database name of the form `projects//instances//databases/`.',
      })
      .exactOptional(),
    encryptionConfig: RestoreDatabaseEncryptionConfigSchema.meta({
      description:
        'Optional. An encryption configuration describing the encryption type and key resources in Cloud KMS used to encrypt/decrypt the database to restore to. If this field is not specified, the restored database will use the same encryption configuration as the backup by default, namely encryption_type = `USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION`.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for RestoreDatabase.' })

export type RestoreDatabaseRequest = z.infer<typeof RestoreDatabaseRequestSchema>

export const RollbackRequestSchema = z
  .object({
    transactionId: z
      .string()
      .meta({ description: 'Required. The transaction to roll back.' })
      .exactOptional(),
  })
  .meta({ description: 'The request for Rollback.' })

export type RollbackRequest = z.infer<typeof RollbackRequestSchema>

export const SetIamPolicyRequestSchema = z
  .object({
    policy: PolicySchema.meta({
      description:
        'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
    }).exactOptional(),
  })
  .meta({ description: 'Request message for `SetIamPolicy` method.' })

export type SetIamPolicyRequest = z.infer<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description:
          "REQUIRED: The set of permissions to check for 'resource'. Permissions with wildcards (such as '*', 'spanner.*', 'spanner.instances.*') are not allowed.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for `TestIamPermissions` method.' })

export type TestIamPermissionsRequest = z.infer<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `TestIamPermissions` method.' })

export type TestIamPermissionsResponse = z.infer<typeof TestIamPermissionsResponseSchema>

export const UpdateDatabaseDdlMetadataSchema = z
  .object({
    commitTimestamps: z
      .array(z.string())
      .meta({
        description:
          'Reports the commit timestamps of all statements that have succeeded so far, where `commit_timestamps[i]` is the commit timestamp for the statement `statements[i]`.',
      })
      .exactOptional(),
    database: z.string().meta({ description: 'The database being modified.' }).exactOptional(),
    progress: z
      .array(OperationProgressSchema)
      .meta({
        description:
          'The progress of the UpdateDatabaseDdl operations. Currently, only index creation statements will have a continuously updating progress. For non-index creation statements, `progress[i]` will have start time and end time populated with commit timestamp of operation, as well as a progress of 100% once the operation has completed. `progress[i]` is the operation progress for `statements[i]`.',
      })
      .exactOptional(),
    statements: z
      .array(z.string())
      .meta({
        description:
          'For an update this list contains all the statements. For an individual statement, this list contains only that statement.',
      })
      .exactOptional(),
    throttled: z
      .boolean()
      .meta({
        description:
          'Output only. When true, indicates that the operation is throttled e.g. due to resource constraints. When resources become available the operation will resume and this field will be false again.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by UpdateDatabaseDdl.' })

export type UpdateDatabaseDdlMetadata = z.infer<typeof UpdateDatabaseDdlMetadataSchema>

export const UpdateDatabaseDdlRequestSchema = z
  .object({
    operationId: z
      .string()
      .meta({
        description:
          'If empty, the new update request is assigned an automatically-generated operation ID. Otherwise, `operation_id` is used to construct the name of the resulting Operation. Specifying an explicit operation ID simplifies determining whether the statements were executed in the event that the UpdateDatabaseDdl call is replayed, or the return value is otherwise lost: the database and `operation_id` fields can be combined to form the name of the resulting longrunning.Operation: `/operations/`. `operation_id` should be unique within the database, and must be a valid identifier: `a-z*`. Note that automatically-generated operation IDs always begin with an underscore. If the named operation already exists, UpdateDatabaseDdl returns `ALREADY_EXISTS`.',
      })
      .exactOptional(),
    protoDescriptors: z
      .string()
      .meta({
        description:
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      })
      .exactOptional(),
    statements: z
      .array(z.string())
      .meta({ description: 'Required. DDL statements to be applied to the database.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Enqueues the given DDL statements to be applied, in order but not necessarily all at once, to the database schema at some point (or points) in the future. The server checks that the statements are executable (syntactically valid, name tables that exist, etc.) before enqueueing them, but they may still fail upon later execution (e.g., if a statement from another batch of statements is applied first and it conflicts in some way, or if there is some data-related problem like a `NULL` value in a column to which `NOT NULL` would be added). If a statement fails, all subsequent statements in the batch are automatically cancelled. Each batch of statements is assigned a name which can be used with the Operations API to monitor progress. See the operation_id field for more details.',
  })

export type UpdateDatabaseDdlRequest = z.infer<typeof UpdateDatabaseDdlRequestSchema>

export const UpdateDatabaseRequestSchema = z
  .object({
    database: DatabaseSchema.meta({
      description:
        'Required. The database to update. The `name` field of the database is of the form `projects//instances//databases/`.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The list of fields to update. Currently, only `enable_drop_protection` field can be updated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for UpdateDatabase.' })

export type UpdateDatabaseRequest = z.infer<typeof UpdateDatabaseRequestSchema>

export const UpdateDatabaseMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is best-effort).',
      })
      .exactOptional(),
    progress: OperationProgressSchema.meta({
      description: 'The progress of the UpdateDatabase operation.',
    }).exactOptional(),
    request: UpdateDatabaseRequestSchema.meta({
      description: 'The request for UpdateDatabase.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by UpdateDatabase.' })

export type UpdateDatabaseMetadata = z.infer<typeof UpdateDatabaseMetadataSchema>

export const UpdateInstanceConfigMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({ description: 'The time at which this operation was cancelled.' })
      .exactOptional(),
    instanceConfig: InstanceConfigSchema.meta({
      description: 'The desired instance config after updating.',
    }).exactOptional(),
    progress: InstanceOperationProgressSchema.meta({
      description: 'The progress of the UpdateInstanceConfig operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by UpdateInstanceConfig.' })

export type UpdateInstanceConfigMetadata = z.infer<typeof UpdateInstanceConfigMetadataSchema>

export const UpdateInstanceConfigRequestSchema = z
  .object({
    instanceConfig: InstanceConfigSchema.meta({
      description:
        'Required. The user instance config to update, which must always include the instance config name. Otherwise, only fields mentioned in update_mask need be included. To prevent conflicts of concurrent updates, etag can be used.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. A mask specifying which fields in InstanceConfig should be updated. The field mask must always be specified; this prevents any future fields in InstanceConfig from being erased accidentally by clients that do not know about them. Only display_name and labels can be updated.',
      })
      .exactOptional(),
    validateOnly: z
      .boolean()
      .meta({
        description:
          'An option to validate, but not actually execute, a request, and provide the same response.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The request for UpdateInstanceConfigRequest.' })

export type UpdateInstanceConfigRequest = z.infer<typeof UpdateInstanceConfigRequestSchema>

export const UpdateInstanceMetadataSchema = z
  .object({
    cancelTime: z
      .string()
      .meta({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'The time at which this operation failed or was completed successfully.',
      })
      .exactOptional(),
    instance: InstanceSchema.meta({
      description: 'The desired end state of the update.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which UpdateInstance request was received.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata type for the operation returned by UpdateInstance.' })

export type UpdateInstanceMetadata = z.infer<typeof UpdateInstanceMetadataSchema>

export const UpdateInstanceRequestSchema = z
  .object({
    fieldMask: z
      .string()
      .meta({
        description:
          'Required. A mask specifying which fields in Instance should be updated. The field mask must always be specified; this prevents any future fields in Instance from being erased accidentally by clients that do not know about them.',
      })
      .exactOptional(),
    instance: InstanceSchema.meta({
      description:
        'Required. The instance to update, which must always include the instance name. Otherwise, only fields mentioned in field_mask need be included.',
    }).exactOptional(),
  })
  .meta({ description: 'The request for UpdateInstance.' })

export type UpdateInstanceRequest = z.infer<typeof UpdateInstanceRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/spanner.admin': 'Administer your Spanner databases',
        'https://www.googleapis.com/auth/spanner.data':
          'View and manage the contents of your Spanner databases',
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
        'https://www.googleapis.com/auth/spanner.admin': 'Administer your Spanner databases',
        'https://www.googleapis.com/auth/spanner.data':
          'View and manage the contents of your Spanner databases',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const deleteV1DatabaseHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1DatabaseDdlHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GetDatabaseDdlResponseSchema,
})

export const patchV1DatabaseDdlHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UpdateDatabaseDdlRequestSchema,
  response: OperationSchema,
})

export const getV1DatabaseSessionsHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListSessionsResponseSchema,
})

export const postV1DatabaseSessionsHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateSessionRequestSchema,
  response: SessionSchema,
})

export const postV1DatabaseSessionsBatchCreateHandler = defineHandler({
  param: z.object({ database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchCreateSessionsRequestSchema,
  response: BatchCreateSessionsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    etag: z.string().exactOptional(),
    validateOnly: z.stringbool().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const getV1NameScansHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endTime: z.string().exactOptional(),
    startTime: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'SUMMARY', 'FULL']).exactOptional(),
  }),
  response: ScanSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1ParentHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'SUMMARY', 'FULL']).exactOptional(),
  }),
  response: ListScansResponseSchema,
})

export const getV1ParentBackupOperationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBackupOperationsResponseSchema,
})

export const getV1ParentBackupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBackupsResponseSchema,
})

export const postV1ParentBackupsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    backupId: z.string().exactOptional(),
    'encryptionConfig.encryptionType': z
      .enum([
        'ENCRYPTION_TYPE_UNSPECIFIED',
        'USE_DATABASE_ENCRYPTION',
        'GOOGLE_DEFAULT_ENCRYPTION',
        'CUSTOMER_MANAGED_ENCRYPTION',
      ])
      .exactOptional(),
    'encryptionConfig.kmsKeyName': z.string().exactOptional(),
  }),
  json: BackupSchema,
  response: OperationSchema,
})

export const postV1ParentBackupsCopyHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CopyBackupRequestSchema,
  response: OperationSchema,
})

export const getV1ParentDatabaseOperationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatabaseOperationsResponseSchema,
})

export const getV1ParentDatabaseRolesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatabaseRolesResponseSchema,
})

export const getV1ParentDatabasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDatabasesResponseSchema,
})

export const postV1ParentDatabasesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateDatabaseRequestSchema,
  response: OperationSchema,
})

export const postV1ParentDatabasesRestoreHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RestoreDatabaseRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstanceConfigOperationsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInstanceConfigOperationsResponseSchema,
})

export const getV1ParentInstanceConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInstanceConfigsResponseSchema,
})

export const postV1ParentInstanceConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateInstanceConfigRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    instanceDeadline: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CreateInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: z.object({ resource: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1SessionBeginTransactionHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BeginTransactionRequestSchema,
  response: TransactionSchema,
})

export const postV1SessionCommitHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CommitRequestSchema,
  response: CommitResponseSchema,
})

export const postV1SessionExecuteBatchDmlHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecuteBatchDmlRequestSchema,
  response: ExecuteBatchDmlResponseSchema,
})

export const postV1SessionExecuteSqlHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecuteSqlRequestSchema,
  response: ResultSetSchema,
})

export const postV1SessionExecuteStreamingSqlHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ExecuteSqlRequestSchema,
  response: PartialResultSetSchema,
})

export const postV1SessionPartitionQueryHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PartitionQueryRequestSchema,
  response: PartitionResponseSchema,
})

export const postV1SessionPartitionReadHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PartitionReadRequestSchema,
  response: PartitionResponseSchema,
})

export const postV1SessionReadHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReadRequestSchema,
  response: ResultSetSchema,
})

export const postV1SessionRollbackHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RollbackRequestSchema,
  response: EmptySchema,
})

export const postV1SessionStreamingReadHandler = defineHandler({
  param: z.object({ session: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReadRequestSchema,
  response: PartialResultSetSchema,
})
