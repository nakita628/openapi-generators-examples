import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusSchema = v.pipe(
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
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const EncryptionInfoSchema = v.pipe(
  v.partial(
    v.object({
      encryptionStatus: v.pipe(
        StatusSchema,
        v.description(
          'Output only. If present, the status of a recent encrypt/decrypt call on underlying data for this database or backup. Regardless of status, data is always encrypted at rest.',
        ),
        v.metadata({ readOnly: true }),
      ),
      encryptionType: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'GOOGLE_DEFAULT_ENCRYPTION',
          'CUSTOMER_MANAGED_ENCRYPTION',
        ]),
        v.description('Output only. The type of encryption.'),
        v.metadata({ readOnly: true }),
      ),
      kmsKeyVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. A Cloud KMS key version that is being used to protect the database or backup.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Encryption information for a Cloud Spanner database or backup.'),
)

export type EncryptionInfo = v.InferOutput<typeof EncryptionInfoSchema>

export const BackupSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time the CreateBackup request is received. If the request does not specify `version_time`, the `version_time` of the backup will be equivalent to the `create_time`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      database: v.pipe(
        v.string(),
        v.description(
          'Required for the CreateBackup operation. Name of the database from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects//instances//databases/`.',
        ),
      ),
      databaseDialect: v.pipe(
        v.picklist(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL']),
        v.description('Output only. The database dialect information for the backup.'),
        v.metadata({ readOnly: true }),
      ),
      encryptionInfo: v.pipe(
        EncryptionInfoSchema,
        v.description('Output only. The encryption information for the backup.'),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Required for the CreateBackup operation. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 366 days from the time the CreateBackup request is processed. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
        ),
      ),
      maxExpireTime: v.pipe(
        v.string(),
        v.description(
          "Output only. The max allowed expiration time of the backup, with microseconds granularity. A backup's expiration time can be configured in multiple APIs: CreateBackup, UpdateBackup, CopyBackup. When updating or copying an existing backup, the expiration time specified must be less than `Backup.max_expire_time`.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only for the CreateBackup operation. Required for the UpdateBackup operation. A globally unique identifier for the backup which cannot be changed. Values are of the form `projects//instances//backups/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length. The backup is stored in the location(s) specified in the instance configuration of the instance containing the backup, identified by the prefix of the backup name of the form `projects//instances/`.',
        ),
      ),
      referencingBackups: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The names of the destination backups being created by copying this source backup. The backup names are of the form `projects//instances//backups/`. Referencing backups may exist in different instances. The existence of any referencing backup prevents the backup from being deleted. When the copy operation is done (either successfully completed or cancelled or the destination backup is deleted), the reference to the backup is removed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      referencingDatabases: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The names of the restored databases that reference the backup. The database names are of the form `projects//instances//databases/`. Referencing databases may exist in different instances. The existence of any referencing database prevents the backup from being deleted. When a restored database from the backup enters the `READY` state, the reference to the backup is removed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. Size of the backup in bytes.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY']),
        v.description('Output only. The current state of the backup.'),
        v.metadata({ readOnly: true }),
      ),
      versionTime: v.pipe(
        v.string(),
        v.description(
          'The backup will contain an externally consistent copy of the database at the timestamp specified by `version_time`. If `version_time` is not specified, the system will set `version_time` to the `create_time` of the backup.',
        ),
      ),
    }),
  ),
  v.description('A backup of a Cloud Spanner database.'),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const BackupInfoSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(v.string(), v.description('Name of the backup.')),
      createTime: v.pipe(
        v.string(),
        v.description('The time the CreateBackup request was received.'),
      ),
      sourceDatabase: v.pipe(
        v.string(),
        v.description('Name of the database the backup was created from.'),
      ),
      versionTime: v.pipe(
        v.string(),
        v.description(
          'The backup contains an externally consistent copy of `source_database` at the timestamp specified by `version_time`. If the CreateBackup request did not specify `version_time`, the `version_time` of the backup is equivalent to the `create_time`.',
        ),
      ),
    }),
  ),
  v.description('Information about a backup.'),
)

export type BackupInfo = v.InferOutput<typeof BackupInfoSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      approximateLastUseTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The approximate timestamp when the session is last used. It is typically earlier than the actual last use time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp when the session is created.'),
        v.metadata({ readOnly: true }),
      ),
      creatorRole: v.pipe(
        v.string(),
        v.description('The database role which created this session.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The labels for the session. * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. * No more than 64 labels can be associated with a given session. See https://goo.gl/xmQnxf for more information on and examples of labels.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The name of the session. This is always system-assigned.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A session in the Cloud Spanner API.'),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const BatchCreateSessionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      sessionCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Required. The number of sessions to be created in this batch call. The API may return fewer than the requested number of sessions. If a specific number of sessions are desired, the client can make additional calls to BatchCreateSessions (adjusting session_count as necessary).',
        ),
      ),
      sessionTemplate: v.pipe(
        SessionSchema,
        v.description('Parameters to be applied to each created session.'),
      ),
    }),
  ),
  v.description('The request for BatchCreateSessions.'),
)

export type BatchCreateSessionsRequest = v.InferOutput<typeof BatchCreateSessionsRequestSchema>

export const BatchCreateSessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      session: v.pipe(v.array(SessionSchema), v.description('The freshly created sessions.')),
    }),
  ),
  v.description('The response for BatchCreateSessions.'),
)

export type BatchCreateSessionsResponse = v.InferOutput<typeof BatchCreateSessionsResponseSchema>

export const PartitionedDmlSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message type to initiate a Partitioned DML transaction.'),
)

export type PartitionedDml = v.InferOutput<typeof PartitionedDmlSchema>

export const ReadOnlySchema = v.pipe(
  v.partial(
    v.object({
      exactStaleness: v.pipe(
        v.string(),
        v.description(
          "Executes all reads at a timestamp that is `exact_staleness` old. The timestamp is chosen soon after the read is started. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading at nearby replicas without the distributed timestamp negotiation overhead of `max_staleness`.",
        ),
      ),
      maxStaleness: v.pipe(
        v.string(),
        v.description(
          "Read data at a timestamp >= `NOW - max_staleness` seconds. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading the freshest data available at a nearby replica, while bounding the possible staleness if the local replica has fallen behind. Note that this option can only be used in single-use transactions.",
        ),
      ),
      minReadTimestamp: v.pipe(
        v.string(),
        v.description(
          'Executes all reads at a timestamp >= `min_read_timestamp`. This is useful for requesting fresher data than some previous read, or data that is fresh enough to observe the effects of some previously committed transaction whose timestamp is known. Note that this option can only be used in single-use transactions. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
        ),
      ),
      readTimestamp: v.pipe(
        v.string(),
        v.description(
          'Executes all reads at the given timestamp. Unlike other modes, reads at a specific timestamp are repeatable; the same read at the same timestamp always returns the same data. If the timestamp is in the future, the read will block until the specified timestamp, modulo the read\'s deadline. Useful for large scale consistent reads such as mapreduces, or for coordinating many reads against a consistent snapshot of the data. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
        ),
      ),
      returnReadTimestamp: v.pipe(
        v.boolean(),
        v.description(
          'If true, the Cloud Spanner-selected read timestamp is included in the Transaction message that describes the transaction.',
        ),
      ),
      strong: v.pipe(
        v.boolean(),
        v.description(
          'Read at a timestamp where all previously committed transactions are visible.',
        ),
      ),
    }),
  ),
  v.description('Message type to initiate a read-only transaction.'),
)

export type ReadOnly = v.InferOutput<typeof ReadOnlySchema>

export const ReadWriteSchema = v.pipe(
  v.partial(
    v.object({
      readLockMode: v.pipe(
        v.picklist(['READ_LOCK_MODE_UNSPECIFIED', 'PESSIMISTIC', 'OPTIMISTIC']),
        v.description('Read lock mode for the transaction.'),
      ),
    }),
  ),
  v.description(
    'Message type to initiate a read-write transaction. Currently this transaction type has no options.',
  ),
)

export type ReadWrite = v.InferOutput<typeof ReadWriteSchema>

export const TransactionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      partitionedDml: v.pipe(
        PartitionedDmlSchema,
        v.description(
          'Partitioned DML transaction. Authorization to begin a Partitioned DML transaction requires `spanner.databases.beginPartitionedDmlTransaction` permission on the `session` resource.',
        ),
      ),
      readOnly: v.pipe(
        ReadOnlySchema,
        v.description(
          'Transaction will not write. Authorization to begin a read-only transaction requires `spanner.databases.beginReadOnlyTransaction` permission on the `session` resource.',
        ),
      ),
      readWrite: v.pipe(
        ReadWriteSchema,
        v.description(
          'Transaction may write. Authorization to begin a read-write transaction requires `spanner.databases.beginOrRollbackReadWriteTransaction` permission on the `session` resource.',
        ),
      ),
    }),
  ),
  v.description(
    'Transactions: Each session can have at most one active transaction at a time (note that standalone reads and queries use a transaction internally and do count towards the one transaction limit). After the active transaction is completed, the session can immediately be re-used for the next transaction. It is not necessary to create a new session for each transaction. Transaction modes: Cloud Spanner supports three transaction modes: 1. Locking read-write. This type of transaction is the only way to write data into Cloud Spanner. These transactions rely on pessimistic locking and, if necessary, two-phase commit. Locking read-write transactions may abort, requiring the application to retry. 2. Snapshot read-only. Snapshot read-only transactions provide guaranteed consistency across several reads, but do not allow writes. Snapshot read-only transactions can be configured to read at timestamps in the past, or configured to perform a strong read (where Spanner will select a timestamp such that the read is guaranteed to see the effects of all transactions that have committed before the start of the read). Snapshot read-only transactions do not need to be committed. Queries on change streams must be performed with the snapshot read-only transaction mode, specifying a strong read. Please see TransactionOptions.ReadOnly.strong for more details. 3. Partitioned DML. This type of transaction is used to execute a single Partitioned DML statement. Partitioned DML partitions the key space and runs the DML statement over each partition in parallel using separate, internal transactions that commit independently. Partitioned DML transactions do not need to be committed. For transactions that only read, snapshot read-only transactions provide simpler semantics and are almost always faster. In particular, read-only transactions do not take locks, so they do not conflict with read-write transactions. As a consequence of not taking locks, they also do not abort, so retry loops are not needed. Transactions may only read-write data in a single database. They may, however, read-write data in different tables within that database. Locking read-write transactions: Locking transactions may be used to atomically read-modify-write data anywhere in a database. This type of transaction is externally consistent. Clients should attempt to minimize the amount of time a transaction is active. Faster transactions commit with higher probability and cause less contention. Cloud Spanner attempts to keep read locks active as long as the transaction continues to do reads, and the transaction has not been terminated by Commit or Rollback. Long periods of inactivity at the client may cause Cloud Spanner to release a transaction\'s locks and abort it. Conceptually, a read-write transaction consists of zero or more reads or SQL statements followed by Commit. At any time before Commit, the client can send a Rollback request to abort the transaction. Semantics: Cloud Spanner can commit the transaction if all read locks it acquired are still valid at commit time, and it is able to acquire write locks for all writes. Cloud Spanner can abort the transaction for any reason. If a commit attempt returns `ABORTED`, Cloud Spanner guarantees that the transaction has not modified any user data in Cloud Spanner. Unless the transaction commits, Cloud Spanner makes no guarantees about how long the transaction\'s locks were held for. It is an error to use Cloud Spanner locks for any sort of mutual exclusion other than between Cloud Spanner transactions themselves. Retrying aborted transactions: When a transaction aborts, the application can choose to retry the whole transaction again. To maximize the chances of successfully committing the retry, the client should execute the retry in the same session as the original attempt. The original session\'s lock priority increases with each consecutive abort, meaning that each attempt has a slightly better chance of success than the previous. Under some circumstances (for example, many transactions attempting to modify the same row(s)), a transaction can abort many times in a short period before successfully committing. Thus, it is not a good idea to cap the number of retries a transaction can attempt; instead, it is better to limit the total amount of time spent retrying. Idle transactions: A transaction is considered idle if it has no outstanding reads or SQL queries and has not started a read or SQL query within the last 10 seconds. Idle transactions can be aborted by Cloud Spanner so that they don\'t hold on to locks indefinitely. If an idle transaction is aborted, the commit will fail with error `ABORTED`. If this behavior is undesirable, periodically executing a simple SQL query in the transaction (for example, `SELECT 1`) prevents the transaction from becoming idle. Snapshot read-only transactions: Snapshot read-only transactions provides a simpler method than locking read-write transactions for doing several consistent reads. However, this type of transaction does not support writes. Snapshot transactions do not take locks. Instead, they work by choosing a Cloud Spanner timestamp, then executing all reads at that timestamp. Since they do not acquire locks, they do not block concurrent read-write transactions. Unlike locking read-write transactions, snapshot read-only transactions never abort. They can fail if the chosen read timestamp is garbage collected; however, the default garbage collection policy is generous enough that most applications do not need to worry about this in practice. Snapshot read-only transactions do not need to call Commit or Rollback (and in fact are not permitted to do so). To execute a snapshot transaction, the client specifies a timestamp bound, which tells Cloud Spanner how to choose a read timestamp. The types of timestamp bound are: - Strong (the default). - Bounded staleness. - Exact staleness. If the Cloud Spanner database to be read is geographically distributed, stale read-only transactions can execute more quickly than strong or read-write transactions, because they are able to execute far from the leader replica. Each type of timestamp bound is discussed in detail below. Strong: Strong reads are guaranteed to see the effects of all transactions that have committed before the start of the read. Furthermore, all rows yielded by a single read are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Strong reads are not repeatable: two consecutive strong read-only transactions might return inconsistent results if there are concurrent writes. If consistency across reads is required, the reads should be executed within a transaction or at an exact read timestamp. Queries on change streams (see below for more details) must also specify the strong read timestamp bound. See TransactionOptions.ReadOnly.strong. Exact staleness: These timestamp bounds execute reads at a user-specified timestamp. Reads at a timestamp are guaranteed to see a consistent prefix of the global transaction history: they observe modifications done by all transactions with a commit timestamp less than or equal to the read timestamp, and observe none of the modifications done by transactions with a larger commit timestamp. They will block until all conflicting transactions that may be assigned commit timestamps <= the read timestamp have finished. The timestamp can either be expressed as an absolute Cloud Spanner commit timestamp or a staleness relative to the current time. These modes do not require a "negotiation phase" to pick a timestamp. As a result, they execute slightly faster than the equivalent boundedly stale concurrency modes. On the other hand, boundedly stale reads usually return fresher results. See TransactionOptions.ReadOnly.read_timestamp and TransactionOptions.ReadOnly.exact_staleness. Bounded staleness: Bounded staleness modes allow Cloud Spanner to pick the read timestamp, subject to a user-provided staleness bound. Cloud Spanner chooses the newest timestamp within the staleness bound that allows execution of the reads at the closest available replica without blocking. All rows yielded are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Boundedly stale reads are not repeatable: two stale reads, even if they use the same staleness bound, can execute at different timestamps and thus return inconsistent results. Boundedly stale reads execute in two phases: the first phase negotiates a timestamp among all replicas needed to serve the read. In the second phase, reads are executed at the negotiated timestamp. As a result of the two phase execution, bounded staleness reads are usually a little slower than comparable exact staleness reads. However, they are typically able to return fresher results, and are more likely to execute at the closest replica. Because the timestamp negotiation requires up-front knowledge of which rows will be read, it can only be used with single-use read-only transactions. See TransactionOptions.ReadOnly.max_staleness and TransactionOptions.ReadOnly.min_read_timestamp. Old read timestamps and garbage collection: Cloud Spanner continuously garbage collects deleted and overwritten data in the background to reclaim storage space. This process is known as "version GC". By default, version GC reclaims versions after they are one hour old. Because of this, Cloud Spanner cannot perform reads at read timestamps more than one hour in the past. This restriction also applies to in-progress reads and/or SQL queries whose timestamp become too old while executing. Reads and SQL queries with too-old read timestamps fail with the error `FAILED_PRECONDITION`. You can configure and extend the `VERSION_RETENTION_PERIOD` of a database up to a period as long as one week, which allows Cloud Spanner to perform reads up to one week in the past. Querying change Streams: A Change Stream is a schema object that can be configured to watch data changes on the entire database, a set of tables, or a set of columns in a database. When a change stream is created, Spanner automatically defines a corresponding SQL Table-Valued Function (TVF) that can be used to query the change records in the associated change stream using the ExecuteStreamingSql API. The name of the TVF for a change stream is generated from the name of the change stream: READ_. All queries on change stream TVFs must be executed using the ExecuteStreamingSql API with a single-use read-only transaction with a strong read-only timestamp_bound. The change stream TVF allows users to specify the start_timestamp and end_timestamp for the time range of interest. All change records within the retention period is accessible using the strong read-only timestamp_bound. All other TransactionOptions are invalid for change stream queries. In addition, if TransactionOptions.read_only.return_read_timestamp is set to true, a special value of 2^63 - 2 will be returned in the Transaction message that describes the transaction, instead of a valid read timestamp. This special value should be discarded and not used for any subsequent queries. Please see https://cloud.google.com/spanner/docs/change-streams for more details on how to query the change stream TVFs. Partitioned DML transactions: Partitioned DML transactions are used to execute DML statements with a different execution strategy that provides different, and often better, scalability properties for large, table-wide operations than DML in a ReadWrite transaction. Smaller scoped statements, such as an OLTP workload, should prefer using ReadWrite transactions. Partitioned DML partitions the keyspace and runs the DML statement on each partition in separate, internal transactions. These transactions commit automatically when complete, and run independently from one another. To reduce lock contention, this execution strategy only acquires read locks on rows that match the WHERE clause of the statement. Additionally, the smaller per-partition transactions hold locks for less time. That said, Partitioned DML is not a drop-in replacement for standard DML used in ReadWrite transactions. - The DML statement must be fully-partitionable. Specifically, the statement must be expressible as the union of many statements which each access only a single row of the table. - The statement is not applied atomically to all rows of the table. Rather, the statement is applied atomically to partitions of the table, in independent transactions. Secondary index rows are updated atomically with the base table rows. - Partitioned DML does not guarantee exactly-once execution semantics against a partition. The statement will be applied at least once to each partition. It is strongly recommended that the DML statement should be idempotent to avoid unexpected results. For instance, it is potentially dangerous to run a statement such as `UPDATE table SET column = column + 1` as it could be run multiple times against some rows. - The partitions are committed automatically - there is no support for Commit or Rollback. If the call returns an error, or if the client issuing the ExecuteSql call dies, it is possible that some rows had the statement executed on them successfully. It is also possible that statement was never executed against other rows. - Partitioned DML transactions may only contain the execution of a single DML statement via ExecuteSql or ExecuteStreamingSql. - If any error is encountered during the execution of the partitioned DML operation (for instance, a UNIQUE INDEX violation, division by zero, or a value that cannot be stored due to schema constraints), then the operation is stopped at that point and an error is returned. It is possible that at this point, some partitions have been committed (or even committed multiple times), and other partitions have not been run at all. Given the above, Partitioned DML is good fit for large, database-wide, operations that are idempotent, such as deleting old rows from a very large table.',
  ),
)

export type TransactionOptions = v.InferOutput<typeof TransactionOptionsSchema>

export const RequestOptionsSchema = v.pipe(
  v.partial(
    v.object({
      priority: v.pipe(
        v.picklist(['PRIORITY_UNSPECIFIED', 'PRIORITY_LOW', 'PRIORITY_MEDIUM', 'PRIORITY_HIGH']),
        v.description('Priority for the request.'),
      ),
      requestTag: v.pipe(
        v.string(),
        v.description(
          "A per-request tag which can be applied to queries or reads, used for statistics collection. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. This field is ignored for requests where it's not applicable (e.g. CommitRequest). Legal characters for `request_tag` values are all printable characters (ASCII 32 - 126) and the length of a request_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
        ),
      ),
      transactionTag: v.pipe(
        v.string(),
        v.description(
          "A tag used for statistics collection about this transaction. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. The value of transaction_tag should be the same for all requests belonging to the same transaction. If this request doesn't belong to any transaction, transaction_tag will be ignored. Legal characters for `transaction_tag` values are all printable characters (ASCII 32 - 126) and the length of a transaction_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
        ),
      ),
    }),
  ),
  v.description('Common request options for various APIs.'),
)

export type RequestOptions = v.InferOutput<typeof RequestOptionsSchema>

export const BeginTransactionRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        TransactionOptionsSchema,
        v.description('Required. Options for the new transaction.'),
      ),
      requestOptions: v.pipe(
        RequestOptionsSchema,
        v.description(
          'Common options for this request. Priority is ignored for this request. Setting the priority in this request_options struct will not do anything. To set the priority for a transaction, set it on the reads and writes that are part of this transaction instead.',
        ),
      ),
    }),
  ),
  v.description('The request for BeginTransaction.'),
)

export type BeginTransactionRequest = v.InferOutput<typeof BeginTransactionRequestSchema>

export const ExprSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
        ),
      ),
      expression: v.pipe(
        v.string(),
        v.description(
          'Textual representation of an expression in Common Expression Language syntax.',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
        ),
      ),
      title: v.pipe(
        v.string(),
        v.description(
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  ),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const ChildLinkSchema = v.pipe(
  v.partial(
    v.object({
      childIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The node to which the link points.'),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the link. For example, in Hash Joins this could be used to distinguish between the build child and the probe child, or in the case of the child being an output variable, to represent the tag associated with the output variable.',
        ),
      ),
      variable: v.pipe(
        v.string(),
        v.description(
          'Only present if the child node is SCALAR and corresponds to an output variable of the parent node. The field carries the name of the output variable. For example, a `TableScan` operator that reads rows from a table will have child links to the `SCALAR` nodes representing the output variables created for each column that is read by the operator. The corresponding `variable` fields will be set to the variable names assigned to the columns.',
        ),
      ),
    }),
  ),
  v.description('Metadata associated with a parent-child relationship appearing in a PlanNode.'),
)

export type ChildLink = v.InferOutput<typeof ChildLinkSchema>

export const KeyRangeSchema = v.pipe(
  v.partial(
    v.object({
      endClosed: v.pipe(
        v.array(v.any()),
        v.description(
          'If the end is closed, then the range includes all rows whose first `len(end_closed)` key columns exactly match `end_closed`.',
        ),
      ),
      endOpen: v.pipe(
        v.array(v.any()),
        v.description(
          'If the end is open, then the range excludes rows whose first `len(end_open)` key columns exactly match `end_open`.',
        ),
      ),
      startClosed: v.pipe(
        v.array(v.any()),
        v.description(
          'If the start is closed, then the range includes all rows whose first `len(start_closed)` key columns exactly match `start_closed`.',
        ),
      ),
      startOpen: v.pipe(
        v.array(v.any()),
        v.description(
          'If the start is open, then the range excludes rows whose first `len(start_open)` key columns exactly match `start_open`.',
        ),
      ),
    }),
  ),
  v.description(
    'KeyRange represents a range of rows in a table or index. A range has a start key and an end key. These keys can be open or closed, indicating if the range includes rows with that key. Keys are represented by lists, where the ith value in the list corresponds to the ith component of the table or index primary key. Individual values are encoded as described here. For example, consider the following table definition: CREATE TABLE UserEvents ( UserName STRING(MAX), EventDate STRING(10) ) PRIMARY KEY(UserName, EventDate); The following keys name rows in this table: "Bob", "2014-09-23" Since the `UserEvents` table\'s `PRIMARY KEY` clause names two columns, each `UserEvents` key has two elements; the first is the `UserName`, and the second is the `EventDate`. Key ranges with multiple components are interpreted lexicographically by component using the table or index key\'s declared sort order. For example, the following range returns all events for user `"Bob"` that occurred in the year 2015: "start_closed": ["Bob", "2015-01-01"] "end_closed": ["Bob", "2015-12-31"] Start and end keys can omit trailing key components. This affects the inclusion and exclusion of rows that exactly match the provided key components: if the key is closed, then rows that exactly match the provided components are included; if the key is open, then rows that exactly match are not included. For example, the following range includes all events for `"Bob"` that occurred during and after the year 2000: "start_closed": ["Bob", "2000-01-01"] "end_closed": ["Bob"] The next example retrieves all events for `"Bob"`: "start_closed": ["Bob"] "end_closed": ["Bob"] To retrieve events before the year 2000: "start_closed": ["Bob"] "end_open": ["Bob", "2000-01-01"] The following range includes all rows in the table: "start_closed": [] "end_closed": [] This range returns all users whose `UserName` begins with any character from A to C: "start_closed": ["A"] "end_open": ["D"] This range returns all users whose `UserName` begins with B: "start_closed": ["B"] "end_open": ["C"] Key ranges honor column sort order. For example, suppose a table is defined as follows: CREATE TABLE DescendingSortedTable { Key INT64, ... ) PRIMARY KEY(Key DESC); The following range retrieves all rows with key values between 1 and 100 inclusive: "start_closed": ["100"] "end_closed": ["1"] Note that 100 is passed as the start, and 1 is passed as the end, because `Key` is a descending column in the schema.',
  ),
)

export type KeyRange = v.InferOutput<typeof KeyRangeSchema>

export const KeySetSchema = v.pipe(
  v.partial(
    v.object({
      all: v.pipe(
        v.boolean(),
        v.description(
          'For convenience `all` can be set to `true` to indicate that this `KeySet` matches all keys in the table or index. Note that any keys specified in `keys` or `ranges` are only yielded once.',
        ),
      ),
      keys: v.pipe(
        v.array(v.array(v.any())),
        v.description(
          'A list of specific keys. Entries in `keys` should have exactly as many elements as there are columns in the primary or index key with which this `KeySet` is used. Individual key values are encoded as described here.',
        ),
      ),
      ranges: v.pipe(
        v.array(KeyRangeSchema),
        v.description(
          'A list of key ranges. See KeyRange for more information about key range specifications.',
        ),
      ),
    }),
  ),
  v.description(
    '`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.',
  ),
)

export type KeySet = v.InferOutput<typeof KeySetSchema>

export const DeleteSchema = v.pipe(
  v.partial(
    v.object({
      keySet: v.pipe(
        KeySetSchema,
        v.description(
          "Required. The primary keys of the rows within table to delete. The primary keys must be specified in the order in which they appear in the `PRIMARY KEY()` clause of the table's equivalent DDL statement (the DDL statement used to create the table). Delete is idempotent. The transaction will succeed even if some or all rows do not exist.",
        ),
      ),
      table: v.pipe(v.string(), v.description('Required. The table whose rows will be deleted.')),
    }),
  ),
  v.description('Arguments to delete operations.'),
)

export type Delete = v.InferOutput<typeof DeleteSchema>

export const WriteSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(v.string()),
        v.description(
          'The names of the columns in table to be written. The list of columns must contain enough columns to allow Cloud Spanner to derive values for all primary key columns in the row(s) to be modified.',
        ),
      ),
      table: v.pipe(v.string(), v.description('Required. The table whose rows will be written.')),
      values: v.pipe(
        v.array(v.array(v.any())),
        v.description(
          'The values to be written. `values` can contain more than one list of values. If it does, then multiple rows are written, one for each entry in `values`. Each list in `values` must have exactly as many entries as there are entries in columns above. Sending multiple lists is equivalent to sending multiple `Mutation`s, each containing one `values` entry and repeating table and columns. Individual values in each list are encoded as described here.',
        ),
      ),
    }),
  ),
  v.description('Arguments to insert, update, insert_or_update, and replace operations.'),
)

export type Write = v.InferOutput<typeof WriteSchema>

export const MutationSchema = v.pipe(
  v.partial(
    v.object({
      delete: v.pipe(
        DeleteSchema,
        v.description(
          'Delete rows from a table. Succeeds whether or not the named rows were present.',
        ),
      ),
      insert: v.pipe(
        WriteSchema,
        v.description(
          'Insert new rows in a table. If any of the rows already exist, the write or transaction fails with error `ALREADY_EXISTS`.',
        ),
      ),
      insertOrUpdate: v.pipe(
        WriteSchema,
        v.description(
          'Like insert, except that if the row already exists, then its column values are overwritten with the ones provided. Any column values not explicitly written are preserved. When using insert_or_update, just as when using insert, all `NOT NULL` columns in the table must be given a value. This holds true even when the row already exists and will therefore actually be updated.',
        ),
      ),
      replace: v.pipe(
        WriteSchema,
        v.description(
          'Like insert, except that if the row already exists, it is deleted, and the column values provided are inserted instead. Unlike insert_or_update, this means any values not explicitly written become `NULL`. In an interleaved table, if you create the child table with the `ON DELETE CASCADE` annotation, then replacing a parent row also deletes the child rows. Otherwise, you must delete the child rows before you replace the parent row.',
        ),
      ),
      update: v.pipe(
        WriteSchema,
        v.description(
          'Update existing rows in a table. If any of the rows does not already exist, the transaction fails with error `NOT_FOUND`.',
        ),
      ),
    }),
  ),
  v.description(
    'A modification to one or more Cloud Spanner rows. Mutations can be applied to a Cloud Spanner database by sending them in a Commit call.',
  ),
)

export type Mutation = v.InferOutput<typeof MutationSchema>

export const CommitRequestSchema = v.pipe(
  v.partial(
    v.object({
      mutations: v.pipe(
        v.array(MutationSchema),
        v.description(
          'The mutations to be executed when this transaction commits. All mutations are applied atomically, in the order they appear in this list.',
        ),
      ),
      requestOptions: v.pipe(
        RequestOptionsSchema,
        v.description('Common options for this request.'),
      ),
      returnCommitStats: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, then statistics related to the transaction will be included in the CommitResponse. Default value is `false`.',
        ),
      ),
      singleUseTransaction: v.pipe(
        TransactionOptionsSchema,
        v.description(
          'Execute mutations in a temporary transaction. Note that unlike commit of a previously-started transaction, commit with a temporary transaction is non-idempotent. That is, if the `CommitRequest` is sent to Cloud Spanner more than once (for instance, due to retries in the application, or in the transport library), it is possible that the mutations are executed more than once. If this is undesirable, use BeginTransaction and Commit instead.',
        ),
      ),
      transactionId: v.pipe(v.string(), v.description('Commit a previously-started transaction.')),
    }),
  ),
  v.description('The request for Commit.'),
)

export type CommitRequest = v.InferOutput<typeof CommitRequestSchema>

export const CommitStatsSchema = v.pipe(
  v.partial(
    v.object({
      mutationCount: v.pipe(
        v.string(),
        v.description(
          'The total number of mutations for the transaction. Knowing the `mutation_count` value can help you maximize the number of mutations in a transaction and minimize the number of API round trips. You can also monitor this value to prevent transactions from exceeding the system [limit](https://cloud.google.com/spanner/quotas#limits_for_creating_reading_updating_and_deleting_data). If the number of mutations exceeds the limit, the server returns [INVALID_ARGUMENT](https://cloud.google.com/spanner/docs/reference/rest/v1/Code#ENUM_VALUES.INVALID_ARGUMENT).',
        ),
      ),
    }),
  ),
  v.description('Additional statistics about a commit.'),
)

export type CommitStats = v.InferOutput<typeof CommitStatsSchema>

export const CommitResponseSchema = v.pipe(
  v.partial(
    v.object({
      commitStats: v.pipe(
        CommitStatsSchema,
        v.description(
          'The statistics about this Commit. Not returned by default. For more information, see CommitRequest.return_commit_stats.',
        ),
      ),
      commitTimestamp: v.pipe(
        v.string(),
        v.description('The Cloud Spanner timestamp at which the transaction committed.'),
      ),
    }),
  ),
  v.description('The response for Commit.'),
)

export type CommitResponse = v.InferOutput<typeof CommitResponseSchema>

export const LocalizedStringSchema = v.pipe(
  v.partial(
    v.object({
      args: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of arguments used when creating the localized message. Keys represent parameter names which may be used by the localized version when substituting dynamic values.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'The canonical English version of this message. If no token is provided or the front-end has no message associated with the token, this text will be displayed as-is.',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          "The token identifying the message, e.g. 'METRIC_READ_CPU'. This should be unique within the service.",
        ),
      ),
    }),
  ),
  v.description(
    'A message representing a user-facing string whose value may need to be translated before being displayed.',
  ),
)

export type LocalizedString = v.InferOutput<typeof LocalizedStringSchema>

export const ContextValueSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        LocalizedStringSchema,
        v.description('The label for the context value. e.g. "latency".'),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR', 'FATAL']),
        v.description('The severity of this context.'),
      ),
      unit: v.pipe(v.string(), v.description('The unit of the context value.')),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The value for the context.'),
      ),
    }),
  ),
  v.description(
    'A message representing context for a KeyRangeInfo, including a label, value, unit, and severity.',
  ),
)

export type ContextValue = v.InferOutput<typeof ContextValueSchema>

export const CopyBackupEncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      encryptionType: v.pipe(
        v.picklist([
          'ENCRYPTION_TYPE_UNSPECIFIED',
          'USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION',
          'GOOGLE_DEFAULT_ENCRYPTION',
          'CUSTOMER_MANAGED_ENCRYPTION',
        ]),
        v.description('Required. The encryption type of the backup.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Optional. The Cloud KMS key that will be used to protect the backup. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
        ),
      ),
    }),
  ),
  v.description('Encryption configuration for the copied backup.'),
)

export type CopyBackupEncryptionConfig = v.InferOutput<typeof CopyBackupEncryptionConfigSchema>

export const OperationProgressSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'If set, the time at which this operation failed or was completed successfully.',
        ),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent completion of the operation. Values are between 0 and 100 inclusive.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Time the request was received.')),
    }),
  ),
  v.description(
    'Encapsulates progress related information for a Cloud Spanner long running operation.',
  ),
)

export type OperationProgress = v.InferOutput<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which cancellation of CopyBackup operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//backups/`.',
        ),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the CopyBackup operation.'),
      ),
      sourceBackup: v.pipe(
        v.string(),
        v.description(
          'The name of the source backup that is being copied. Values are of the form `projects//instances//backups/`.',
        ),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by CopyBackup.'),
)

export type CopyBackupMetadata = v.InferOutput<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = v.pipe(
  v.partial(
    v.object({
      backupId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the backup copy. The `backup_id` appended to `parent` forms the full backup_uri of the form `projects//instances//backups/`.',
        ),
      ),
      encryptionConfig: v.pipe(
        CopyBackupEncryptionConfigSchema,
        v.description(
          'Optional. The encryption configuration used to encrypt the backup. If this field is not specified, the backup will use the same encryption configuration as the source backup by default, namely encryption_type = `USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION`.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Required. The expiration time of the backup in microsecond granularity. The expiration time must be at least 6 hours and at most 366 days from the `create_time` of the source backup. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
        ),
      ),
      sourceBackup: v.pipe(
        v.string(),
        v.description(
          'Required. The source backup to be copied. The source backup needs to be in READY state for it to be copied. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//backups/`.',
        ),
      ),
    }),
  ),
  v.description('The request for CopyBackup.'),
)

export type CopyBackupRequest = v.InferOutput<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      database: v.pipe(
        v.string(),
        v.description('The name of the database the backup is created from.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the backup being created.')),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the CreateBackup operation.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by CreateBackup.'),
)

export type CreateBackupMetadata = v.InferOutput<typeof CreateBackupMetadataSchema>

export const CreateDatabaseMetadataSchema = v.pipe(
  v.partial(
    v.object({ database: v.pipe(v.string(), v.description('The database being created.')) }),
  ),
  v.description('Metadata type for the operation returned by CreateDatabase.'),
)

export type CreateDatabaseMetadata = v.InferOutput<typeof CreateDatabaseMetadataSchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'The Cloud KMS key to be used for encrypting and decrypting the database. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
        ),
      ),
    }),
  ),
  v.description('Encryption configuration for a Cloud Spanner database.'),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const CreateDatabaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      createStatement: v.pipe(
        v.string(),
        v.description(
          'Required. A `CREATE DATABASE` statement, which specifies the ID of the new database. The database ID must conform to the regular expression `a-z*[a-z0-9]` and be between 2 and 30 characters in length. If the database ID is a reserved word or if it contains a hyphen, the database ID must be enclosed in backticks (`` ` ``).',
        ),
      ),
      databaseDialect: v.pipe(
        v.picklist(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL']),
        v.description('Optional. The dialect of the Cloud Spanner Database.'),
      ),
      encryptionConfig: v.pipe(
        EncryptionConfigSchema,
        v.description(
          'Optional. The encryption configuration for the database. If this field is not specified, Cloud Spanner will encrypt/decrypt all data at rest using Google default encryption.',
        ),
      ),
      extraStatements: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A list of DDL statements to run inside the newly created database. Statements can create tables, indexes, etc. These statements execute atomically with the creation of the database: if there is an error in any statement, the database is not created.',
        ),
      ),
      protoDescriptors: v.pipe(
        v.string(),
        v.description(
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements in \'extra_statements\' above. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
        ),
      ),
    }),
  ),
  v.description('The request for CreateDatabase.'),
)

export type CreateDatabaseRequest = v.InferOutput<typeof CreateDatabaseRequestSchema>

export const ReplicaInfoSchema = v.partial(
  v.object({
    defaultLeaderLocation: v.pipe(
      v.boolean(),
      v.description(
        'If true, this location is designated as the default leader location where leader replicas are placed. See the [region types documentation](https://cloud.google.com/spanner/docs/instances#region_types) for more details.',
      ),
    ),
    location: v.pipe(
      v.string(),
      v.description('The location of the serving resources, e.g. "us-central1".'),
    ),
    type: v.pipe(
      v.picklist(['TYPE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY', 'WITNESS']),
      v.description('The type of replica.'),
    ),
  }),
)

export type ReplicaInfo = v.InferOutput<typeof ReplicaInfoSchema>

export const InstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      baseConfig: v.pipe(
        v.string(),
        v.description(
          'Base configuration name, e.g. projects//instanceConfigs/nam3, based on which this configuration is created. Only set for user managed configurations. `base_config` must refer to a configuration of type GOOGLE_MANAGED in the same project as this configuration.',
        ),
      ),
      configType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'GOOGLE_MANAGED', 'USER_MANAGED']),
        v.description(
          'Output only. Whether this instance config is a Google or User Managed Configuration.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name of this instance configuration as it appears in UIs.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a instance config from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform instance config updates in order to avoid race conditions: An etag is returned in the response which contains instance configs, and systems are expected to put that etag in the request to update instance config to ensure that their change will be applied to the same version of the instance config. If no etag is provided in the call to update instance config, then the existing instance config is overwritten blindly.',
        ),
      ),
      freeInstanceAvailability: v.pipe(
        v.picklist([
          'FREE_INSTANCE_AVAILABILITY_UNSPECIFIED',
          'AVAILABLE',
          'UNSUPPORTED',
          'DISABLED',
          'QUOTA_EXCEEDED',
        ]),
        v.description(
          'Output only. Describes whether free instances are available to be created in this instance config.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. Therefore, you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
        ),
      ),
      leaderOptions: v.pipe(
        v.array(v.string()),
        v.description(
          'Allowed values of the "default_leader" schema option for databases in instances that use this instance configuration.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for the instance configuration. Values are of the form `projects//instanceConfigs/a-z*`.',
        ),
      ),
      optionalReplicas: v.pipe(
        v.array(ReplicaInfoSchema),
        v.description(
          'Output only. The available optional replicas to choose from for user managed configurations. Populated for Google managed configurations.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reconciling: v.pipe(
        v.boolean(),
        v.description(
          'Output only. If true, the instance config is being created or updated. If false, there are no ongoing operations for the instance config.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replicas: v.pipe(
        v.array(ReplicaInfoSchema),
        v.description(
          'The geographic placement of nodes in this instance configuration and their replication properties.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY']),
        v.description('Output only. The current instance config state.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A possible configuration for a Cloud Spanner instance. Configurations define the geographic placement of nodes and their replication.',
  ),
)

export type InstanceConfig = v.InferOutput<typeof InstanceConfigSchema>

export const InstanceOperationProgressSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'If set, the time at which this operation failed or was completed successfully.',
        ),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent completion of the operation. Values are between 0 and 100 inclusive.',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('Time the request was received.')),
    }),
  ),
  v.description(
    'Encapsulates progress related information for a Cloud Spanner long running instance operations.',
  ),
)

export type InstanceOperationProgress = v.InferOutput<typeof InstanceOperationProgressSchema>

export const CreateInstanceConfigMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description('The time at which this operation was cancelled.'),
      ),
      instanceConfig: v.pipe(
        InstanceConfigSchema,
        v.description('The target instance config end state.'),
      ),
      progress: v.pipe(
        InstanceOperationProgressSchema,
        v.description('The progress of the CreateInstanceConfig operation.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by CreateInstanceConfig.'),
)

export type CreateInstanceConfigMetadata = v.InferOutput<typeof CreateInstanceConfigMetadataSchema>

export const CreateInstanceConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      instanceConfig: v.pipe(
        InstanceConfigSchema,
        v.description(
          'Required. The InstanceConfig proto of the configuration to create. instance_config.name must be `/instanceConfigs/`. instance_config.base_config must be a Google managed configuration name, e.g. /instanceConfigs/us-east1, /instanceConfigs/nam3.',
        ),
      ),
      instanceConfigId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the instance config to create. Valid identifiers are of the form `custom-[-a-z0-9]*[a-z0-9]` and must be between 2 and 64 characters in length. The `custom-` prefix is required to avoid name conflicts with Google managed configurations.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'An option to validate, but not actually execute, a request, and provide the same response.',
        ),
      ),
    }),
  ),
  v.description('The request for CreateInstanceConfigRequest.'),
)

export type CreateInstanceConfigRequest = v.InferOutput<typeof CreateInstanceConfigRequestSchema>

export const FreeInstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      expireBehavior: v.pipe(
        v.picklist([
          'EXPIRE_BEHAVIOR_UNSPECIFIED',
          'FREE_TO_PROVISIONED',
          'REMOVE_AFTER_GRACE_PERIOD',
        ]),
        v.description(
          'Specifies the expiration behavior of a free instance. The default of ExpireBehavior is `REMOVE_AFTER_GRACE_PERIOD`. This can be modified during or after creation, and before expiration.',
        ),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp after which the instance will either be upgraded or scheduled for deletion after a grace period. ExpireBehavior is used to choose between upgrading or scheduling the free instance for deletion. This timestamp is set during the creation of a free instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      upgradeTime: v.pipe(
        v.string(),
        v.description(
          'Output only. If present, the timestamp at which the free instance was upgraded to a provisioned instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Free instance specific metadata that is kept even after an instance has been upgraded for tracking purposes.',
  ),
)

export type FreeInstanceMetadata = v.InferOutput<typeof FreeInstanceMetadataSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        v.string(),
        v.description(
          "Required. The name of the instance's configuration. Values are of the form `projects//instanceConfigs/`. See also InstanceConfig and ListInstanceConfigs.",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the instance was created.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Required. The descriptive name for this instance as it appears in UIs. Must be unique per project and between 4 and 30 characters in length.',
        ),
      ),
      endpointUris: v.pipe(
        v.array(v.string()),
        v.description('Deprecated. This field is not populated.'),
      ),
      freeInstanceMetadata: v.pipe(
        FreeInstanceMetadataSchema,
        v.description('Free instance metadata. Only populated for free instances.'),
      ),
      instanceType: v.pipe(
        v.picklist(['INSTANCE_TYPE_UNSPECIFIED', 'PROVISIONED', 'FREE_INSTANCE']),
        v.description('The `InstanceType` of the current instance.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. And so you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. A unique identifier for the instance, which cannot be changed after the instance is created. Values are of the form `projects//instances/a-z*[a-z0-9]`. The final segment of the name must be between 2 and 64 characters in length.',
        ),
      ),
      nodeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of nodes allocated to this instance. At most one of either node_count or processing_units should be present in the message. Users can set the node_count field to specify the target number of nodes allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
        ),
      ),
      processingUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of processing units allocated to this instance. At most one of processing_units or node_count should be present in the message. Users can set the processing_units field to specify the target number of processing units allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY']),
        v.description(
          'Output only. The current instance state. For CreateInstance, the state must be either omitted or set to `CREATING`. For UpdateInstance, the state must be either omitted or set to `READY`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the instance was most recently updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An isolated set of Cloud Spanner resources on which databases can be hosted.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const CreateInstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('The time at which this operation failed or was completed successfully.'),
      ),
      instance: v.pipe(InstanceSchema, v.description('The instance being created.')),
      startTime: v.pipe(
        v.string(),
        v.description('The time at which the CreateInstance request was received.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by CreateInstance.'),
)

export type CreateInstanceMetadata = v.InferOutput<typeof CreateInstanceMetadataSchema>

export const CreateInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      instance: v.pipe(
        InstanceSchema,
        v.description(
          'Required. The instance to create. The name may be omitted, but if specified must be `/instances/`.',
        ),
      ),
      instanceId: v.pipe(
        v.string(),
        v.description(
          'Required. The ID of the instance to create. Valid identifiers are of the form `a-z*[a-z0-9]` and must be between 2 and 64 characters in length.',
        ),
      ),
    }),
  ),
  v.description('The request for CreateInstance.'),
)

export type CreateInstanceRequest = v.InferOutput<typeof CreateInstanceRequestSchema>

export const CreateSessionRequestSchema = v.pipe(
  v.partial(
    v.object({ session: v.pipe(SessionSchema, v.description('Required. The session to create.')) }),
  ),
  v.description('The request for CreateSession.'),
)

export type CreateSessionRequest = v.InferOutput<typeof CreateSessionRequestSchema>

export const RestoreInfoSchema = v.pipe(
  v.partial(
    v.object({
      backupInfo: v.pipe(
        BackupInfoSchema,
        v.description(
          'Information about the backup used to restore the database. The backup may no longer exist.',
        ),
      ),
      sourceType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'BACKUP']),
        v.description('The type of the restore source.'),
      ),
    }),
  ),
  v.description('Information about the database restore.'),
)

export type RestoreInfo = v.InferOutput<typeof RestoreInfoSchema>

export const DatabaseSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. If exists, the time at which the database creation started.'),
        v.metadata({ readOnly: true }),
      ),
      databaseDialect: v.pipe(
        v.picklist(['DATABASE_DIALECT_UNSPECIFIED', 'GOOGLE_STANDARD_SQL', 'POSTGRESQL']),
        v.description('Output only. The dialect of the Cloud Spanner Database.'),
        v.metadata({ readOnly: true }),
      ),
      defaultLeader: v.pipe(
        v.string(),
        v.description(
          "Output only. The read-write region which contains the database's leader replicas. This is the same as the value of default_leader database option set using DatabaseAdmin.CreateDatabase or DatabaseAdmin.UpdateDatabaseDdl. If not explicitly set, this is empty.",
        ),
        v.metadata({ readOnly: true }),
      ),
      earliestVersionTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Earliest timestamp at which older versions of the data can be read. This value is continuously updated by Cloud Spanner and becomes stale the moment it is queried. If you are using this value to recover data, make sure to account for the time from the moment when the value is queried to the moment when you initiate the recovery.',
        ),
        v.metadata({ readOnly: true }),
      ),
      enableDropProtection: v.pipe(
        v.boolean(),
        v.description(
          'Whether drop protection is enabled for this database. Defaults to false, if not set.',
        ),
      ),
      encryptionConfig: v.pipe(
        EncryptionConfigSchema,
        v.description(
          'Output only. For databases that are using customer managed encryption, this field contains the encryption configuration for the database. For databases that are using Google default or other types of encryption, this field is empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      encryptionInfo: v.pipe(
        v.array(EncryptionInfoSchema),
        v.description(
          "Output only. For databases that are using customer managed encryption, this field contains the encryption information for the database, such as all Cloud KMS key versions that are in use. The `encryption_status' field inside of each `EncryptionInfo` is not populated. For databases that are using Google default or other types of encryption, this field is empty. This field is propagated lazily from the backend. There might be a delay from when a key version is being used and when it appears in this field.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the database. Values are of the form `projects//instances//databases/`, where `` is as specified in the `CREATE DATABASE` statement. This name can be passed to other API methods to identify the database.',
        ),
      ),
      reconciling: v.pipe(
        v.boolean(),
        v.description(
          'Output only. If true, the database is being updated. If false, there are no ongoing update operations for the database.',
        ),
        v.metadata({ readOnly: true }),
      ),
      restoreInfo: v.pipe(
        RestoreInfoSchema,
        v.description(
          'Output only. Applicable only for restored databases. Contains information about the restore source.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'READY', 'READY_OPTIMIZING']),
        v.description('Output only. The current database state.'),
        v.metadata({ readOnly: true }),
      ),
      versionRetentionPeriod: v.pipe(
        v.string(),
        v.description(
          'Output only. The period in which Cloud Spanner retains all versions of data for the database. This is the same as the value of version_retention_period database option set using UpdateDatabaseDdl. Defaults to 1 hour, if not set.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Cloud Spanner database.'),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DatabaseRoleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the database role. Values are of the form `projects//instances//databases//databaseRoles/` where `` is as specified in the `CREATE ROLE` DDL statement.',
        ),
      ),
    }),
  ),
  v.description('A Cloud Spanner database role.'),
)

export type DatabaseRole = v.InferOutput<typeof DatabaseRoleSchema>

export const DerivedMetricSchema = v.pipe(
  v.partial(
    v.object({
      denominator: v.pipe(
        LocalizedStringSchema,
        v.description('The name of the denominator metric. e.g. "rows".'),
      ),
      numerator: v.pipe(
        LocalizedStringSchema,
        v.description('The name of the numerator metric. e.g. "latency".'),
      ),
    }),
  ),
  v.description('A message representing a derived metric.'),
)

export type DerivedMetric = v.InferOutput<typeof DerivedMetricSchema>

export const DiagnosticMessageSchema = v.pipe(
  v.partial(
    v.object({
      info: v.pipe(
        LocalizedStringSchema,
        v.description('Information about this diagnostic information.'),
      ),
      metric: v.pipe(LocalizedStringSchema, v.description('The metric.')),
      metricSpecific: v.pipe(
        v.boolean(),
        v.description(
          'Whether this message is specific only for the current metric. By default Diagnostics are shown for all metrics, regardless which metric is the currently selected metric in the UI. However occasionally a metric will generate so many messages that the resulting visual clutter becomes overwhelming. In this case setting this to true, will show the diagnostic messages for that metric only if it is the currently selected metric.',
        ),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'INFO', 'WARNING', 'ERROR', 'FATAL']),
        v.description('The severity of the diagnostic message.'),
      ),
      shortMessage: v.pipe(LocalizedStringSchema, v.description('The short message.')),
    }),
  ),
  v.description('A message representing the key visualizer diagnostic messages.'),
)

export type DiagnosticMessage = v.InferOutput<typeof DiagnosticMessageSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

type TypeType = {
  arrayElementType?: TypeType | undefined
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
    | undefined
  protoTypeFqn?: string | undefined
  structType?: v.InferOutput<typeof StructTypeSchema> | undefined
  typeAnnotation?: 'TYPE_ANNOTATION_CODE_UNSPECIFIED' | 'PG_NUMERIC' | 'PG_JSONB' | undefined
}

export const TypeSchema: v.GenericSchema<TypeType> = v.pipe(
  v.partial(
    v.object({
      arrayElementType: v.pipe(
        v.lazy(() => TypeSchema),
        v.description(
          'If code == ARRAY, then `array_element_type` is the type of the array elements.',
        ),
      ),
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('Required. The TypeCode for this type.'),
      ),
      protoTypeFqn: v.pipe(
        v.string(),
        v.description(
          'If code == PROTO or code == ENUM, then `proto_type_fqn` is the fully qualified name of the proto type representing the proto/enum definition.',
        ),
      ),
      structType: v.pipe(
        v.lazy(() => StructTypeSchema),
        v.description(
          "If code == STRUCT, then `struct_type` provides type information for the struct's fields.",
        ),
      ),
      typeAnnotation: v.pipe(
        v.picklist(['TYPE_ANNOTATION_CODE_UNSPECIFIED', 'PG_NUMERIC', 'PG_JSONB']),
        v.description(
          "The TypeAnnotationCode that disambiguates SQL type that Spanner will use to represent values of this type during query processing. This is necessary for some type codes because a single TypeCode can be mapped to different SQL types depending on the SQL dialect. type_annotation typically is not needed to process the content of a value (it doesn't affect serialization) and clients can ignore it on the read path.",
        ),
      ),
    }),
  ),
  v.description(
    '`Type` indicates the type of a Cloud Spanner value, as might be stored in a table cell or returned from an SQL query.',
  ),
)

export type Type = v.InferOutput<typeof TypeSchema>

type StructTypeType = { fields?: v.InferOutput<typeof FieldSchema>[] | undefined }

export const StructTypeSchema: v.GenericSchema<StructTypeType> = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(v.lazy(() => FieldSchema)),
        v.description(
          'The list of fields that make up this struct. Order is significant, because values of this struct type are represented as lists, where the order of field values matches the order of fields in the StructType. In turn, the order of fields matches the order of columns in a read request, or the order of fields in the `SELECT` clause of a query.',
        ),
      ),
    }),
  ),
  v.description('`StructType` defines the fields of a STRUCT type.'),
)

export type StructType = v.InferOutput<typeof StructTypeSchema>

type FieldType = { name?: string | undefined; type?: v.InferOutput<typeof TypeSchema> | undefined }

export const FieldSchema: v.GenericSchema<FieldType> = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the field. For reads, this is the column name. For SQL queries, it is the column alias (e.g., `"Word"` in the query `"SELECT \'hello\' AS Word"`), or the column name (e.g., `"ColName"` in the query `"SELECT ColName FROM Table"`). Some columns might have an empty name (e.g., `"SELECT UPPER(ColName)"`). Note that a query result can contain multiple fields with the same name.',
        ),
      ),
      type: v.pipe(
        v.lazy(() => TypeSchema),
        v.description('The type of the field.'),
      ),
    }),
  ),
  v.description('Message representing a single field of a struct.'),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const StatementSchema = v.pipe(
  v.partial(
    v.object({
      paramTypes: v.pipe(
        v.record(v.string(), TypeSchema),
        v.description(
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameter names and values that bind to placeholders in the DML string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
        ),
      ),
      sql: v.pipe(v.string(), v.description('Required. The DML string.')),
    }),
  ),
  v.description('A single DML statement.'),
)

export type Statement = v.InferOutput<typeof StatementSchema>

export const TransactionSelectorSchema = v.pipe(
  v.partial(
    v.object({
      begin: v.pipe(
        TransactionOptionsSchema,
        v.description(
          'Begin a new transaction and execute this read or SQL query in it. The transaction ID of the new transaction is returned in ResultSetMetadata.transaction, which is a Transaction.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Execute the read or SQL query in a previously-started transaction.'),
      ),
      singleUse: v.pipe(
        TransactionOptionsSchema,
        v.description(
          'Execute the read or SQL query in a temporary transaction. This is the most efficient way to execute a transaction that consists of a single SQL query.',
        ),
      ),
    }),
  ),
  v.description(
    'This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.',
  ),
)

export type TransactionSelector = v.InferOutput<typeof TransactionSelectorSchema>

export const ExecuteBatchDmlRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestOptions: v.pipe(
        RequestOptionsSchema,
        v.description('Common options for this request.'),
      ),
      seqno: v.pipe(
        v.string(),
        v.description(
          'Required. A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution.',
        ),
      ),
      statements: v.pipe(
        v.array(StatementSchema),
        v.description(
          'Required. The list of statements to execute in this batch. Statements are executed serially, such that the effects of statement `i` are visible to statement `i+1`. Each statement must be a DML statement. Execution stops at the first failed statement; the remaining statements are not executed. Callers must provide at least one statement.',
        ),
      ),
      transaction: v.pipe(
        TransactionSelectorSchema,
        v.description(
          'Required. The transaction to use. Must be a read-write transaction. To protect against replays, single-use transactions are not supported. The caller must either supply an existing transaction ID or begin a new transaction.',
        ),
      ),
    }),
  ),
  v.description('The request for ExecuteBatchDml.'),
)

export type ExecuteBatchDmlRequest = v.InferOutput<typeof ExecuteBatchDmlRequestSchema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          '`id` may be used to identify the transaction in subsequent Read, ExecuteSql, Commit, or Rollback calls. Single-use read-only transactions do not have IDs, because single-use transactions do not support multiple requests.',
        ),
      ),
      readTimestamp: v.pipe(
        v.string(),
        v.description(
          'For snapshot read-only transactions, the read timestamp chosen for the transaction. Not returned by default: see TransactionOptions.ReadOnly.return_read_timestamp. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
        ),
      ),
    }),
  ),
  v.description('A transaction.'),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const ResultSetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      rowType: v.pipe(
        StructTypeSchema,
        v.description(
          'Indicates the field names and types for the rows in the result set. For example, a SQL query like `"SELECT UserId, UserName FROM Users"` could return a `row_type` value like: "fields": [ { "name": "UserId", "type": { "code": "INT64" } }, { "name": "UserName", "type": { "code": "STRING" } }, ]',
        ),
      ),
      transaction: v.pipe(
        TransactionSchema,
        v.description(
          'If the read or SQL query began a transaction as a side-effect, the information about the new transaction is yielded here.',
        ),
      ),
      undeclaredParameters: v.pipe(
        StructTypeSchema,
        v.description(
          'A SQL query can be parameterized. In PLAN mode, these parameters can be undeclared. This indicates the field names and types for those undeclared parameters in the SQL query. For example, a SQL query like `"SELECT * FROM Users where UserId = @userId and UserName = @userName "` could return a `undeclared_parameters` value like: "fields": [ { "name": "UserId", "type": { "code": "INT64" } }, { "name": "UserName", "type": { "code": "STRING" } }, ]',
        ),
      ),
    }),
  ),
  v.description('Metadata about a ResultSet or PartialResultSet.'),
)

export type ResultSetMetadata = v.InferOutput<typeof ResultSetMetadataSchema>

export const ShortRepresentationSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A string representation of the expression subtree rooted at this node.'),
      ),
      subqueries: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'A mapping of (subquery variable name) -> (subquery node id) for cases where the `description` string of this node references a `SCALAR` subquery contained in the expression subtree rooted at this node. The referenced `SCALAR` subquery may not necessarily be a direct child of this node.',
        ),
      ),
    }),
  ),
  v.description(
    'Condensed representation of a node and its subtree. Only present for `SCALAR` PlanNode(s).',
  ),
)

export type ShortRepresentation = v.InferOutput<typeof ShortRepresentationSchema>

export const PlanNodeSchema = v.pipe(
  v.partial(
    v.object({
      childLinks: v.pipe(
        v.array(ChildLinkSchema),
        v.description('List of child node `index`es and their relationship to this parent.'),
      ),
      displayName: v.pipe(v.string(), v.description('The display name for the node.')),
      executionStats: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'The execution statistics associated with the node, contained in a group of key-value pairs. Only present if the plan was returned as a result of a profile query. For example, number of executions, number of rows/time per execution etc.',
        ),
      ),
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The `PlanNode`'s index in node list."),
      ),
      kind: v.pipe(
        v.picklist(['KIND_UNSPECIFIED', 'RELATIONAL', 'SCALAR']),
        v.description(
          'Used to determine the type of node. May be needed for visualizing different kinds of nodes differently. For example, If the node is a SCALAR node, it will have a condensed representation which can be used to directly embed a description of the node in its parent.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Attributes relevant to the node contained in a group of key-value pairs. For example, a Parameter Reference node could have the following information in its metadata: { "parameter_reference": "param1", "parameter_type": "array" }',
        ),
      ),
      shortRepresentation: v.pipe(
        ShortRepresentationSchema,
        v.description('Condensed representation for SCALAR nodes.'),
      ),
    }),
  ),
  v.description('Node information for nodes appearing in a QueryPlan.plan_nodes.'),
)

export type PlanNode = v.InferOutput<typeof PlanNodeSchema>

export const QueryPlanSchema = v.pipe(
  v.partial(
    v.object({
      planNodes: v.pipe(
        v.array(PlanNodeSchema),
        v.description(
          "The nodes in the query plan. Plan nodes are returned in pre-order starting with the plan root. Each PlanNode's `id` corresponds to its index in `plan_nodes`.",
        ),
      ),
    }),
  ),
  v.description('Contains an ordered list of nodes appearing in the query plan.'),
)

export type QueryPlan = v.InferOutput<typeof QueryPlanSchema>

export const ResultSetStatsSchema = v.pipe(
  v.partial(
    v.object({
      queryPlan: v.pipe(
        QueryPlanSchema,
        v.description('QueryPlan for the query associated with this result.'),
      ),
      queryStats: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Aggregated statistics from the execution of the query. Only present when the query is profiled. For example, a query could return the statistics as follows: { "rows_returned": "3", "elapsed_time": "1.22 secs", "cpu_time": "1.19 secs" }',
        ),
      ),
      rowCountExact: v.pipe(
        v.string(),
        v.description('Standard DML returns an exact count of rows that were modified.'),
      ),
      rowCountLowerBound: v.pipe(
        v.string(),
        v.description(
          'Partitioned DML does not offer exactly-once semantics, so it returns a lower bound of the rows modified.',
        ),
      ),
    }),
  ),
  v.description('Additional statistics about a ResultSet or PartialResultSet.'),
)

export type ResultSetStats = v.InferOutput<typeof ResultSetStatsSchema>

export const ResultSetSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(
        ResultSetMetadataSchema,
        v.description('Metadata about the result set, such as row type information.'),
      ),
      rows: v.pipe(
        v.array(v.array(v.any())),
        v.description(
          'Each element in `rows` is a row whose format is defined by metadata.row_type. The ith element in each row matches the ith field in metadata.row_type. Elements are encoded based on type as described here.',
        ),
      ),
      stats: v.pipe(
        ResultSetStatsSchema,
        v.description(
          'Query plan and execution statistics for the SQL statement that produced this result set. These can be requested by setting ExecuteSqlRequest.query_mode. DML statements always produce stats containing the number of rows modified, unless executed using the ExecuteSqlRequest.QueryMode.PLAN ExecuteSqlRequest.query_mode. Other fields may or may not be populated, based on the ExecuteSqlRequest.query_mode.',
        ),
      ),
    }),
  ),
  v.description('Results from Read or ExecuteSql.'),
)

export type ResultSet = v.InferOutput<typeof ResultSetSchema>

export const ExecuteBatchDmlResponseSchema = v.pipe(
  v.partial(
    v.object({
      resultSets: v.pipe(
        v.array(ResultSetSchema),
        v.description(
          'One ResultSet for each statement in the request that ran successfully, in the same order as the statements in the request. Each ResultSet does not contain any rows. The ResultSetStats in each ResultSet contain the number of rows modified by the statement. Only the first ResultSet in the response contains valid ResultSetMetadata.',
        ),
      ),
      status: v.pipe(
        StatusSchema,
        v.description(
          'If all DML statements are executed successfully, the status is `OK`. Otherwise, the error status of the first failed statement.',
        ),
      ),
    }),
  ),
  v.description(
    'The response for ExecuteBatchDml. Contains a list of ResultSet messages, one for each DML statement that has successfully executed, in the same order as the statements in the request. If a statement fails, the status in the response body identifies the cause of the failure. To check for DML statements that failed, use the following approach: 1. Check the status in the response message. The google.rpc.Code enum value `OK` indicates that all statements were executed successfully. 2. If the status was not `OK`, check the number of result sets in the response. If the response contains `N` ResultSet messages, then statement `N+1` in the request failed. Example 1: * Request: 5 DML statements, all executed successfully. * Response: 5 ResultSet messages, with the status `OK`. Example 2: * Request: 5 DML statements. The third statement has a syntax error. * Response: 2 ResultSet messages, and a syntax error (`INVALID_ARGUMENT`) status. The number of ResultSet messages indicates that the third statement failed, and the fourth and fifth statements were not executed.',
  ),
)

export type ExecuteBatchDmlResponse = v.InferOutput<typeof ExecuteBatchDmlResponseSchema>

export const QueryOptionsSchema = v.pipe(
  v.partial(
    v.object({
      optimizerStatisticsPackage: v.pipe(
        v.string(),
        v.description(
          'An option to control the selection of optimizer statistics package. This parameter allows individual queries to use a different query optimizer statistics package. Specifying `latest` as a value instructs Cloud Spanner to use the latest generated statistics package. If not specified, Cloud Spanner uses the statistics package set at the database level options, or the latest package if the database option is not set. The statistics package requested by the query has to be exempt from garbage collection. This can be achieved with the following DDL statement: ``` ALTER STATISTICS SET OPTIONS (allow_gc=false) ``` The list of available statistics packages can be queried from `INFORMATION_SCHEMA.SPANNER_STATISTICS`. Executing a SQL statement with an invalid optimizer statistics package or with a statistics package that allows garbage collection fails with an `INVALID_ARGUMENT` error.',
        ),
      ),
      optimizerVersion: v.pipe(
        v.string(),
        v.description(
          'An option to control the selection of optimizer version. This parameter allows individual queries to pick different query optimizer versions. Specifying `latest` as a value instructs Cloud Spanner to use the latest supported query optimizer version. If not specified, Cloud Spanner uses the optimizer version set at the database level options. Any other positive integer (from the list of supported optimizer versions) overrides the default optimizer version for query execution. The list of supported optimizer versions can be queried from SPANNER_SYS.SUPPORTED_OPTIMIZER_VERSIONS. Executing a SQL statement with an invalid optimizer version fails with an `INVALID_ARGUMENT` error. See https://cloud.google.com/spanner/docs/query-optimizer/manage-query-optimizer for more information on managing the query optimizer. The `optimizer_version` statement hint has precedence over this setting.',
        ),
      ),
    }),
  ),
  v.description('Query optimizer configuration.'),
)

export type QueryOptions = v.InferOutput<typeof QueryOptionsSchema>

export const ExecuteSqlRequestSchema = v.pipe(
  v.partial(
    v.object({
      dataBoostEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If this is for a partitioned query and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
        ),
      ),
      paramTypes: v.pipe(
        v.record(v.string(), TypeSchema),
        v.description(
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names must conform to the naming requirements of identifiers as specified at https://cloud.google.com/spanner/docs/lexical#identifiers. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
        ),
      ),
      partitionToken: v.pipe(
        v.string(),
        v.description(
          'If present, results will be restricted to the specified partition previously created using PartitionQuery(). There must be an exact match for the values of fields common to this message and the PartitionQueryRequest message used to create this partition_token.',
        ),
      ),
      queryMode: v.pipe(
        v.picklist(['NORMAL', 'PLAN', 'PROFILE']),
        v.description(
          'Used to control the amount of debugging information returned in ResultSetStats. If partition_token is set, query_mode can only be set to QueryMode.NORMAL.',
        ),
      ),
      queryOptions: v.pipe(
        QueryOptionsSchema,
        v.description('Query optimizer configuration to use for the given query.'),
      ),
      requestOptions: v.pipe(
        RequestOptionsSchema,
        v.description('Common options for this request.'),
      ),
      resumeToken: v.pipe(
        v.string(),
        v.description(
          'If this request is resuming a previously interrupted SQL statement execution, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new SQL statement execution to resume where the last one left off. The rest of the request parameters must exactly match the request that yielded this token.',
        ),
      ),
      seqno: v.pipe(
        v.string(),
        v.description(
          'A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution. Required for DML statements. Ignored for queries.',
        ),
      ),
      sql: v.pipe(v.string(), v.description('Required. The SQL string.')),
      transaction: v.pipe(
        TransactionSelectorSchema,
        v.description(
          'The transaction to use. For queries, if none is provided, the default is a temporary read-only transaction with strong concurrency. Standard DML statements require a read-write transaction. To protect against replays, single-use transactions are not supported. The caller must either supply an existing transaction ID or begin a new transaction. Partitioned DML requires an existing Partitioned DML transaction ID.',
        ),
      ),
    }),
  ),
  v.description('The request for ExecuteSql and ExecuteStreamingSql.'),
)

export type ExecuteSqlRequest = v.InferOutput<typeof ExecuteSqlRequestSchema>

export const GetDatabaseDdlResponseSchema = v.pipe(
  v.partial(
    v.object({
      protoDescriptors: v.pipe(
        v.string(),
        v.description(
          'Proto descriptors stored in the database. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
        ),
      ),
      statements: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of formatted DDL statements defining the schema of the database specified in the request.',
        ),
      ),
    }),
  ),
  v.description('The response for GetDatabaseDdl.'),
)

export type GetDatabaseDdlResponse = v.InferOutput<typeof GetDatabaseDdlResponseSchema>

export const GetPolicyOptionsSchema = v.pipe(
  v.partial(
    v.object({
      requestedPolicyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description('Encapsulates settings provided to GetIamPolicy.'),
)

export type GetPolicyOptions = v.InferOutput<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      options: v.pipe(
        GetPolicyOptionsSchema,
        v.description(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      ),
    }),
  ),
  v.description('Request message for `GetIamPolicy` method.'),
)

export type GetIamPolicyRequest = v.InferOutput<typeof GetIamPolicyRequestSchema>

export const IndexedHotKeySchema = v.pipe(
  v.partial(
    v.object({
      sparseHotKeys: v.pipe(
        v.record(
          v.string(),
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'A (sparse) mapping from key bucket index to the index of the specific hot row key for that key bucket. The index of the hot row key can be translated to the actual row key via the ScanData.VisualizationData.indexed_keys repeated field.',
        ),
      ),
    }),
  ),
  v.description(
    'A message representing a (sparse) collection of hot keys for specific key buckets.',
  ),
)

export type IndexedHotKey = v.InferOutput<typeof IndexedHotKeySchema>

export const KeyRangeInfoSchema = v.pipe(
  v.partial(
    v.object({
      contextValues: v.pipe(
        v.array(ContextValueSchema),
        v.description('The list of context values for this key range.'),
      ),
      endKeyIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the end key in indexed_keys.'),
      ),
      info: v.pipe(
        LocalizedStringSchema,
        v.description('Information about this key range, for all metrics.'),
      ),
      keysCount: v.pipe(v.string(), v.description('The number of keys this range covers.')),
      metric: v.pipe(
        LocalizedStringSchema,
        v.description('The name of the metric. e.g. "latency".'),
      ),
      startKeyIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the start key in indexed_keys.'),
      ),
      timeOffset: v.pipe(
        v.string(),
        v.description('The time offset. This is the time since the start of the time interval.'),
      ),
      unit: v.pipe(
        LocalizedStringSchema,
        v.description(
          'The unit of the metric. This is an unstructured field and will be mapped as is to the user.',
        ),
      ),
      value: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The value of the metric.'),
      ),
    }),
  ),
  v.description('A message representing information for a key range (possibly one key).'),
)

export type KeyRangeInfo = v.InferOutput<typeof KeyRangeInfoSchema>

export const KeyRangeInfosSchema = v.pipe(
  v.partial(
    v.object({
      infos: v.pipe(
        v.array(KeyRangeInfoSchema),
        v.description('The list individual KeyRangeInfos.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total size of the list of all KeyRangeInfos. This may be larger than the number of repeated messages above. If that is the case, this number may be used to determine how many are not being shown.',
        ),
      ),
    }),
  ),
  v.description('A message representing a list of specific information for multiple key ranges.'),
)

export type KeyRangeInfos = v.InferOutput<typeof KeyRangeInfosSchema>

export const IndexedKeyRangeInfosSchema = v.pipe(
  v.partial(
    v.object({
      keyRangeInfos: v.pipe(
        v.record(v.string(), KeyRangeInfosSchema),
        v.description(
          'A (sparse) mapping from key bucket index to the KeyRangeInfos for that key bucket.',
        ),
      ),
    }),
  ),
  v.description(
    'A message representing a (sparse) collection of KeyRangeInfos for specific key buckets.',
  ),
)

export type IndexedKeyRangeInfos = v.InferOutput<typeof IndexedKeyRangeInfosSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListBackupOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListBackupOperations call to fetch more of the matching metadata.',
        ),
      ),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description(
          "The list of matching backup long-running operations. Each operation's name will be prefixed by the backup's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that are pending or have completed/failed/canceled within the last 7 days. Operations returned are ordered by `operation.metadata.value.progress.start_time` in descending order starting from the most recently started operation.",
        ),
      ),
    }),
  ),
  v.description('The response for ListBackupOperations.'),
)

export type ListBackupOperationsResponse = v.InferOutput<typeof ListBackupOperationsResponseSchema>

export const ListBackupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      backups: v.pipe(
        v.array(BackupSchema),
        v.description(
          'The list of matching backups. Backups returned are ordered by `create_time` in descending order, starting from the most recent `create_time`.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
        ),
      ),
    }),
  ),
  v.description('The response for ListBackups.'),
)

export type ListBackupsResponse = v.InferOutput<typeof ListBackupsResponseSchema>

export const ListDatabaseOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListDatabaseOperations call to fetch more of the matching metadata.',
        ),
      ),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description(
          "The list of matching database long-running operations. Each operation's name will be prefixed by the database's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
        ),
      ),
    }),
  ),
  v.description('The response for ListDatabaseOperations.'),
)

export type ListDatabaseOperationsResponse = v.InferOutput<
  typeof ListDatabaseOperationsResponseSchema
>

export const ListDatabaseRolesResponseSchema = v.pipe(
  v.partial(
    v.object({
      databaseRoles: v.pipe(
        v.array(DatabaseRoleSchema),
        v.description('Database roles that matched the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListDatabaseRoles call to fetch more of the matching roles.',
        ),
      ),
    }),
  ),
  v.description('The response for ListDatabaseRoles.'),
)

export type ListDatabaseRolesResponse = v.InferOutput<typeof ListDatabaseRolesResponseSchema>

export const ListDatabasesResponseSchema = v.pipe(
  v.partial(
    v.object({
      databases: v.pipe(
        v.array(DatabaseSchema),
        v.description('Databases that matched the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListDatabases call to fetch more of the matching databases.',
        ),
      ),
    }),
  ),
  v.description('The response for ListDatabases.'),
)

export type ListDatabasesResponse = v.InferOutput<typeof ListDatabasesResponseSchema>

export const ListInstanceConfigOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListInstanceConfigOperations call to fetch more of the matching metadata.',
        ),
      ),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description(
          "The list of matching instance config long-running operations. Each operation's name will be prefixed by the instance config's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
        ),
      ),
    }),
  ),
  v.description('The response for ListInstanceConfigOperations.'),
)

export type ListInstanceConfigOperationsResponse = v.InferOutput<
  typeof ListInstanceConfigOperationsResponseSchema
>

export const ListInstanceConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      instanceConfigs: v.pipe(
        v.array(InstanceConfigSchema),
        v.description('The list of requested instance configurations.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListInstanceConfigs call to fetch more of the matching instance configurations.',
        ),
      ),
    }),
  ),
  v.description('The response for ListInstanceConfigs.'),
)

export type ListInstanceConfigsResponse = v.InferOutput<typeof ListInstanceConfigsResponseSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(v.array(InstanceSchema), v.description('The list of requested instances.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListInstances call to fetch more of the matching instances.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of unreachable instances. It includes the names of instances whose metadata could not be retrieved within instance_deadline.',
        ),
      ),
    }),
  ),
  v.description('The response for ListInstances.'),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const MetricMatrixRowSchema = v.pipe(
  v.partial(
    v.object({
      cols: v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('The columns of the row.'),
      ),
    }),
  ),
  v.description('A message representing a row of a matrix of floats.'),
)

export type MetricMatrixRow = v.InferOutput<typeof MetricMatrixRowSchema>

export const MetricMatrixSchema = v.pipe(
  v.partial(
    v.object({
      rows: v.pipe(v.array(MetricMatrixRowSchema), v.description('The rows of the matrix.')),
    }),
  ),
  v.description('A message representing a matrix of floats.'),
)

export type MetricMatrix = v.InferOutput<typeof MetricMatrixSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      aggregation: v.pipe(
        v.picklist(['AGGREGATION_UNSPECIFIED', 'MAX', 'SUM']),
        v.description('The aggregation function used to aggregate each key bucket'),
      ),
      category: v.pipe(
        LocalizedStringSchema,
        v.description('The category of the metric, e.g. "Activity", "Alerts", "Reads", etc.'),
      ),
      derived: v.pipe(
        DerivedMetricSchema,
        v.description('The references to numerator and denominator metrics for a derived metric.'),
      ),
      displayLabel: v.pipe(
        LocalizedStringSchema,
        v.description('The displayed label of the metric.'),
      ),
      hasNonzeroData: v.pipe(
        v.boolean(),
        v.description('Whether the metric has any non-zero data.'),
      ),
      hotValue: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The value that is considered hot for the metric. On a per metric basis hotness signals high utilization and something that might potentially be a cause for concern by the end user. hot_value is used to calibrate and scale visual color scales.',
        ),
      ),
      indexedHotKeys: v.pipe(
        v.record(v.string(), IndexedHotKeySchema),
        v.description(
          'The (sparse) mapping from time index to an IndexedHotKey message, representing those time intervals for which there are hot keys.',
        ),
      ),
      indexedKeyRangeInfos: v.pipe(
        v.record(v.string(), IndexedKeyRangeInfosSchema),
        v.description(
          'The (sparse) mapping from time interval index to an IndexedKeyRangeInfos message, representing those time intervals for which there are informational messages concerning key ranges.',
        ),
      ),
      info: v.pipe(LocalizedStringSchema, v.description('Information about the metric.')),
      matrix: v.pipe(MetricMatrixSchema, v.description('The data for the metric as a matrix.')),
      unit: v.pipe(LocalizedStringSchema, v.description('The unit of the metric.')),
      visible: v.pipe(v.boolean(), v.description('Whether the metric is visible to the end user.')),
    }),
  ),
  v.description(
    'A message representing the actual monitoring data, values for each key bucket over time, of a metric.',
  ),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const PrefixNodeSchema = v.pipe(
  v.partial(
    v.object({
      dataSourceNode: v.pipe(
        v.boolean(),
        v.description('Whether this corresponds to a data_source name.'),
      ),
      depth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The depth in the prefix hierarchy.'),
      ),
      endIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the end key bucket of the range that this node spans.'),
      ),
      startIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The index of the start key bucket of the range that this node spans.'),
      ),
      word: v.pipe(v.string(), v.description('The string represented by the prefix node.')),
    }),
  ),
  v.description(
    'A message representing a key prefix node in the key prefix hierarchy. for eg. Bigtable keyspaces are lexicographically ordered mappings of keys to values. Keys often have a shared prefix structure where users use the keys to organize data. Eg ///employee In this case Keysight will possibly use one node for a company and reuse it for all employees that fall under the company. Doing so improves legibility in the UI.',
  ),
)

export type PrefixNode = v.InferOutput<typeof PrefixNodeSchema>

export const VisualizationDataSchema = v.partial(
  v.object({
    dataSourceEndToken: v.pipe(
      v.string(),
      v.description('The token signifying the end of a data_source.'),
    ),
    dataSourceSeparatorToken: v.pipe(
      v.string(),
      v.description(
        'The token delimiting a datasource name from the rest of a key in a data_source.',
      ),
    ),
    diagnosticMessages: v.pipe(
      v.array(DiagnosticMessageSchema),
      v.description('The list of messages (info, alerts, ...)'),
    ),
    endKeyStrings: v.pipe(
      v.array(v.string()),
      v.description(
        'We discretize the entire keyspace into buckets. Assuming each bucket has an inclusive keyrange and covers keys from k(i) ... k(n). In this case k(n) would be an end key for a given range. end_key_string is the collection of all such end keys',
      ),
    ),
    hasPii: v.pipe(v.boolean(), v.description('Whether this scan contains PII.')),
    indexedKeys: v.pipe(
      v.array(v.string()),
      v.description(
        'Keys of key ranges that contribute significantly to a given metric Can be thought of as heavy hitters.',
      ),
    ),
    keySeparator: v.pipe(v.string(), v.description('The token delimiting the key prefixes.')),
    keyUnit: v.pipe(
      v.picklist(['KEY_UNIT_UNSPECIFIED', 'KEY', 'CHUNK']),
      v.description("The unit for the key: e.g. 'key' or 'chunk'."),
    ),
    metrics: v.pipe(
      v.array(MetricSchema),
      v.description('The list of data objects for each metric.'),
    ),
    prefixNodes: v.pipe(
      v.array(PrefixNodeSchema),
      v.description('The list of extracted key prefix nodes used in the key prefix hierarchy.'),
    ),
  }),
)

export type VisualizationData = v.InferOutput<typeof VisualizationDataSchema>

export const ScanDataSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        VisualizationDataSchema,
        v.description(
          'Cloud Key Visualizer scan data. The range of time this information covers is captured via the above time range fields. Note, this field is not available to the ListScans method.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('The upper bound for when the contained data is defined.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'A range of time (inclusive) for when the contained data is defined. The lower bound for when the contained data is defined.',
        ),
      ),
    }),
  ),
  v.description(
    'ScanData contains Cloud Key Visualizer scan data used by the caller to construct a visualization.',
  ),
)

export type ScanData = v.InferOutput<typeof ScanDataSchema>

export const ScanSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('Additional information provided by the implementer.'),
      ),
      endTime: v.pipe(v.string(), v.description('The upper bound for when the scan is defined.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the scan, specific to the Database service implementing this interface.',
        ),
      ),
      scanData: v.pipe(
        ScanDataSchema,
        v.description(
          'Output only. Cloud Key Visualizer scan data. Note, this field is not available to the ListScans method.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'A range of time (inclusive) for when the scan is defined. The lower bound for when the scan is defined.',
        ),
      ),
    }),
  ),
  v.description('Scan is a structure which describes Cloud Key Visualizer scan information.'),
)

export type Scan = v.InferOutput<typeof ScanSchema>

export const ListScansResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      scans: v.pipe(
        v.array(ScanSchema),
        v.description('Available scans based on the list query parameters.'),
      ),
    }),
  ),
  v.description('Response method from the ListScans method.'),
)

export type ListScansResponse = v.InferOutput<typeof ListScansResponseSchema>

export const ListSessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          '`next_page_token` can be sent in a subsequent ListSessions call to fetch more of the matching sessions.',
        ),
      ),
      sessions: v.pipe(v.array(SessionSchema), v.description('The list of requested sessions.')),
    }),
  ),
  v.description('The response for ListSessions.'),
)

export type ListSessionsResponse = v.InferOutput<typeof ListSessionsResponseSchema>

export const OptimizeRestoredDatabaseMetadataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the restored database being optimized.')),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the post-restore optimizations.'),
      ),
    }),
  ),
  v.description(
    'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored database. This long-running operation is automatically created by the system after the successful completion of a database restore, and cannot be cancelled.',
  ),
)

export type OptimizeRestoredDatabaseMetadata = v.InferOutput<
  typeof OptimizeRestoredDatabaseMetadataSchema
>

export const PartialResultSetSchema = v.pipe(
  v.partial(
    v.object({
      chunkedValue: v.pipe(
        v.boolean(),
        v.description(
          'If true, then the final value in values is chunked, and must be combined with more values from subsequent `PartialResultSet`s to obtain a complete field value.',
        ),
      ),
      metadata: v.pipe(
        ResultSetMetadataSchema,
        v.description(
          'Metadata about the result set, such as row type information. Only present in the first response.',
        ),
      ),
      resumeToken: v.pipe(
        v.string(),
        v.description(
          'Streaming calls might be interrupted for a variety of reasons, such as TCP connection loss. If this occurs, the stream of results can be resumed by re-sending the original request and including `resume_token`. Note that executing any other transaction in the same session invalidates the token.',
        ),
      ),
      stats: v.pipe(
        ResultSetStatsSchema,
        v.description(
          'Query plan and execution statistics for the statement that produced this streaming result set. These can be requested by setting ExecuteSqlRequest.query_mode and are sent only once with the last response in the stream. This field will also be present in the last response for DML statements.',
        ),
      ),
      values: v.pipe(
        v.array(v.any()),
        v.description(
          'A streamed result set consists of a stream of values, which might be split into many `PartialResultSet` messages to accommodate large rows and/or large values. Every N complete values defines a row, where N is equal to the number of entries in metadata.row_type.fields. Most values are encoded based on type as described here. It is possible that the last value in values is "chunked", meaning that the rest of the value is sent in subsequent `PartialResultSet`(s). This is denoted by the chunked_value field. Two or more chunked values can be merged to form a complete value as follows: * `bool/number/null`: cannot be chunked * `string`: concatenate the strings * `list`: concatenate the lists. If the last element in a list is a `string`, `list`, or `object`, merge it with the first element in the next list by applying these rules recursively. * `object`: concatenate the (field name, field value) pairs. If a field name is duplicated, then apply these rules recursively to merge the field values. Some examples of merging: # Strings are concatenated. "foo", "bar" => "foobar" # Lists of non-strings are concatenated. [2, 3], [4] => [2, 3, 4] # Lists are concatenated, but the last and first elements are merged # because they are strings. ["a", "b"], ["c", "d"] => ["a", "bc", "d"] # Lists are concatenated, but the last and first elements are merged # because they are lists. Recursively, the last and first elements # of the inner lists are merged because they are strings. ["a", ["b", "c"]], [["d"], "e"] => ["a", ["b", "cd"], "e"] # Non-overlapping object fields are combined. {"a": "1"}, {"b": "2"} => {"a": "1", "b": 2"} # Overlapping object fields are merged. {"a": "1"}, {"a": "2"} => {"a": "12"} # Examples of merging objects containing lists of strings. {"a": ["1"]}, {"a": ["2"]} => {"a": ["12"]} For a more complete example, suppose a streaming SQL query is yielding a result set whose rows contain a single string field. The following `PartialResultSet`s might be yielded: { "metadata": { ... } "values": ["Hello", "W"] "chunked_value": true "resume_token": "Af65..." } { "values": ["orl"] "chunked_value": true } { "values": ["d"] "resume_token": "Zx1B..." } This sequence of `PartialResultSet`s encodes two rows, one containing the field value `"Hello"`, and a second containing the field value `"World" = "W" + "orl" + "d"`. Not all `PartialResultSet`s contain a `resume_token`. Execution can only be resumed from a previously yielded `resume_token`. For the above sequence of `PartialResultSet`s, resuming the query with `"resume_token": "Af65..."` will yield results from the `PartialResultSet` with value `["orl"]`.',
        ),
      ),
    }),
  ),
  v.description(
    'Partial results from a streaming read or SQL query. Streaming reads and SQL queries better tolerate large result sets, large rows, and large values, but are a little trickier to consume.',
  ),
)

export type PartialResultSet = v.InferOutput<typeof PartialResultSetSchema>

export const PartitionSchema = v.pipe(
  v.partial(
    v.object({
      partitionToken: v.pipe(
        v.string(),
        v.description(
          'This token can be passed to Read, StreamingRead, ExecuteSql, or ExecuteStreamingSql requests to restrict the results to those identified by this partition token.',
        ),
      ),
    }),
  ),
  v.description('Information returned for each partition returned in a PartitionResponse.'),
)

export type Partition = v.InferOutput<typeof PartitionSchema>

export const PartitionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxPartitions: v.pipe(
        v.string(),
        v.description(
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired maximum number of partitions to return. For example, this may be set to the number of workers available. The default for this option is currently 10,000. The maximum value is currently 200,000. This is only a hint. The actual number of partitions returned may be smaller or larger than this maximum count request.',
        ),
      ),
      partitionSizeBytes: v.pipe(
        v.string(),
        v.description(
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired data size for each partition generated. The default for this option is currently 1 GiB. This is only a hint. The actual size of each partition may be smaller or larger than this size request.',
        ),
      ),
    }),
  ),
  v.description('Options for a PartitionQueryRequest and PartitionReadRequest.'),
)

export type PartitionOptions = v.InferOutput<typeof PartitionOptionsSchema>

export const PartitionQueryRequestSchema = v.pipe(
  v.partial(
    v.object({
      paramTypes: v.pipe(
        v.record(v.string(), TypeSchema),
        v.description(
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL query parameters. See the definition of Type for more information about SQL types.',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description(
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
        ),
      ),
      partitionOptions: v.pipe(
        PartitionOptionsSchema,
        v.description('Additional options that affect how many partitions are created.'),
      ),
      sql: v.pipe(
        v.string(),
        v.description(
          'Required. The query request to generate partitions for. The request will fail if the query is not root partitionable. The query plan of a root partitionable query has a single distributed union operator. A distributed union operator conceptually divides one or more tables into multiple splits, remotely evaluates a subquery independently on each split, and then unions all results. This must not contain DML commands, such as INSERT, UPDATE, or DELETE. Use ExecuteStreamingSql with a PartitionedDml transaction for large, partition-friendly DML operations.',
        ),
      ),
      transaction: v.pipe(
        TransactionSelectorSchema,
        v.description(
          'Read only snapshot transactions are supported, read/write and single use transactions are not.',
        ),
      ),
    }),
  ),
  v.description('The request for PartitionQuery'),
)

export type PartitionQueryRequest = v.InferOutput<typeof PartitionQueryRequestSchema>

export const PartitionReadRequestSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(v.string()),
        v.description('The columns of table to be returned for each row matching this request.'),
      ),
      index: v.pipe(
        v.string(),
        v.description(
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
        ),
      ),
      keySet: v.pipe(
        KeySetSchema,
        v.description(
          'Required. `key_set` identifies the rows to be yielded. `key_set` names the primary keys of the rows in table to be yielded, unless index is present. If index is present, then key_set instead names index keys in index. It is not an error for the `key_set` to name rows that do not exist in the database. Read yields nothing for nonexistent rows.',
        ),
      ),
      partitionOptions: v.pipe(
        PartitionOptionsSchema,
        v.description('Additional options that affect how many partitions are created.'),
      ),
      table: v.pipe(
        v.string(),
        v.description('Required. The name of the table in the database to be read.'),
      ),
      transaction: v.pipe(
        TransactionSelectorSchema,
        v.description(
          'Read only snapshot transactions are supported, read/write and single use transactions are not.',
        ),
      ),
    }),
  ),
  v.description('The request for PartitionRead'),
)

export type PartitionReadRequest = v.InferOutput<typeof PartitionReadRequestSchema>

export const PartitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      partitions: v.pipe(
        v.array(PartitionSchema),
        v.description('Partitions created by this request.'),
      ),
      transaction: v.pipe(TransactionSchema, v.description('Transaction created by this request.')),
    }),
  ),
  v.description('The response for PartitionQuery or PartitionRead'),
)

export type PartitionResponse = v.InferOutput<typeof PartitionResponseSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ReadRequestSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. The columns of table to be returned for each row matching this request.',
        ),
      ),
      dataBoostEnabled: v.pipe(
        v.boolean(),
        v.description(
          'If this is for a partitioned read and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
        ),
      ),
      index: v.pipe(
        v.string(),
        v.description(
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
        ),
      ),
      keySet: v.pipe(
        KeySetSchema,
        v.description(
          'Required. `key_set` identifies the rows to be yielded. `key_set` names the primary keys of the rows in table to be yielded, unless index is present. If index is present, then key_set instead names index keys in index. If the partition_token field is empty, rows are yielded in table primary key order (if index is empty) or index key order (if index is non-empty). If the partition_token field is not empty, rows will be yielded in an unspecified order. It is not an error for the `key_set` to name rows that do not exist in the database. Read yields nothing for nonexistent rows.',
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.description(
          'If greater than zero, only the first `limit` rows are yielded. If `limit` is zero, the default is no limit. A limit cannot be specified if `partition_token` is set.',
        ),
      ),
      partitionToken: v.pipe(
        v.string(),
        v.description(
          'If present, results will be restricted to the specified partition previously created using PartitionRead(). There must be an exact match for the values of fields common to this message and the PartitionReadRequest message used to create this partition_token.',
        ),
      ),
      requestOptions: v.pipe(
        RequestOptionsSchema,
        v.description('Common options for this request.'),
      ),
      resumeToken: v.pipe(
        v.string(),
        v.description(
          'If this request is resuming a previously interrupted read, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new read to resume where the last read left off. The rest of the request parameters must exactly match the request that yielded this token.',
        ),
      ),
      table: v.pipe(
        v.string(),
        v.description('Required. The name of the table in the database to be read.'),
      ),
      transaction: v.pipe(
        TransactionSelectorSchema,
        v.description(
          'The transaction to use. If none is provided, the default is a temporary read-only transaction with strong concurrency.',
        ),
      ),
    }),
  ),
  v.description('The request for Read and StreamingRead.'),
)

export type ReadRequest = v.InferOutput<typeof ReadRequestSchema>

export const RestoreDatabaseEncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      encryptionType: v.pipe(
        v.picklist([
          'ENCRYPTION_TYPE_UNSPECIFIED',
          'USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION',
          'GOOGLE_DEFAULT_ENCRYPTION',
          'CUSTOMER_MANAGED_ENCRYPTION',
        ]),
        v.description('Required. The encryption type of the restored database.'),
      ),
      kmsKeyName: v.pipe(
        v.string(),
        v.description(
          'Optional. The Cloud KMS key that will be used to encrypt/decrypt the restored database. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
        ),
      ),
    }),
  ),
  v.description('Encryption configuration for the restored database.'),
)

export type RestoreDatabaseEncryptionConfig = v.InferOutput<
  typeof RestoreDatabaseEncryptionConfigSchema
>

export const RestoreDatabaseMetadataSchema = v.pipe(
  v.partial(
    v.object({
      backupInfo: v.pipe(
        BackupInfoSchema,
        v.description('Information about the backup used to restore the database.'),
      ),
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the database being created and restored to.'),
      ),
      optimizeDatabaseOperationName: v.pipe(
        v.string(),
        v.description(
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored database, and remove the dependency on the restore source. The name is of the form `projects//instances//databases//operations/` where the is the name of database being created and restored to. The metadata type of the long-running operation is OptimizeRestoredDatabaseMetadata. This long-running operation will be automatically created by the system after the RestoreDatabase long-running operation completes successfully. This operation will not be created if the restore was not successful.',
        ),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the RestoreDatabase operation.'),
      ),
      sourceType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'BACKUP']),
        v.description('The type of the restore source.'),
      ),
    }),
  ),
  v.description('Metadata type for the long-running operation returned by RestoreDatabase.'),
)

export type RestoreDatabaseMetadata = v.InferOutput<typeof RestoreDatabaseMetadataSchema>

export const RestoreDatabaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      backup: v.pipe(
        v.string(),
        v.description(
          'Name of the backup from which to restore. Values are of the form `projects//instances//backups/`.',
        ),
      ),
      databaseId: v.pipe(
        v.string(),
        v.description(
          'Required. The id of the database to create and restore to. This database must not already exist. The `database_id` appended to `parent` forms the full database name of the form `projects//instances//databases/`.',
        ),
      ),
      encryptionConfig: v.pipe(
        RestoreDatabaseEncryptionConfigSchema,
        v.description(
          'Optional. An encryption configuration describing the encryption type and key resources in Cloud KMS used to encrypt/decrypt the database to restore to. If this field is not specified, the restored database will use the same encryption configuration as the backup by default, namely encryption_type = `USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION`.',
        ),
      ),
    }),
  ),
  v.description('The request for RestoreDatabase.'),
)

export type RestoreDatabaseRequest = v.InferOutput<typeof RestoreDatabaseRequestSchema>

export const RollbackRequestSchema = v.pipe(
  v.partial(
    v.object({
      transactionId: v.pipe(v.string(), v.description('Required. The transaction to roll back.')),
    }),
  ),
  v.description('The request for Rollback.'),
)

export type RollbackRequest = v.InferOutput<typeof RollbackRequestSchema>

export const SetIamPolicyRequestSchema = v.pipe(
  v.partial(
    v.object({
      policy: v.pipe(
        PolicySchema,
        v.description(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      ),
    }),
  ),
  v.description('Request message for `SetIamPolicy` method.'),
)

export type SetIamPolicyRequest = v.InferOutput<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          "REQUIRED: The set of permissions to check for 'resource'. Permissions with wildcards (such as '*', 'spanner.*', 'spanner.instances.*') are not allowed.",
        ),
      ),
    }),
  ),
  v.description('Request message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsRequest = v.InferOutput<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
        ),
      ),
    }),
  ),
  v.description('Response message for `TestIamPermissions` method.'),
)

export type TestIamPermissionsResponse = v.InferOutput<typeof TestIamPermissionsResponseSchema>

export const UpdateDatabaseDdlMetadataSchema = v.pipe(
  v.partial(
    v.object({
      commitTimestamps: v.pipe(
        v.array(v.string()),
        v.description(
          'Reports the commit timestamps of all statements that have succeeded so far, where `commit_timestamps[i]` is the commit timestamp for the statement `statements[i]`.',
        ),
      ),
      database: v.pipe(v.string(), v.description('The database being modified.')),
      progress: v.pipe(
        v.array(OperationProgressSchema),
        v.description(
          'The progress of the UpdateDatabaseDdl operations. Currently, only index creation statements will have a continuously updating progress. For non-index creation statements, `progress[i]` will have start time and end time populated with commit timestamp of operation, as well as a progress of 100% once the operation has completed. `progress[i]` is the operation progress for `statements[i]`.',
        ),
      ),
      statements: v.pipe(
        v.array(v.string()),
        v.description(
          'For an update this list contains all the statements. For an individual statement, this list contains only that statement.',
        ),
      ),
      throttled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. When true, indicates that the operation is throttled e.g. due to resource constraints. When resources become available the operation will resume and this field will be false again.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by UpdateDatabaseDdl.'),
)

export type UpdateDatabaseDdlMetadata = v.InferOutput<typeof UpdateDatabaseDdlMetadataSchema>

export const UpdateDatabaseDdlRequestSchema = v.pipe(
  v.partial(
    v.object({
      operationId: v.pipe(
        v.string(),
        v.description(
          'If empty, the new update request is assigned an automatically-generated operation ID. Otherwise, `operation_id` is used to construct the name of the resulting Operation. Specifying an explicit operation ID simplifies determining whether the statements were executed in the event that the UpdateDatabaseDdl call is replayed, or the return value is otherwise lost: the database and `operation_id` fields can be combined to form the name of the resulting longrunning.Operation: `/operations/`. `operation_id` should be unique within the database, and must be a valid identifier: `a-z*`. Note that automatically-generated operation IDs always begin with an underscore. If the named operation already exists, UpdateDatabaseDdl returns `ALREADY_EXISTS`.',
        ),
      ),
      protoDescriptors: v.pipe(
        v.string(),
        v.description(
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
        ),
      ),
      statements: v.pipe(
        v.array(v.string()),
        v.description('Required. DDL statements to be applied to the database.'),
      ),
    }),
  ),
  v.description(
    'Enqueues the given DDL statements to be applied, in order but not necessarily all at once, to the database schema at some point (or points) in the future. The server checks that the statements are executable (syntactically valid, name tables that exist, etc.) before enqueueing them, but they may still fail upon later execution (e.g., if a statement from another batch of statements is applied first and it conflicts in some way, or if there is some data-related problem like a `NULL` value in a column to which `NOT NULL` would be added). If a statement fails, all subsequent statements in the batch are automatically cancelled. Each batch of statements is assigned a name which can be used with the Operations API to monitor progress. See the operation_id field for more details.',
  ),
)

export type UpdateDatabaseDdlRequest = v.InferOutput<typeof UpdateDatabaseDdlRequestSchema>

export const UpdateDatabaseRequestSchema = v.pipe(
  v.partial(
    v.object({
      database: v.pipe(
        DatabaseSchema,
        v.description(
          'Required. The database to update. The `name` field of the database is of the form `projects//instances//databases/`.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The list of fields to update. Currently, only `enable_drop_protection` field can be updated.',
        ),
      ),
    }),
  ),
  v.description('The request for UpdateDatabase.'),
)

export type UpdateDatabaseRequest = v.InferOutput<typeof UpdateDatabaseRequestSchema>

export const UpdateDatabaseMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is best-effort).',
        ),
      ),
      progress: v.pipe(
        OperationProgressSchema,
        v.description('The progress of the UpdateDatabase operation.'),
      ),
      request: v.pipe(
        UpdateDatabaseRequestSchema,
        v.description('The request for UpdateDatabase.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by UpdateDatabase.'),
)

export type UpdateDatabaseMetadata = v.InferOutput<typeof UpdateDatabaseMetadataSchema>

export const UpdateInstanceConfigMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description('The time at which this operation was cancelled.'),
      ),
      instanceConfig: v.pipe(
        InstanceConfigSchema,
        v.description('The desired instance config after updating.'),
      ),
      progress: v.pipe(
        InstanceOperationProgressSchema,
        v.description('The progress of the UpdateInstanceConfig operation.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by UpdateInstanceConfig.'),
)

export type UpdateInstanceConfigMetadata = v.InferOutput<typeof UpdateInstanceConfigMetadataSchema>

export const UpdateInstanceConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      instanceConfig: v.pipe(
        InstanceConfigSchema,
        v.description(
          'Required. The user instance config to update, which must always include the instance config name. Otherwise, only fields mentioned in update_mask need be included. To prevent conflicts of concurrent updates, etag can be used.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. A mask specifying which fields in InstanceConfig should be updated. The field mask must always be specified; this prevents any future fields in InstanceConfig from being erased accidentally by clients that do not know about them. Only display_name and labels can be updated.',
        ),
      ),
      validateOnly: v.pipe(
        v.boolean(),
        v.description(
          'An option to validate, but not actually execute, a request, and provide the same response.',
        ),
      ),
    }),
  ),
  v.description('The request for UpdateInstanceConfigRequest.'),
)

export type UpdateInstanceConfigRequest = v.InferOutput<typeof UpdateInstanceConfigRequestSchema>

export const UpdateInstanceMetadataSchema = v.pipe(
  v.partial(
    v.object({
      cancelTime: v.pipe(
        v.string(),
        v.description(
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('The time at which this operation failed or was completed successfully.'),
      ),
      instance: v.pipe(InstanceSchema, v.description('The desired end state of the update.')),
      startTime: v.pipe(
        v.string(),
        v.description('The time at which UpdateInstance request was received.'),
      ),
    }),
  ),
  v.description('Metadata type for the operation returned by UpdateInstance.'),
)

export type UpdateInstanceMetadata = v.InferOutput<typeof UpdateInstanceMetadataSchema>

export const UpdateInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      fieldMask: v.pipe(
        v.string(),
        v.description(
          'Required. A mask specifying which fields in Instance should be updated. The field mask must always be specified; this prevents any future fields in Instance from being erased accidentally by clients that do not know about them.',
        ),
      ),
      instance: v.pipe(
        InstanceSchema,
        v.description(
          'Required. The instance to update, which must always include the instance name. Otherwise, only fields mentioned in field_mask need be included.',
        ),
      ),
    }),
  ),
  v.description('The request for UpdateInstance.'),
)

export type UpdateInstanceRequest = v.InferOutput<typeof UpdateInstanceRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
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
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1DatabaseDdlHandler = defineHandler({
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GetDatabaseDdlResponseSchema,
})

export const patchV1DatabaseDdlHandler = defineHandler({
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UpdateDatabaseDdlRequestSchema,
  response: OperationSchema,
})

export const getV1DatabaseSessionsHandler = defineHandler({
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListSessionsResponseSchema,
})

export const postV1DatabaseSessionsHandler = defineHandler({
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateSessionRequestSchema,
  response: SessionSchema,
})

export const postV1DatabaseSessionsBatchCreateHandler = defineHandler({
  param: v.object({ database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchCreateSessionsRequestSchema,
  response: BatchCreateSessionsResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      etag: v.string(),
      validateOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const getV1NameScansHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endTime: v.string(),
      startTime: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'SUMMARY', 'FULL']),
    }),
  ),
  response: ScanSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1ParentHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'SUMMARY', 'FULL']),
    }),
  ),
  response: ListScansResponseSchema,
})

export const getV1ParentBackupOperationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListBackupOperationsResponseSchema,
})

export const getV1ParentBackupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListBackupsResponseSchema,
})

export const postV1ParentBackupsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      backupId: v.string(),
      'encryptionConfig.encryptionType': v.picklist([
        'ENCRYPTION_TYPE_UNSPECIFIED',
        'USE_DATABASE_ENCRYPTION',
        'GOOGLE_DEFAULT_ENCRYPTION',
        'CUSTOMER_MANAGED_ENCRYPTION',
      ]),
      'encryptionConfig.kmsKeyName': v.string(),
    }),
  ),
  json: BackupSchema,
  response: OperationSchema,
})

export const postV1ParentBackupsCopyHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CopyBackupRequestSchema,
  response: OperationSchema,
})

export const getV1ParentDatabaseOperationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDatabaseOperationsResponseSchema,
})

export const getV1ParentDatabaseRolesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDatabaseRolesResponseSchema,
})

export const getV1ParentDatabasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListDatabasesResponseSchema,
})

export const postV1ParentDatabasesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateDatabaseRequestSchema,
  response: OperationSchema,
})

export const postV1ParentDatabasesRestoreHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RestoreDatabaseRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstanceConfigOperationsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInstanceConfigOperationsResponseSchema,
})

export const getV1ParentInstanceConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInstanceConfigsResponseSchema,
})

export const postV1ParentInstanceConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateInstanceConfigRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      instanceDeadline: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CreateInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1ResourceGetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceSetIamPolicyHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetIamPolicyRequestSchema,
  response: PolicySchema,
})

export const postV1ResourceTestIamPermissionsHandler = defineHandler({
  param: v.object({ resource: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TestIamPermissionsRequestSchema,
  response: TestIamPermissionsResponseSchema,
})

export const postV1SessionBeginTransactionHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BeginTransactionRequestSchema,
  response: TransactionSchema,
})

export const postV1SessionCommitHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CommitRequestSchema,
  response: CommitResponseSchema,
})

export const postV1SessionExecuteBatchDmlHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExecuteBatchDmlRequestSchema,
  response: ExecuteBatchDmlResponseSchema,
})

export const postV1SessionExecuteSqlHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExecuteSqlRequestSchema,
  response: ResultSetSchema,
})

export const postV1SessionExecuteStreamingSqlHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ExecuteSqlRequestSchema,
  response: PartialResultSetSchema,
})

export const postV1SessionPartitionQueryHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PartitionQueryRequestSchema,
  response: PartitionResponseSchema,
})

export const postV1SessionPartitionReadHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PartitionReadRequestSchema,
  response: PartitionResponseSchema,
})

export const postV1SessionReadHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReadRequestSchema,
  response: ResultSetSchema,
})

export const postV1SessionRollbackHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RollbackRequestSchema,
  response: EmptySchema,
})

export const postV1SessionStreamingReadHandler = defineHandler({
  param: v.object({ session: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReadRequestSchema,
  response: PartialResultSetSchema,
})
