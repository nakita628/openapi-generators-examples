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

export const StatusSchema = Type.Object(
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
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const EncryptionInfoSchema = Type.Object(
  {
    encryptionStatus: Type.Optional(StatusSchema),
    encryptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_DEFAULT_ENCRYPTION'),
          Type.Literal('CUSTOMER_MANAGED_ENCRYPTION'),
        ],
        { description: 'Output only. The type of encryption.', readOnly: true },
      ),
    ),
    kmsKeyVersion: Type.Optional(
      Type.String({
        description:
          'Output only. A Cloud KMS key version that is being used to protect the database or backup.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EncryptionInfo',
    description: 'Encryption information for a Cloud Spanner database or backup.',
  },
)

export type EncryptionInfo = Static<typeof EncryptionInfoSchema>

export const BackupSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the CreateBackup request is received. If the request does not specify `version_time`, the `version_time` of the backup will be equivalent to the `create_time`.',
        readOnly: true,
      }),
    ),
    database: Type.Optional(
      Type.String({
        description:
          'Required for the CreateBackup operation. Name of the database from which this backup was created. This needs to be in the same instance as the backup. Values are of the form `projects//instances//databases/`.',
      }),
    ),
    databaseDialect: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_DIALECT_UNSPECIFIED'),
          Type.Literal('GOOGLE_STANDARD_SQL'),
          Type.Literal('POSTGRESQL'),
        ],
        {
          description: 'Output only. The database dialect information for the backup.',
          readOnly: true,
        },
      ),
    ),
    encryptionInfo: Type.Optional(EncryptionInfoSchema),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Required for the CreateBackup operation. The expiration time of the backup, with microseconds granularity that must be at least 6 hours and at most 366 days from the time the CreateBackup request is processed. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
      }),
    ),
    maxExpireTime: Type.Optional(
      Type.String({
        description:
          "Output only. The max allowed expiration time of the backup, with microseconds granularity. A backup's expiration time can be configured in multiple APIs: CreateBackup, UpdateBackup, CopyBackup. When updating or copying an existing backup, the expiration time specified must be less than `Backup.max_expire_time`.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only for the CreateBackup operation. Required for the UpdateBackup operation. A globally unique identifier for the backup which cannot be changed. Values are of the form `projects//instances//backups/a-z*[a-z0-9]` The final segment of the name must be between 2 and 60 characters in length. The backup is stored in the location(s) specified in the instance configuration of the instance containing the backup, identified by the prefix of the backup name of the form `projects//instances/`.',
      }),
    ),
    referencingBackups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of the destination backups being created by copying this source backup. The backup names are of the form `projects//instances//backups/`. Referencing backups may exist in different instances. The existence of any referencing backup prevents the backup from being deleted. When the copy operation is done (either successfully completed or cancelled or the destination backup is deleted), the reference to the backup is removed.',
        readOnly: true,
      }),
    ),
    referencingDatabases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The names of the restored databases that reference the backup. The database names are of the form `projects//instances//databases/`. Referencing databases may exist in different instances. The existence of any referencing database prevents the backup from being deleted. When a restored database from the backup enters the `READY` state, the reference to the backup is removed.',
        readOnly: true,
      }),
    ),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. Size of the backup in bytes.', readOnly: true }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('CREATING'), Type.Literal('READY')],
        { description: 'Output only. The current state of the backup.', readOnly: true },
      ),
    ),
    versionTime: Type.Optional(
      Type.String({
        description:
          'The backup will contain an externally consistent copy of the database at the timestamp specified by `version_time`. If `version_time` is not specified, the system will set `version_time` to the `create_time` of the backup.',
      }),
    ),
  },
  { ref: 'Backup', description: 'A backup of a Cloud Spanner database.' },
)

export type Backup = Static<typeof BackupSchema>

export const BackupInfoSchema = Type.Object(
  {
    backup: Type.Optional(Type.String({ description: 'Name of the backup.' })),
    createTime: Type.Optional(
      Type.String({ description: 'The time the CreateBackup request was received.' }),
    ),
    sourceDatabase: Type.Optional(
      Type.String({ description: 'Name of the database the backup was created from.' }),
    ),
    versionTime: Type.Optional(
      Type.String({
        description:
          'The backup contains an externally consistent copy of `source_database` at the timestamp specified by `version_time`. If the CreateBackup request did not specify `version_time`, the `version_time` of the backup is equivalent to the `create_time`.',
      }),
    ),
  },
  { ref: 'BackupInfo', description: 'Information about a backup.' },
)

export type BackupInfo = Static<typeof BackupInfoSchema>

export const SessionSchema = Type.Object(
  {
    approximateLastUseTime: Type.Optional(
      Type.String({
        description:
          'Output only. The approximate timestamp when the session is last used. It is typically earlier than the actual last use time.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp when the session is created.',
        readOnly: true,
      }),
    ),
    creatorRole: Type.Optional(
      Type.String({ description: 'The database role which created this session.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The labels for the session. * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`. * No more than 64 labels can be associated with a given session. See https://goo.gl/xmQnxf for more information on and examples of labels.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The name of the session. This is always system-assigned.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Session', description: 'A session in the Cloud Spanner API.' },
)

export type Session = Static<typeof SessionSchema>

export const BatchCreateSessionsRequestSchema = Type.Object(
  {
    sessionCount: Type.Optional(
      Type.Integer({
        description:
          'Required. The number of sessions to be created in this batch call. The API may return fewer than the requested number of sessions. If a specific number of sessions are desired, the client can make additional calls to BatchCreateSessions (adjusting session_count as necessary).',
      }),
    ),
    sessionTemplate: Type.Optional(SessionSchema),
  },
  { ref: 'BatchCreateSessionsRequest', description: 'The request for BatchCreateSessions.' },
)

export type BatchCreateSessionsRequest = Static<typeof BatchCreateSessionsRequestSchema>

export const BatchCreateSessionsResponseSchema = Type.Object(
  {
    session: Type.Optional(
      Type.Array(SessionSchema, { description: 'The freshly created sessions.' }),
    ),
  },
  { ref: 'BatchCreateSessionsResponse', description: 'The response for BatchCreateSessions.' },
)

export type BatchCreateSessionsResponse = Static<typeof BatchCreateSessionsResponseSchema>

export const PartitionedDmlSchema = Type.Object(
  {},
  { ref: 'PartitionedDml', description: 'Message type to initiate a Partitioned DML transaction.' },
)

export type PartitionedDml = Static<typeof PartitionedDmlSchema>

export const ReadOnlySchema = Type.Object(
  {
    exactStaleness: Type.Optional(
      Type.String({
        description:
          "Executes all reads at a timestamp that is `exact_staleness` old. The timestamp is chosen soon after the read is started. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading at nearby replicas without the distributed timestamp negotiation overhead of `max_staleness`.",
      }),
    ),
    maxStaleness: Type.Optional(
      Type.String({
        description:
          "Read data at a timestamp >= `NOW - max_staleness` seconds. Guarantees that all writes that have committed more than the specified number of seconds ago are visible. Because Cloud Spanner chooses the exact timestamp, this mode works even if the client's local clock is substantially skewed from Cloud Spanner commit timestamps. Useful for reading the freshest data available at a nearby replica, while bounding the possible staleness if the local replica has fallen behind. Note that this option can only be used in single-use transactions.",
      }),
    ),
    minReadTimestamp: Type.Optional(
      Type.String({
        description:
          'Executes all reads at a timestamp >= `min_read_timestamp`. This is useful for requesting fresher data than some previous read, or data that is fresh enough to observe the effects of some previously committed transaction whose timestamp is known. Note that this option can only be used in single-use transactions. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      }),
    ),
    readTimestamp: Type.Optional(
      Type.String({
        description:
          'Executes all reads at the given timestamp. Unlike other modes, reads at a specific timestamp are repeatable; the same read at the same timestamp always returns the same data. If the timestamp is in the future, the read will block until the specified timestamp, modulo the read\'s deadline. Useful for large scale consistent reads such as mapreduces, or for coordinating many reads against a consistent snapshot of the data. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      }),
    ),
    returnReadTimestamp: Type.Optional(
      Type.Boolean({
        description:
          'If true, the Cloud Spanner-selected read timestamp is included in the Transaction message that describes the transaction.',
      }),
    ),
    strong: Type.Optional(
      Type.Boolean({
        description: 'Read at a timestamp where all previously committed transactions are visible.',
      }),
    ),
  },
  { ref: 'ReadOnly', description: 'Message type to initiate a read-only transaction.' },
)

export type ReadOnly = Static<typeof ReadOnlySchema>

export const ReadWriteSchema = Type.Object(
  {
    readLockMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('READ_LOCK_MODE_UNSPECIFIED'),
          Type.Literal('PESSIMISTIC'),
          Type.Literal('OPTIMISTIC'),
        ],
        { description: 'Read lock mode for the transaction.' },
      ),
    ),
  },
  {
    ref: 'ReadWrite',
    description:
      'Message type to initiate a read-write transaction. Currently this transaction type has no options.',
  },
)

export type ReadWrite = Static<typeof ReadWriteSchema>

export const TransactionOptionsSchema = Type.Object(
  {
    partitionedDml: Type.Optional(PartitionedDmlSchema),
    readOnly: Type.Optional(ReadOnlySchema),
    readWrite: Type.Optional(ReadWriteSchema),
  },
  {
    ref: 'TransactionOptions',
    description:
      'Transactions: Each session can have at most one active transaction at a time (note that standalone reads and queries use a transaction internally and do count towards the one transaction limit). After the active transaction is completed, the session can immediately be re-used for the next transaction. It is not necessary to create a new session for each transaction. Transaction modes: Cloud Spanner supports three transaction modes: 1. Locking read-write. This type of transaction is the only way to write data into Cloud Spanner. These transactions rely on pessimistic locking and, if necessary, two-phase commit. Locking read-write transactions may abort, requiring the application to retry. 2. Snapshot read-only. Snapshot read-only transactions provide guaranteed consistency across several reads, but do not allow writes. Snapshot read-only transactions can be configured to read at timestamps in the past, or configured to perform a strong read (where Spanner will select a timestamp such that the read is guaranteed to see the effects of all transactions that have committed before the start of the read). Snapshot read-only transactions do not need to be committed. Queries on change streams must be performed with the snapshot read-only transaction mode, specifying a strong read. Please see TransactionOptions.ReadOnly.strong for more details. 3. Partitioned DML. This type of transaction is used to execute a single Partitioned DML statement. Partitioned DML partitions the key space and runs the DML statement over each partition in parallel using separate, internal transactions that commit independently. Partitioned DML transactions do not need to be committed. For transactions that only read, snapshot read-only transactions provide simpler semantics and are almost always faster. In particular, read-only transactions do not take locks, so they do not conflict with read-write transactions. As a consequence of not taking locks, they also do not abort, so retry loops are not needed. Transactions may only read-write data in a single database. They may, however, read-write data in different tables within that database. Locking read-write transactions: Locking transactions may be used to atomically read-modify-write data anywhere in a database. This type of transaction is externally consistent. Clients should attempt to minimize the amount of time a transaction is active. Faster transactions commit with higher probability and cause less contention. Cloud Spanner attempts to keep read locks active as long as the transaction continues to do reads, and the transaction has not been terminated by Commit or Rollback. Long periods of inactivity at the client may cause Cloud Spanner to release a transaction\'s locks and abort it. Conceptually, a read-write transaction consists of zero or more reads or SQL statements followed by Commit. At any time before Commit, the client can send a Rollback request to abort the transaction. Semantics: Cloud Spanner can commit the transaction if all read locks it acquired are still valid at commit time, and it is able to acquire write locks for all writes. Cloud Spanner can abort the transaction for any reason. If a commit attempt returns `ABORTED`, Cloud Spanner guarantees that the transaction has not modified any user data in Cloud Spanner. Unless the transaction commits, Cloud Spanner makes no guarantees about how long the transaction\'s locks were held for. It is an error to use Cloud Spanner locks for any sort of mutual exclusion other than between Cloud Spanner transactions themselves. Retrying aborted transactions: When a transaction aborts, the application can choose to retry the whole transaction again. To maximize the chances of successfully committing the retry, the client should execute the retry in the same session as the original attempt. The original session\'s lock priority increases with each consecutive abort, meaning that each attempt has a slightly better chance of success than the previous. Under some circumstances (for example, many transactions attempting to modify the same row(s)), a transaction can abort many times in a short period before successfully committing. Thus, it is not a good idea to cap the number of retries a transaction can attempt; instead, it is better to limit the total amount of time spent retrying. Idle transactions: A transaction is considered idle if it has no outstanding reads or SQL queries and has not started a read or SQL query within the last 10 seconds. Idle transactions can be aborted by Cloud Spanner so that they don\'t hold on to locks indefinitely. If an idle transaction is aborted, the commit will fail with error `ABORTED`. If this behavior is undesirable, periodically executing a simple SQL query in the transaction (for example, `SELECT 1`) prevents the transaction from becoming idle. Snapshot read-only transactions: Snapshot read-only transactions provides a simpler method than locking read-write transactions for doing several consistent reads. However, this type of transaction does not support writes. Snapshot transactions do not take locks. Instead, they work by choosing a Cloud Spanner timestamp, then executing all reads at that timestamp. Since they do not acquire locks, they do not block concurrent read-write transactions. Unlike locking read-write transactions, snapshot read-only transactions never abort. They can fail if the chosen read timestamp is garbage collected; however, the default garbage collection policy is generous enough that most applications do not need to worry about this in practice. Snapshot read-only transactions do not need to call Commit or Rollback (and in fact are not permitted to do so). To execute a snapshot transaction, the client specifies a timestamp bound, which tells Cloud Spanner how to choose a read timestamp. The types of timestamp bound are: - Strong (the default). - Bounded staleness. - Exact staleness. If the Cloud Spanner database to be read is geographically distributed, stale read-only transactions can execute more quickly than strong or read-write transactions, because they are able to execute far from the leader replica. Each type of timestamp bound is discussed in detail below. Strong: Strong reads are guaranteed to see the effects of all transactions that have committed before the start of the read. Furthermore, all rows yielded by a single read are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Strong reads are not repeatable: two consecutive strong read-only transactions might return inconsistent results if there are concurrent writes. If consistency across reads is required, the reads should be executed within a transaction or at an exact read timestamp. Queries on change streams (see below for more details) must also specify the strong read timestamp bound. See TransactionOptions.ReadOnly.strong. Exact staleness: These timestamp bounds execute reads at a user-specified timestamp. Reads at a timestamp are guaranteed to see a consistent prefix of the global transaction history: they observe modifications done by all transactions with a commit timestamp less than or equal to the read timestamp, and observe none of the modifications done by transactions with a larger commit timestamp. They will block until all conflicting transactions that may be assigned commit timestamps <= the read timestamp have finished. The timestamp can either be expressed as an absolute Cloud Spanner commit timestamp or a staleness relative to the current time. These modes do not require a "negotiation phase" to pick a timestamp. As a result, they execute slightly faster than the equivalent boundedly stale concurrency modes. On the other hand, boundedly stale reads usually return fresher results. See TransactionOptions.ReadOnly.read_timestamp and TransactionOptions.ReadOnly.exact_staleness. Bounded staleness: Bounded staleness modes allow Cloud Spanner to pick the read timestamp, subject to a user-provided staleness bound. Cloud Spanner chooses the newest timestamp within the staleness bound that allows execution of the reads at the closest available replica without blocking. All rows yielded are consistent with each other -- if any part of the read observes a transaction, all parts of the read see the transaction. Boundedly stale reads are not repeatable: two stale reads, even if they use the same staleness bound, can execute at different timestamps and thus return inconsistent results. Boundedly stale reads execute in two phases: the first phase negotiates a timestamp among all replicas needed to serve the read. In the second phase, reads are executed at the negotiated timestamp. As a result of the two phase execution, bounded staleness reads are usually a little slower than comparable exact staleness reads. However, they are typically able to return fresher results, and are more likely to execute at the closest replica. Because the timestamp negotiation requires up-front knowledge of which rows will be read, it can only be used with single-use read-only transactions. See TransactionOptions.ReadOnly.max_staleness and TransactionOptions.ReadOnly.min_read_timestamp. Old read timestamps and garbage collection: Cloud Spanner continuously garbage collects deleted and overwritten data in the background to reclaim storage space. This process is known as "version GC". By default, version GC reclaims versions after they are one hour old. Because of this, Cloud Spanner cannot perform reads at read timestamps more than one hour in the past. This restriction also applies to in-progress reads and/or SQL queries whose timestamp become too old while executing. Reads and SQL queries with too-old read timestamps fail with the error `FAILED_PRECONDITION`. You can configure and extend the `VERSION_RETENTION_PERIOD` of a database up to a period as long as one week, which allows Cloud Spanner to perform reads up to one week in the past. Querying change Streams: A Change Stream is a schema object that can be configured to watch data changes on the entire database, a set of tables, or a set of columns in a database. When a change stream is created, Spanner automatically defines a corresponding SQL Table-Valued Function (TVF) that can be used to query the change records in the associated change stream using the ExecuteStreamingSql API. The name of the TVF for a change stream is generated from the name of the change stream: READ_. All queries on change stream TVFs must be executed using the ExecuteStreamingSql API with a single-use read-only transaction with a strong read-only timestamp_bound. The change stream TVF allows users to specify the start_timestamp and end_timestamp for the time range of interest. All change records within the retention period is accessible using the strong read-only timestamp_bound. All other TransactionOptions are invalid for change stream queries. In addition, if TransactionOptions.read_only.return_read_timestamp is set to true, a special value of 2^63 - 2 will be returned in the Transaction message that describes the transaction, instead of a valid read timestamp. This special value should be discarded and not used for any subsequent queries. Please see https://cloud.google.com/spanner/docs/change-streams for more details on how to query the change stream TVFs. Partitioned DML transactions: Partitioned DML transactions are used to execute DML statements with a different execution strategy that provides different, and often better, scalability properties for large, table-wide operations than DML in a ReadWrite transaction. Smaller scoped statements, such as an OLTP workload, should prefer using ReadWrite transactions. Partitioned DML partitions the keyspace and runs the DML statement on each partition in separate, internal transactions. These transactions commit automatically when complete, and run independently from one another. To reduce lock contention, this execution strategy only acquires read locks on rows that match the WHERE clause of the statement. Additionally, the smaller per-partition transactions hold locks for less time. That said, Partitioned DML is not a drop-in replacement for standard DML used in ReadWrite transactions. - The DML statement must be fully-partitionable. Specifically, the statement must be expressible as the union of many statements which each access only a single row of the table. - The statement is not applied atomically to all rows of the table. Rather, the statement is applied atomically to partitions of the table, in independent transactions. Secondary index rows are updated atomically with the base table rows. - Partitioned DML does not guarantee exactly-once execution semantics against a partition. The statement will be applied at least once to each partition. It is strongly recommended that the DML statement should be idempotent to avoid unexpected results. For instance, it is potentially dangerous to run a statement such as `UPDATE table SET column = column + 1` as it could be run multiple times against some rows. - The partitions are committed automatically - there is no support for Commit or Rollback. If the call returns an error, or if the client issuing the ExecuteSql call dies, it is possible that some rows had the statement executed on them successfully. It is also possible that statement was never executed against other rows. - Partitioned DML transactions may only contain the execution of a single DML statement via ExecuteSql or ExecuteStreamingSql. - If any error is encountered during the execution of the partitioned DML operation (for instance, a UNIQUE INDEX violation, division by zero, or a value that cannot be stored due to schema constraints), then the operation is stopped at that point and an error is returned. It is possible that at this point, some partitions have been committed (or even committed multiple times), and other partitions have not been run at all. Given the above, Partitioned DML is good fit for large, database-wide, operations that are idempotent, such as deleting old rows from a very large table.',
  },
)

export type TransactionOptions = Static<typeof TransactionOptionsSchema>

export const RequestOptionsSchema = Type.Object(
  {
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIORITY_UNSPECIFIED'),
          Type.Literal('PRIORITY_LOW'),
          Type.Literal('PRIORITY_MEDIUM'),
          Type.Literal('PRIORITY_HIGH'),
        ],
        { description: 'Priority for the request.' },
      ),
    ),
    requestTag: Type.Optional(
      Type.String({
        description:
          "A per-request tag which can be applied to queries or reads, used for statistics collection. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. This field is ignored for requests where it's not applicable (e.g. CommitRequest). Legal characters for `request_tag` values are all printable characters (ASCII 32 - 126) and the length of a request_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
      }),
    ),
    transactionTag: Type.Optional(
      Type.String({
        description:
          "A tag used for statistics collection about this transaction. Both request_tag and transaction_tag can be specified for a read or query that belongs to a transaction. The value of transaction_tag should be the same for all requests belonging to the same transaction. If this request doesn't belong to any transaction, transaction_tag will be ignored. Legal characters for `transaction_tag` values are all printable characters (ASCII 32 - 126) and the length of a transaction_tag is limited to 50 characters. Values that exceed this limit are truncated. Any leading underscore (_) characters will be removed from the string.",
      }),
    ),
  },
  { ref: 'RequestOptions', description: 'Common request options for various APIs.' },
)

export type RequestOptions = Static<typeof RequestOptionsSchema>

export const BeginTransactionRequestSchema = Type.Object(
  {
    options: Type.Optional(TransactionOptionsSchema),
    requestOptions: Type.Optional(RequestOptionsSchema),
  },
  { ref: 'BeginTransactionRequest', description: 'The request for BeginTransaction.' },
)

export type BeginTransactionRequest = Static<typeof BeginTransactionRequestSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const ChildLinkSchema = Type.Object(
  {
    childIndex: Type.Optional(Type.Integer({ description: 'The node to which the link points.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the link. For example, in Hash Joins this could be used to distinguish between the build child and the probe child, or in the case of the child being an output variable, to represent the tag associated with the output variable.',
      }),
    ),
    variable: Type.Optional(
      Type.String({
        description:
          'Only present if the child node is SCALAR and corresponds to an output variable of the parent node. The field carries the name of the output variable. For example, a `TableScan` operator that reads rows from a table will have child links to the `SCALAR` nodes representing the output variables created for each column that is read by the operator. The corresponding `variable` fields will be set to the variable names assigned to the columns.',
      }),
    ),
  },
  {
    ref: 'ChildLink',
    description: 'Metadata associated with a parent-child relationship appearing in a PlanNode.',
  },
)

export type ChildLink = Static<typeof ChildLinkSchema>

export const KeyRangeSchema = Type.Object(
  {
    endClosed: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'If the end is closed, then the range includes all rows whose first `len(end_closed)` key columns exactly match `end_closed`.',
      }),
    ),
    endOpen: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'If the end is open, then the range excludes rows whose first `len(end_open)` key columns exactly match `end_open`.',
      }),
    ),
    startClosed: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'If the start is closed, then the range includes all rows whose first `len(start_closed)` key columns exactly match `start_closed`.',
      }),
    ),
    startOpen: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'If the start is open, then the range excludes rows whose first `len(start_open)` key columns exactly match `start_open`.',
      }),
    ),
  },
  {
    ref: 'KeyRange',
    description:
      'KeyRange represents a range of rows in a table or index. A range has a start key and an end key. These keys can be open or closed, indicating if the range includes rows with that key. Keys are represented by lists, where the ith value in the list corresponds to the ith component of the table or index primary key. Individual values are encoded as described here. For example, consider the following table definition: CREATE TABLE UserEvents ( UserName STRING(MAX), EventDate STRING(10) ) PRIMARY KEY(UserName, EventDate); The following keys name rows in this table: "Bob", "2014-09-23" Since the `UserEvents` table\'s `PRIMARY KEY` clause names two columns, each `UserEvents` key has two elements; the first is the `UserName`, and the second is the `EventDate`. Key ranges with multiple components are interpreted lexicographically by component using the table or index key\'s declared sort order. For example, the following range returns all events for user `"Bob"` that occurred in the year 2015: "start_closed": ["Bob", "2015-01-01"] "end_closed": ["Bob", "2015-12-31"] Start and end keys can omit trailing key components. This affects the inclusion and exclusion of rows that exactly match the provided key components: if the key is closed, then rows that exactly match the provided components are included; if the key is open, then rows that exactly match are not included. For example, the following range includes all events for `"Bob"` that occurred during and after the year 2000: "start_closed": ["Bob", "2000-01-01"] "end_closed": ["Bob"] The next example retrieves all events for `"Bob"`: "start_closed": ["Bob"] "end_closed": ["Bob"] To retrieve events before the year 2000: "start_closed": ["Bob"] "end_open": ["Bob", "2000-01-01"] The following range includes all rows in the table: "start_closed": [] "end_closed": [] This range returns all users whose `UserName` begins with any character from A to C: "start_closed": ["A"] "end_open": ["D"] This range returns all users whose `UserName` begins with B: "start_closed": ["B"] "end_open": ["C"] Key ranges honor column sort order. For example, suppose a table is defined as follows: CREATE TABLE DescendingSortedTable { Key INT64, ... ) PRIMARY KEY(Key DESC); The following range retrieves all rows with key values between 1 and 100 inclusive: "start_closed": ["100"] "end_closed": ["1"] Note that 100 is passed as the start, and 1 is passed as the end, because `Key` is a descending column in the schema.',
  },
)

export type KeyRange = Static<typeof KeyRangeSchema>

export const KeySetSchema = Type.Object(
  {
    all: Type.Optional(
      Type.Boolean({
        description:
          'For convenience `all` can be set to `true` to indicate that this `KeySet` matches all keys in the table or index. Note that any keys specified in `keys` or `ranges` are only yielded once.',
      }),
    ),
    keys: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description:
          'A list of specific keys. Entries in `keys` should have exactly as many elements as there are columns in the primary or index key with which this `KeySet` is used. Individual key values are encoded as described here.',
      }),
    ),
    ranges: Type.Optional(
      Type.Array(KeyRangeSchema, {
        description:
          'A list of key ranges. See KeyRange for more information about key range specifications.',
      }),
    ),
  },
  {
    ref: 'KeySet',
    description:
      '`KeySet` defines a collection of Cloud Spanner keys and/or key ranges. All the keys are expected to be in the same table or index. The keys need not be sorted in any particular way. If the same key is specified multiple times in the set (for example if two ranges, two keys, or a key and a range overlap), Cloud Spanner behaves as if the key were only specified once.',
  },
)

export type KeySet = Static<typeof KeySetSchema>

export const DeleteSchema = Type.Object(
  {
    keySet: Type.Optional(KeySetSchema),
    table: Type.Optional(
      Type.String({ description: 'Required. The table whose rows will be deleted.' }),
    ),
  },
  { ref: 'Delete', description: 'Arguments to delete operations.' },
)

export type Delete = Static<typeof DeleteSchema>

export const WriteSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the columns in table to be written. The list of columns must contain enough columns to allow Cloud Spanner to derive values for all primary key columns in the row(s) to be modified.',
      }),
    ),
    table: Type.Optional(
      Type.String({ description: 'Required. The table whose rows will be written.' }),
    ),
    values: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description:
          'The values to be written. `values` can contain more than one list of values. If it does, then multiple rows are written, one for each entry in `values`. Each list in `values` must have exactly as many entries as there are entries in columns above. Sending multiple lists is equivalent to sending multiple `Mutation`s, each containing one `values` entry and repeating table and columns. Individual values in each list are encoded as described here.',
      }),
    ),
  },
  {
    ref: 'Write',
    description: 'Arguments to insert, update, insert_or_update, and replace operations.',
  },
)

export type Write = Static<typeof WriteSchema>

export const MutationSchema = Type.Object(
  {
    delete: Type.Optional(DeleteSchema),
    insert: Type.Optional(WriteSchema),
    insertOrUpdate: Type.Optional(WriteSchema),
    replace: Type.Optional(WriteSchema),
    update: Type.Optional(WriteSchema),
  },
  {
    ref: 'Mutation',
    description:
      'A modification to one or more Cloud Spanner rows. Mutations can be applied to a Cloud Spanner database by sending them in a Commit call.',
  },
)

export type Mutation = Static<typeof MutationSchema>

export const CommitRequestSchema = Type.Object(
  {
    mutations: Type.Optional(
      Type.Array(MutationSchema, {
        description:
          'The mutations to be executed when this transaction commits. All mutations are applied atomically, in the order they appear in this list.',
      }),
    ),
    requestOptions: Type.Optional(RequestOptionsSchema),
    returnCommitStats: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, then statistics related to the transaction will be included in the CommitResponse. Default value is `false`.',
      }),
    ),
    singleUseTransaction: Type.Optional(TransactionOptionsSchema),
    transactionId: Type.Optional(
      Type.String({ description: 'Commit a previously-started transaction.' }),
    ),
  },
  { ref: 'CommitRequest', description: 'The request for Commit.' },
)

export type CommitRequest = Static<typeof CommitRequestSchema>

export const CommitStatsSchema = Type.Object(
  {
    mutationCount: Type.Optional(
      Type.String({
        description:
          'The total number of mutations for the transaction. Knowing the `mutation_count` value can help you maximize the number of mutations in a transaction and minimize the number of API round trips. You can also monitor this value to prevent transactions from exceeding the system [limit](https://cloud.google.com/spanner/quotas#limits_for_creating_reading_updating_and_deleting_data). If the number of mutations exceeds the limit, the server returns [INVALID_ARGUMENT](https://cloud.google.com/spanner/docs/reference/rest/v1/Code#ENUM_VALUES.INVALID_ARGUMENT).',
      }),
    ),
  },
  { ref: 'CommitStats', description: 'Additional statistics about a commit.' },
)

export type CommitStats = Static<typeof CommitStatsSchema>

export const CommitResponseSchema = Type.Object(
  {
    commitStats: Type.Optional(CommitStatsSchema),
    commitTimestamp: Type.Optional(
      Type.String({
        description: 'The Cloud Spanner timestamp at which the transaction committed.',
      }),
    ),
  },
  { ref: 'CommitResponse', description: 'The response for Commit.' },
)

export type CommitResponse = Static<typeof CommitResponseSchema>

export const LocalizedStringSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of arguments used when creating the localized message. Keys represent parameter names which may be used by the localized version when substituting dynamic values.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'The canonical English version of this message. If no token is provided or the front-end has no message associated with the token, this text will be displayed as-is.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          "The token identifying the message, e.g. 'METRIC_READ_CPU'. This should be unique within the service.",
      }),
    ),
  },
  {
    ref: 'LocalizedString',
    description:
      'A message representing a user-facing string whose value may need to be translated before being displayed.',
  },
)

export type LocalizedString = Static<typeof LocalizedStringSchema>

export const ContextValueSchema = Type.Object(
  {
    label: Type.Optional(LocalizedStringSchema),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
          Type.Literal('FATAL'),
        ],
        { description: 'The severity of this context.' },
      ),
    ),
    unit: Type.Optional(Type.String({ description: 'The unit of the context value.' })),
    value: Type.Optional(Type.Number({ description: 'The value for the context.' })),
  },
  {
    ref: 'ContextValue',
    description:
      'A message representing context for a KeyRangeInfo, including a label, value, unit, and severity.',
  },
)

export type ContextValue = Static<typeof ContextValueSchema>

export const CopyBackupEncryptionConfigSchema = Type.Object(
  {
    encryptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_TYPE_UNSPECIFIED'),
          Type.Literal('USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION'),
          Type.Literal('GOOGLE_DEFAULT_ENCRYPTION'),
          Type.Literal('CUSTOMER_MANAGED_ENCRYPTION'),
        ],
        { description: 'Required. The encryption type of the backup.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud KMS key that will be used to protect the backup. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      }),
    ),
  },
  {
    ref: 'CopyBackupEncryptionConfig',
    description: 'Encryption configuration for the copied backup.',
  },
)

export type CopyBackupEncryptionConfig = Static<typeof CopyBackupEncryptionConfigSchema>

export const OperationProgressSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Time the request was received.' })),
  },
  {
    ref: 'OperationProgress',
    description:
      'Encapsulates progress related information for a Cloud Spanner long running operation.',
  },
)

export type OperationProgress = Static<typeof OperationProgressSchema>

export const CopyBackupMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which cancellation of CopyBackup operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the backup being created through the copy operation. Values are of the form `projects//instances//backups/`.',
      }),
    ),
    progress: Type.Optional(OperationProgressSchema),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'The name of the source backup that is being copied. Values are of the form `projects//instances//backups/`.',
      }),
    ),
  },
  {
    ref: 'CopyBackupMetadata',
    description: 'Metadata type for the operation returned by CopyBackup.',
  },
)

export type CopyBackupMetadata = Static<typeof CopyBackupMetadataSchema>

export const CopyBackupRequestSchema = Type.Object(
  {
    backupId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the backup copy. The `backup_id` appended to `parent` forms the full backup_uri of the form `projects//instances//backups/`.',
      }),
    ),
    encryptionConfig: Type.Optional(CopyBackupEncryptionConfigSchema),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Required. The expiration time of the backup in microsecond granularity. The expiration time must be at least 6 hours and at most 366 days from the `create_time` of the source backup. Once the `expire_time` has passed, the backup is eligible to be automatically deleted by Cloud Spanner to free the resources used by the backup.',
      }),
    ),
    sourceBackup: Type.Optional(
      Type.String({
        description:
          'Required. The source backup to be copied. The source backup needs to be in READY state for it to be copied. Once CopyBackup is in progress, the source backup cannot be deleted or cleaned up on expiration until CopyBackup is finished. Values are of the form: `projects//instances//backups/`.',
      }),
    ),
  },
  { ref: 'CopyBackupRequest', description: 'The request for CopyBackup.' },
)

export type CopyBackupRequest = Static<typeof CopyBackupRequestSchema>

export const CreateBackupMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    database: Type.Optional(
      Type.String({ description: 'The name of the database the backup is created from.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the backup being created.' })),
    progress: Type.Optional(OperationProgressSchema),
  },
  {
    ref: 'CreateBackupMetadata',
    description: 'Metadata type for the operation returned by CreateBackup.',
  },
)

export type CreateBackupMetadata = Static<typeof CreateBackupMetadataSchema>

export const CreateDatabaseMetadataSchema = Type.Object(
  { database: Type.Optional(Type.String({ description: 'The database being created.' })) },
  {
    ref: 'CreateDatabaseMetadata',
    description: 'Metadata type for the operation returned by CreateDatabase.',
  },
)

export type CreateDatabaseMetadata = Static<typeof CreateDatabaseMetadataSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'The Cloud KMS key to be used for encrypting and decrypting the database. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      }),
    ),
  },
  {
    ref: 'EncryptionConfig',
    description: 'Encryption configuration for a Cloud Spanner database.',
  },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const CreateDatabaseRequestSchema = Type.Object(
  {
    createStatement: Type.Optional(
      Type.String({
        description:
          'Required. A `CREATE DATABASE` statement, which specifies the ID of the new database. The database ID must conform to the regular expression `a-z*[a-z0-9]` and be between 2 and 30 characters in length. If the database ID is a reserved word or if it contains a hyphen, the database ID must be enclosed in backticks (`` ` ``).',
      }),
    ),
    databaseDialect: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_DIALECT_UNSPECIFIED'),
          Type.Literal('GOOGLE_STANDARD_SQL'),
          Type.Literal('POSTGRESQL'),
        ],
        { description: 'Optional. The dialect of the Cloud Spanner Database.' },
      ),
    ),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    extraStatements: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A list of DDL statements to run inside the newly created database. Statements can create tables, indexes, etc. These statements execute atomically with the creation of the database: if there is an error in any statement, the database is not created.',
      }),
    ),
    protoDescriptors: Type.Optional(
      Type.String({
        description:
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements in \'extra_statements\' above. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      }),
    ),
  },
  { ref: 'CreateDatabaseRequest', description: 'The request for CreateDatabase.' },
)

export type CreateDatabaseRequest = Static<typeof CreateDatabaseRequestSchema>

export const ReplicaInfoSchema = Type.Object(
  {
    defaultLeaderLocation: Type.Optional(
      Type.Boolean({
        description:
          'If true, this location is designated as the default leader location where leader replicas are placed. See the [region types documentation](https://cloud.google.com/spanner/docs/instances#region_types) for more details.',
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'The location of the serving resources, e.g. "us-central1".' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('READ_WRITE'),
          Type.Literal('READ_ONLY'),
          Type.Literal('WITNESS'),
        ],
        { description: 'The type of replica.' },
      ),
    ),
  },
  { ref: 'ReplicaInfo' },
)

export type ReplicaInfo = Static<typeof ReplicaInfoSchema>

export const InstanceConfigSchema = Type.Object(
  {
    baseConfig: Type.Optional(
      Type.String({
        description:
          'Base configuration name, e.g. projects//instanceConfigs/nam3, based on which this configuration is created. Only set for user managed configurations. `base_config` must refer to a configuration of type GOOGLE_MANAGED in the same project as this configuration.',
      }),
    ),
    configType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('GOOGLE_MANAGED'),
          Type.Literal('USER_MANAGED'),
        ],
        {
          description:
            'Output only. Whether this instance config is a Google or User Managed Configuration.',
          readOnly: true,
        },
      ),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The name of this instance configuration as it appears in UIs.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'etag is used for optimistic concurrency control as a way to help prevent simultaneous updates of a instance config from overwriting each other. It is strongly suggested that systems make use of the etag in the read-modify-write cycle to perform instance config updates in order to avoid race conditions: An etag is returned in the response which contains instance configs, and systems are expected to put that etag in the request to update instance config to ensure that their change will be applied to the same version of the instance config. If no etag is provided in the call to update instance config, then the existing instance config is overwritten blindly.',
      }),
    ),
    freeInstanceAvailability: Type.Optional(
      Type.Union(
        [
          Type.Literal('FREE_INSTANCE_AVAILABILITY_UNSPECIFIED'),
          Type.Literal('AVAILABLE'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('DISABLED'),
          Type.Literal('QUOTA_EXCEEDED'),
        ],
        {
          description:
            'Output only. Describes whether free instances are available to be created in this instance config.',
          readOnly: true,
        },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. Therefore, you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
      }),
    ),
    leaderOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Allowed values of the "default_leader" schema option for databases in instances that use this instance configuration.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A unique identifier for the instance configuration. Values are of the form `projects//instanceConfigs/a-z*`.',
      }),
    ),
    optionalReplicas: Type.Optional(
      Type.Array(ReplicaInfoSchema, {
        description:
          'Output only. The available optional replicas to choose from for user managed configurations. Populated for Google managed configurations.',
        readOnly: true,
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If true, the instance config is being created or updated. If false, there are no ongoing operations for the instance config.',
        readOnly: true,
      }),
    ),
    replicas: Type.Optional(
      Type.Array(ReplicaInfoSchema, {
        description:
          'The geographic placement of nodes in this instance configuration and their replication properties.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('CREATING'), Type.Literal('READY')],
        { description: 'Output only. The current instance config state.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'InstanceConfig',
    description:
      'A possible configuration for a Cloud Spanner instance. Configurations define the geographic placement of nodes and their replication.',
  },
)

export type InstanceConfig = Static<typeof InstanceConfigSchema>

export const InstanceOperationProgressSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'If set, the time at which this operation failed or was completed successfully.',
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description: 'Percent completion of the operation. Values are between 0 and 100 inclusive.',
      }),
    ),
    startTime: Type.Optional(Type.String({ description: 'Time the request was received.' })),
  },
  {
    ref: 'InstanceOperationProgress',
    description:
      'Encapsulates progress related information for a Cloud Spanner long running instance operations.',
  },
)

export type InstanceOperationProgress = Static<typeof InstanceOperationProgressSchema>

export const CreateInstanceConfigMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({ description: 'The time at which this operation was cancelled.' }),
    ),
    instanceConfig: Type.Optional(InstanceConfigSchema),
    progress: Type.Optional(InstanceOperationProgressSchema),
  },
  {
    ref: 'CreateInstanceConfigMetadata',
    description: 'Metadata type for the operation returned by CreateInstanceConfig.',
  },
)

export type CreateInstanceConfigMetadata = Static<typeof CreateInstanceConfigMetadataSchema>

export const CreateInstanceConfigRequestSchema = Type.Object(
  {
    instanceConfig: Type.Optional(InstanceConfigSchema),
    instanceConfigId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the instance config to create. Valid identifiers are of the form `custom-[-a-z0-9]*[a-z0-9]` and must be between 2 and 64 characters in length. The `custom-` prefix is required to avoid name conflicts with Google managed configurations.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'An option to validate, but not actually execute, a request, and provide the same response.',
      }),
    ),
  },
  {
    ref: 'CreateInstanceConfigRequest',
    description: 'The request for CreateInstanceConfigRequest.',
  },
)

export type CreateInstanceConfigRequest = Static<typeof CreateInstanceConfigRequestSchema>

export const FreeInstanceMetadataSchema = Type.Object(
  {
    expireBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPIRE_BEHAVIOR_UNSPECIFIED'),
          Type.Literal('FREE_TO_PROVISIONED'),
          Type.Literal('REMOVE_AFTER_GRACE_PERIOD'),
        ],
        {
          description:
            'Specifies the expiration behavior of a free instance. The default of ExpireBehavior is `REMOVE_AFTER_GRACE_PERIOD`. This can be modified during or after creation, and before expiration.',
        },
      ),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp after which the instance will either be upgraded or scheduled for deletion after a grace period. ExpireBehavior is used to choose between upgrading or scheduling the free instance for deletion. This timestamp is set during the creation of a free instance.',
        readOnly: true,
      }),
    ),
    upgradeTime: Type.Optional(
      Type.String({
        description:
          'Output only. If present, the timestamp at which the free instance was upgraded to a provisioned instance.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'FreeInstanceMetadata',
    description:
      'Free instance specific metadata that is kept even after an instance has been upgraded for tracking purposes.',
  },
)

export type FreeInstanceMetadata = Static<typeof FreeInstanceMetadataSchema>

export const InstanceSchema = Type.Object(
  {
    config: Type.Optional(
      Type.String({
        description:
          "Required. The name of the instance's configuration. Values are of the form `projects//instanceConfigs/`. See also InstanceConfig and ListInstanceConfigs.",
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the instance was created.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Required. The descriptive name for this instance as it appears in UIs. Must be unique per project and between 4 and 30 characters in length.',
      }),
    ),
    endpointUris: Type.Optional(
      Type.Array(Type.String(), { description: 'Deprecated. This field is not populated.' }),
    ),
    freeInstanceMetadata: Type.Optional(FreeInstanceMetadataSchema),
    instanceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTANCE_TYPE_UNSPECIFIED'),
          Type.Literal('PROVISIONED'),
          Type.Literal('FREE_INSTANCE'),
        ],
        { description: 'The `InstanceType` of the current instance.' },
      ),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cloud Labels are a flexible and lightweight mechanism for organizing cloud resources into groups that reflect a customer\'s organizational needs and deployment strategies. Cloud Labels can be used to filter collections of resources. They can be used to control how resource metrics are aggregated. And they can be used as arguments to policy management rules (e.g. route, firewall, load balancing, etc.). * Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `a-z{0,62}`. * Label values must be between 0 and 63 characters long and must conform to the regular expression `[a-z0-9_-]{0,63}`. * No more than 64 labels can be associated with a given resource. See https://goo.gl/xmQnxf for more information on and examples of labels. If you plan to use labels in your own code, please note that additional characters may be allowed in the future. And so you are advised to use an internal label representation, such as JSON, which doesn\'t rely upon specific characters being disallowed. For example, representing labels as the string: name + "_" + value would prove problematic if we were to allow "_" in a future release.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. A unique identifier for the instance, which cannot be changed after the instance is created. Values are of the form `projects//instances/a-z*[a-z0-9]`. The final segment of the name must be between 2 and 64 characters in length.',
      }),
    ),
    nodeCount: Type.Optional(
      Type.Integer({
        description:
          'The number of nodes allocated to this instance. At most one of either node_count or processing_units should be present in the message. Users can set the node_count field to specify the target number of nodes allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
      }),
    ),
    processingUnits: Type.Optional(
      Type.Integer({
        description:
          'The number of processing units allocated to this instance. At most one of processing_units or node_count should be present in the message. Users can set the processing_units field to specify the target number of processing units allocated to the instance. This may be zero in API responses for instances that are not yet in state `READY`. See [the documentation](https://cloud.google.com/spanner/docs/compute-capacity) for more information about nodes and processing units.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('CREATING'), Type.Literal('READY')],
        {
          description:
            'Output only. The current instance state. For CreateInstance, the state must be either omitted or set to `CREATING`. For UpdateInstance, the state must be either omitted or set to `READY`.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the instance was most recently updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Instance',
    description: 'An isolated set of Cloud Spanner resources on which databases can be hosted.',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const CreateInstanceMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'The time at which this operation failed or was completed successfully.',
      }),
    ),
    instance: Type.Optional(InstanceSchema),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which the CreateInstance request was received.' }),
    ),
  },
  {
    ref: 'CreateInstanceMetadata',
    description: 'Metadata type for the operation returned by CreateInstance.',
  },
)

export type CreateInstanceMetadata = Static<typeof CreateInstanceMetadataSchema>

export const CreateInstanceRequestSchema = Type.Object(
  {
    instance: Type.Optional(InstanceSchema),
    instanceId: Type.Optional(
      Type.String({
        description:
          'Required. The ID of the instance to create. Valid identifiers are of the form `a-z*[a-z0-9]` and must be between 2 and 64 characters in length.',
      }),
    ),
  },
  { ref: 'CreateInstanceRequest', description: 'The request for CreateInstance.' },
)

export type CreateInstanceRequest = Static<typeof CreateInstanceRequestSchema>

export const CreateSessionRequestSchema = Type.Object(
  { session: Type.Optional(SessionSchema) },
  { ref: 'CreateSessionRequest', description: 'The request for CreateSession.' },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const RestoreInfoSchema = Type.Object(
  {
    backupInfo: Type.Optional(BackupInfoSchema),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('BACKUP')], {
        description: 'The type of the restore source.',
      }),
    ),
  },
  { ref: 'RestoreInfo', description: 'Information about the database restore.' },
)

export type RestoreInfo = Static<typeof RestoreInfoSchema>

export const DatabaseSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. If exists, the time at which the database creation started.',
        readOnly: true,
      }),
    ),
    databaseDialect: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_DIALECT_UNSPECIFIED'),
          Type.Literal('GOOGLE_STANDARD_SQL'),
          Type.Literal('POSTGRESQL'),
        ],
        { description: 'Output only. The dialect of the Cloud Spanner Database.', readOnly: true },
      ),
    ),
    defaultLeader: Type.Optional(
      Type.String({
        description:
          "Output only. The read-write region which contains the database's leader replicas. This is the same as the value of default_leader database option set using DatabaseAdmin.CreateDatabase or DatabaseAdmin.UpdateDatabaseDdl. If not explicitly set, this is empty.",
        readOnly: true,
      }),
    ),
    earliestVersionTime: Type.Optional(
      Type.String({
        description:
          'Output only. Earliest timestamp at which older versions of the data can be read. This value is continuously updated by Cloud Spanner and becomes stale the moment it is queried. If you are using this value to recover data, make sure to account for the time from the moment when the value is queried to the moment when you initiate the recovery.',
        readOnly: true,
      }),
    ),
    enableDropProtection: Type.Optional(
      Type.Boolean({
        description:
          'Whether drop protection is enabled for this database. Defaults to false, if not set.',
      }),
    ),
    encryptionConfig: Type.Optional(EncryptionConfigSchema),
    encryptionInfo: Type.Optional(
      Type.Array(EncryptionInfoSchema, {
        description:
          "Output only. For databases that are using customer managed encryption, this field contains the encryption information for the database, such as all Cloud KMS key versions that are in use. The `encryption_status' field inside of each `EncryptionInfo` is not populated. For databases that are using Google default or other types of encryption, this field is empty. This field is propagated lazily from the backend. There might be a delay from when a key version is being used and when it appears in this field.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The name of the database. Values are of the form `projects//instances//databases/`, where `` is as specified in the `CREATE DATABASE` statement. This name can be passed to other API methods to identify the database.',
      }),
    ),
    reconciling: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If true, the database is being updated. If false, there are no ongoing update operations for the database.',
        readOnly: true,
      }),
    ),
    restoreInfo: Type.Optional(RestoreInfoSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('READY_OPTIMIZING'),
        ],
        { description: 'Output only. The current database state.', readOnly: true },
      ),
    ),
    versionRetentionPeriod: Type.Optional(
      Type.String({
        description:
          'Output only. The period in which Cloud Spanner retains all versions of data for the database. This is the same as the value of version_retention_period database option set using UpdateDatabaseDdl. Defaults to 1 hour, if not set.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Database', description: 'A Cloud Spanner database.' },
)

export type Database = Static<typeof DatabaseSchema>

export const DatabaseRoleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The name of the database role. Values are of the form `projects//instances//databases//databaseRoles/` where `` is as specified in the `CREATE ROLE` DDL statement.',
      }),
    ),
  },
  { ref: 'DatabaseRole', description: 'A Cloud Spanner database role.' },
)

export type DatabaseRole = Static<typeof DatabaseRoleSchema>

export const DerivedMetricSchema = Type.Object(
  {
    denominator: Type.Optional(LocalizedStringSchema),
    numerator: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'DerivedMetric', description: 'A message representing a derived metric.' },
)

export type DerivedMetric = Static<typeof DerivedMetricSchema>

export const DiagnosticMessageSchema = Type.Object(
  {
    info: Type.Optional(LocalizedStringSchema),
    metric: Type.Optional(LocalizedStringSchema),
    metricSpecific: Type.Optional(
      Type.Boolean({
        description:
          'Whether this message is specific only for the current metric. By default Diagnostics are shown for all metrics, regardless which metric is the currently selected metric in the UI. However occasionally a metric will generate so many messages that the resulting visual clutter becomes overwhelming. In this case setting this to true, will show the diagnostic messages for that metric only if it is the currently selected metric.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('INFO'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
          Type.Literal('FATAL'),
        ],
        { description: 'The severity of the diagnostic message.' },
      ),
    ),
    shortMessage: Type.Optional(LocalizedStringSchema),
  },
  {
    ref: 'DiagnosticMessage',
    description: 'A message representing the key visualizer diagnostic messages.',
  },
)

export type DiagnosticMessage = Static<typeof DiagnosticMessageSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const TypeSchema = Type.Cyclic(
  {
    StructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('FieldSchema'), {
            description:
              'The list of fields that make up this struct. Order is significant, because values of this struct type are represented as lists, where the order of field values matches the order of fields in the StructType. In turn, the order of fields matches the order of columns in a read request, or the order of fields in the `SELECT` clause of a query.',
          }),
        ),
      },
      { description: '`StructType` defines the fields of a STRUCT type.' },
    ),
    FieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description:
              'The name of the field. For reads, this is the column name. For SQL queries, it is the column alias (e.g., `"Word"` in the query `"SELECT \'hello\' AS Word"`), or the column name (e.g., `"ColName"` in the query `"SELECT ColName FROM Table"`). Some columns might have an empty name (e.g., `"SELECT UPPER(ColName)"`). Note that a query result can contain multiple fields with the same name.',
          }),
        ),
        type: Type.Optional(Type.Ref('TypeSchema', { description: 'The type of the field.' })),
      },
      { description: 'Message representing a single field of a struct.' },
    ),
    TypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('TypeSchema', {
            description:
              'If code == ARRAY, then `array_element_type` is the type of the array elements.',
          }),
        ),
        code: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_CODE_UNSPECIFIED'),
              Type.Literal('BOOL'),
              Type.Literal('INT64'),
              Type.Literal('FLOAT64'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('NUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('PROTO'),
              Type.Literal('ENUM'),
            ],
            { description: 'Required. The TypeCode for this type.' },
          ),
        ),
        protoTypeFqn: Type.Optional(
          Type.String({
            description:
              'If code == PROTO or code == ENUM, then `proto_type_fqn` is the fully qualified name of the proto type representing the proto/enum definition.',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StructTypeSchema', {
            description:
              "If code == STRUCT, then `struct_type` provides type information for the struct's fields.",
          }),
        ),
        typeAnnotation: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_ANNOTATION_CODE_UNSPECIFIED'),
              Type.Literal('PG_NUMERIC'),
              Type.Literal('PG_JSONB'),
            ],
            {
              description:
                "The TypeAnnotationCode that disambiguates SQL type that Spanner will use to represent values of this type during query processing. This is necessary for some type codes because a single TypeCode can be mapped to different SQL types depending on the SQL dialect. type_annotation typically is not needed to process the content of a value (it doesn't affect serialization) and clients can ignore it on the read path.",
            },
          ),
        ),
      },
      {
        description:
          '`Type` indicates the type of a Cloud Spanner value, as might be stored in a table cell or returned from an SQL query.',
      },
    ),
  },
  'TypeSchema',
  { ref: 'Type' },
)

export type TypeType = Static<typeof TypeSchema>

export const StructTypeSchema = Type.Cyclic(
  {
    TypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('TypeSchema', {
            description:
              'If code == ARRAY, then `array_element_type` is the type of the array elements.',
          }),
        ),
        code: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_CODE_UNSPECIFIED'),
              Type.Literal('BOOL'),
              Type.Literal('INT64'),
              Type.Literal('FLOAT64'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('NUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('PROTO'),
              Type.Literal('ENUM'),
            ],
            { description: 'Required. The TypeCode for this type.' },
          ),
        ),
        protoTypeFqn: Type.Optional(
          Type.String({
            description:
              'If code == PROTO or code == ENUM, then `proto_type_fqn` is the fully qualified name of the proto type representing the proto/enum definition.',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StructTypeSchema', {
            description:
              "If code == STRUCT, then `struct_type` provides type information for the struct's fields.",
          }),
        ),
        typeAnnotation: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_ANNOTATION_CODE_UNSPECIFIED'),
              Type.Literal('PG_NUMERIC'),
              Type.Literal('PG_JSONB'),
            ],
            {
              description:
                "The TypeAnnotationCode that disambiguates SQL type that Spanner will use to represent values of this type during query processing. This is necessary for some type codes because a single TypeCode can be mapped to different SQL types depending on the SQL dialect. type_annotation typically is not needed to process the content of a value (it doesn't affect serialization) and clients can ignore it on the read path.",
            },
          ),
        ),
      },
      {
        description:
          '`Type` indicates the type of a Cloud Spanner value, as might be stored in a table cell or returned from an SQL query.',
      },
    ),
    FieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description:
              'The name of the field. For reads, this is the column name. For SQL queries, it is the column alias (e.g., `"Word"` in the query `"SELECT \'hello\' AS Word"`), or the column name (e.g., `"ColName"` in the query `"SELECT ColName FROM Table"`). Some columns might have an empty name (e.g., `"SELECT UPPER(ColName)"`). Note that a query result can contain multiple fields with the same name.',
          }),
        ),
        type: Type.Optional(Type.Ref('TypeSchema', { description: 'The type of the field.' })),
      },
      { description: 'Message representing a single field of a struct.' },
    ),
    StructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('FieldSchema'), {
            description:
              'The list of fields that make up this struct. Order is significant, because values of this struct type are represented as lists, where the order of field values matches the order of fields in the StructType. In turn, the order of fields matches the order of columns in a read request, or the order of fields in the `SELECT` clause of a query.',
          }),
        ),
      },
      { description: '`StructType` defines the fields of a STRUCT type.' },
    ),
  },
  'StructTypeSchema',
  { ref: 'StructType' },
)

export type StructType = Static<typeof StructTypeSchema>

export const FieldSchema = Type.Cyclic(
  {
    StructTypeSchema: Type.Object(
      {
        fields: Type.Optional(
          Type.Array(Type.Ref('FieldSchema'), {
            description:
              'The list of fields that make up this struct. Order is significant, because values of this struct type are represented as lists, where the order of field values matches the order of fields in the StructType. In turn, the order of fields matches the order of columns in a read request, or the order of fields in the `SELECT` clause of a query.',
          }),
        ),
      },
      { description: '`StructType` defines the fields of a STRUCT type.' },
    ),
    TypeSchema: Type.Object(
      {
        arrayElementType: Type.Optional(
          Type.Ref('TypeSchema', {
            description:
              'If code == ARRAY, then `array_element_type` is the type of the array elements.',
          }),
        ),
        code: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_CODE_UNSPECIFIED'),
              Type.Literal('BOOL'),
              Type.Literal('INT64'),
              Type.Literal('FLOAT64'),
              Type.Literal('TIMESTAMP'),
              Type.Literal('DATE'),
              Type.Literal('STRING'),
              Type.Literal('BYTES'),
              Type.Literal('ARRAY'),
              Type.Literal('STRUCT'),
              Type.Literal('NUMERIC'),
              Type.Literal('JSON'),
              Type.Literal('PROTO'),
              Type.Literal('ENUM'),
            ],
            { description: 'Required. The TypeCode for this type.' },
          ),
        ),
        protoTypeFqn: Type.Optional(
          Type.String({
            description:
              'If code == PROTO or code == ENUM, then `proto_type_fqn` is the fully qualified name of the proto type representing the proto/enum definition.',
          }),
        ),
        structType: Type.Optional(
          Type.Ref('StructTypeSchema', {
            description:
              "If code == STRUCT, then `struct_type` provides type information for the struct's fields.",
          }),
        ),
        typeAnnotation: Type.Optional(
          Type.Union(
            [
              Type.Literal('TYPE_ANNOTATION_CODE_UNSPECIFIED'),
              Type.Literal('PG_NUMERIC'),
              Type.Literal('PG_JSONB'),
            ],
            {
              description:
                "The TypeAnnotationCode that disambiguates SQL type that Spanner will use to represent values of this type during query processing. This is necessary for some type codes because a single TypeCode can be mapped to different SQL types depending on the SQL dialect. type_annotation typically is not needed to process the content of a value (it doesn't affect serialization) and clients can ignore it on the read path.",
            },
          ),
        ),
      },
      {
        description:
          '`Type` indicates the type of a Cloud Spanner value, as might be stored in a table cell or returned from an SQL query.',
      },
    ),
    FieldSchema: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            description:
              'The name of the field. For reads, this is the column name. For SQL queries, it is the column alias (e.g., `"Word"` in the query `"SELECT \'hello\' AS Word"`), or the column name (e.g., `"ColName"` in the query `"SELECT ColName FROM Table"`). Some columns might have an empty name (e.g., `"SELECT UPPER(ColName)"`). Note that a query result can contain multiple fields with the same name.',
          }),
        ),
        type: Type.Optional(Type.Ref('TypeSchema', { description: 'The type of the field.' })),
      },
      { description: 'Message representing a single field of a struct.' },
    ),
  },
  'FieldSchema',
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const StatementSchema = Type.Object(
  {
    paramTypes: Type.Optional(
      Type.Record(Type.String(), TypeSchema, {
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameter names and values that bind to placeholders in the DML string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      }),
    ),
    sql: Type.Optional(Type.String({ description: 'Required. The DML string.' })),
  },
  { ref: 'Statement', description: 'A single DML statement.' },
)

export type Statement = Static<typeof StatementSchema>

export const TransactionSelectorSchema = Type.Object(
  {
    begin: Type.Optional(TransactionOptionsSchema),
    id: Type.Optional(
      Type.String({
        description: 'Execute the read or SQL query in a previously-started transaction.',
      }),
    ),
    singleUse: Type.Optional(TransactionOptionsSchema),
  },
  {
    ref: 'TransactionSelector',
    description:
      'This message is used to select the transaction in which a Read or ExecuteSql call runs. See TransactionOptions for more information about transactions.',
  },
)

export type TransactionSelector = Static<typeof TransactionSelectorSchema>

export const ExecuteBatchDmlRequestSchema = Type.Object(
  {
    requestOptions: Type.Optional(RequestOptionsSchema),
    seqno: Type.Optional(
      Type.String({
        description:
          'Required. A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution.',
      }),
    ),
    statements: Type.Optional(
      Type.Array(StatementSchema, {
        description:
          'Required. The list of statements to execute in this batch. Statements are executed serially, such that the effects of statement `i` are visible to statement `i+1`. Each statement must be a DML statement. Execution stops at the first failed statement; the remaining statements are not executed. Callers must provide at least one statement.',
      }),
    ),
    transaction: Type.Optional(TransactionSelectorSchema),
  },
  { ref: 'ExecuteBatchDmlRequest', description: 'The request for ExecuteBatchDml.' },
)

export type ExecuteBatchDmlRequest = Static<typeof ExecuteBatchDmlRequestSchema>

export const TransactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          '`id` may be used to identify the transaction in subsequent Read, ExecuteSql, Commit, or Rollback calls. Single-use read-only transactions do not have IDs, because single-use transactions do not support multiple requests.',
      }),
    ),
    readTimestamp: Type.Optional(
      Type.String({
        description:
          'For snapshot read-only transactions, the read timestamp chosen for the transaction. Not returned by default: see TransactionOptions.ReadOnly.return_read_timestamp. A timestamp in RFC3339 UTC \\"Zulu\\" format, accurate to nanoseconds. Example: `"2014-10-02T15:01:23.045123456Z"`.',
      }),
    ),
  },
  { ref: 'Transaction', description: 'A transaction.' },
)

export type Transaction = Static<typeof TransactionSchema>

export const ResultSetMetadataSchema = Type.Object(
  {
    rowType: Type.Optional(StructTypeSchema),
    transaction: Type.Optional(TransactionSchema),
    undeclaredParameters: Type.Optional(StructTypeSchema),
  },
  { ref: 'ResultSetMetadata', description: 'Metadata about a ResultSet or PartialResultSet.' },
)

export type ResultSetMetadata = Static<typeof ResultSetMetadataSchema>

export const ShortRepresentationSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string representation of the expression subtree rooted at this node.',
      }),
    ),
    subqueries: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A mapping of (subquery variable name) -> (subquery node id) for cases where the `description` string of this node references a `SCALAR` subquery contained in the expression subtree rooted at this node. The referenced `SCALAR` subquery may not necessarily be a direct child of this node.',
      }),
    ),
  },
  {
    ref: 'ShortRepresentation',
    description:
      'Condensed representation of a node and its subtree. Only present for `SCALAR` PlanNode(s).',
  },
)

export type ShortRepresentation = Static<typeof ShortRepresentationSchema>

export const PlanNodeSchema = Type.Object(
  {
    childLinks: Type.Optional(
      Type.Array(ChildLinkSchema, {
        description: 'List of child node `index`es and their relationship to this parent.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name for the node.' })),
    executionStats: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The execution statistics associated with the node, contained in a group of key-value pairs. Only present if the plan was returned as a result of a profile query. For example, number of executions, number of rows/time per execution etc.',
      }),
    ),
    index: Type.Optional(Type.Integer({ description: "The `PlanNode`'s index in node list." })),
    kind: Type.Optional(
      Type.Union(
        [Type.Literal('KIND_UNSPECIFIED'), Type.Literal('RELATIONAL'), Type.Literal('SCALAR')],
        {
          description:
            'Used to determine the type of node. May be needed for visualizing different kinds of nodes differently. For example, If the node is a SCALAR node, it will have a condensed representation which can be used to directly embed a description of the node in its parent.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Attributes relevant to the node contained in a group of key-value pairs. For example, a Parameter Reference node could have the following information in its metadata: { "parameter_reference": "param1", "parameter_type": "array" }',
      }),
    ),
    shortRepresentation: Type.Optional(ShortRepresentationSchema),
  },
  {
    ref: 'PlanNode',
    description: 'Node information for nodes appearing in a QueryPlan.plan_nodes.',
  },
)

export type PlanNode = Static<typeof PlanNodeSchema>

export const QueryPlanSchema = Type.Object(
  {
    planNodes: Type.Optional(
      Type.Array(PlanNodeSchema, {
        description:
          "The nodes in the query plan. Plan nodes are returned in pre-order starting with the plan root. Each PlanNode's `id` corresponds to its index in `plan_nodes`.",
      }),
    ),
  },
  {
    ref: 'QueryPlan',
    description: 'Contains an ordered list of nodes appearing in the query plan.',
  },
)

export type QueryPlan = Static<typeof QueryPlanSchema>

export const ResultSetStatsSchema = Type.Object(
  {
    queryPlan: Type.Optional(QueryPlanSchema),
    queryStats: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Aggregated statistics from the execution of the query. Only present when the query is profiled. For example, a query could return the statistics as follows: { "rows_returned": "3", "elapsed_time": "1.22 secs", "cpu_time": "1.19 secs" }',
      }),
    ),
    rowCountExact: Type.Optional(
      Type.String({
        description: 'Standard DML returns an exact count of rows that were modified.',
      }),
    ),
    rowCountLowerBound: Type.Optional(
      Type.String({
        description:
          'Partitioned DML does not offer exactly-once semantics, so it returns a lower bound of the rows modified.',
      }),
    ),
  },
  {
    ref: 'ResultSetStats',
    description: 'Additional statistics about a ResultSet or PartialResultSet.',
  },
)

export type ResultSetStats = Static<typeof ResultSetStatsSchema>

export const ResultSetSchema = Type.Object(
  {
    metadata: Type.Optional(ResultSetMetadataSchema),
    rows: Type.Optional(
      Type.Array(Type.Array(Type.Any()), {
        description:
          'Each element in `rows` is a row whose format is defined by metadata.row_type. The ith element in each row matches the ith field in metadata.row_type. Elements are encoded based on type as described here.',
      }),
    ),
    stats: Type.Optional(ResultSetStatsSchema),
  },
  { ref: 'ResultSet', description: 'Results from Read or ExecuteSql.' },
)

export type ResultSet = Static<typeof ResultSetSchema>

export const ExecuteBatchDmlResponseSchema = Type.Object(
  {
    resultSets: Type.Optional(
      Type.Array(ResultSetSchema, {
        description:
          'One ResultSet for each statement in the request that ran successfully, in the same order as the statements in the request. Each ResultSet does not contain any rows. The ResultSetStats in each ResultSet contain the number of rows modified by the statement. Only the first ResultSet in the response contains valid ResultSetMetadata.',
      }),
    ),
    status: Type.Optional(StatusSchema),
  },
  {
    ref: 'ExecuteBatchDmlResponse',
    description:
      'The response for ExecuteBatchDml. Contains a list of ResultSet messages, one for each DML statement that has successfully executed, in the same order as the statements in the request. If a statement fails, the status in the response body identifies the cause of the failure. To check for DML statements that failed, use the following approach: 1. Check the status in the response message. The google.rpc.Code enum value `OK` indicates that all statements were executed successfully. 2. If the status was not `OK`, check the number of result sets in the response. If the response contains `N` ResultSet messages, then statement `N+1` in the request failed. Example 1: * Request: 5 DML statements, all executed successfully. * Response: 5 ResultSet messages, with the status `OK`. Example 2: * Request: 5 DML statements. The third statement has a syntax error. * Response: 2 ResultSet messages, and a syntax error (`INVALID_ARGUMENT`) status. The number of ResultSet messages indicates that the third statement failed, and the fourth and fifth statements were not executed.',
  },
)

export type ExecuteBatchDmlResponse = Static<typeof ExecuteBatchDmlResponseSchema>

export const QueryOptionsSchema = Type.Object(
  {
    optimizerStatisticsPackage: Type.Optional(
      Type.String({
        description:
          'An option to control the selection of optimizer statistics package. This parameter allows individual queries to use a different query optimizer statistics package. Specifying `latest` as a value instructs Cloud Spanner to use the latest generated statistics package. If not specified, Cloud Spanner uses the statistics package set at the database level options, or the latest package if the database option is not set. The statistics package requested by the query has to be exempt from garbage collection. This can be achieved with the following DDL statement: ``` ALTER STATISTICS SET OPTIONS (allow_gc=false) ``` The list of available statistics packages can be queried from `INFORMATION_SCHEMA.SPANNER_STATISTICS`. Executing a SQL statement with an invalid optimizer statistics package or with a statistics package that allows garbage collection fails with an `INVALID_ARGUMENT` error.',
      }),
    ),
    optimizerVersion: Type.Optional(
      Type.String({
        description:
          'An option to control the selection of optimizer version. This parameter allows individual queries to pick different query optimizer versions. Specifying `latest` as a value instructs Cloud Spanner to use the latest supported query optimizer version. If not specified, Cloud Spanner uses the optimizer version set at the database level options. Any other positive integer (from the list of supported optimizer versions) overrides the default optimizer version for query execution. The list of supported optimizer versions can be queried from SPANNER_SYS.SUPPORTED_OPTIMIZER_VERSIONS. Executing a SQL statement with an invalid optimizer version fails with an `INVALID_ARGUMENT` error. See https://cloud.google.com/spanner/docs/query-optimizer/manage-query-optimizer for more information on managing the query optimizer. The `optimizer_version` statement hint has precedence over this setting.',
      }),
    ),
  },
  { ref: 'QueryOptions', description: 'Query optimizer configuration.' },
)

export type QueryOptions = Static<typeof QueryOptionsSchema>

export const ExecuteSqlRequestSchema = Type.Object(
  {
    dataBoostEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If this is for a partitioned query and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
      }),
    ),
    paramTypes: Type.Optional(
      Type.Record(Type.String(), TypeSchema, {
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL statement parameters. See the definition of Type for more information about SQL types.',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names must conform to the naming requirements of identifiers as specified at https://cloud.google.com/spanner/docs/lexical#identifiers. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      }),
    ),
    partitionToken: Type.Optional(
      Type.String({
        description:
          'If present, results will be restricted to the specified partition previously created using PartitionQuery(). There must be an exact match for the values of fields common to this message and the PartitionQueryRequest message used to create this partition_token.',
      }),
    ),
    queryMode: Type.Optional(
      Type.Union([Type.Literal('NORMAL'), Type.Literal('PLAN'), Type.Literal('PROFILE')], {
        description:
          'Used to control the amount of debugging information returned in ResultSetStats. If partition_token is set, query_mode can only be set to QueryMode.NORMAL.',
      }),
    ),
    queryOptions: Type.Optional(QueryOptionsSchema),
    requestOptions: Type.Optional(RequestOptionsSchema),
    resumeToken: Type.Optional(
      Type.String({
        description:
          'If this request is resuming a previously interrupted SQL statement execution, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new SQL statement execution to resume where the last one left off. The rest of the request parameters must exactly match the request that yielded this token.',
      }),
    ),
    seqno: Type.Optional(
      Type.String({
        description:
          'A per-transaction sequence number used to identify this request. This field makes each request idempotent such that if the request is received multiple times, at most one will succeed. The sequence number must be monotonically increasing within the transaction. If a request arrives for the first time with an out-of-order sequence number, the transaction may be aborted. Replays of previously handled requests will yield the same response as the first execution. Required for DML statements. Ignored for queries.',
      }),
    ),
    sql: Type.Optional(Type.String({ description: 'Required. The SQL string.' })),
    transaction: Type.Optional(TransactionSelectorSchema),
  },
  { ref: 'ExecuteSqlRequest', description: 'The request for ExecuteSql and ExecuteStreamingSql.' },
)

export type ExecuteSqlRequest = Static<typeof ExecuteSqlRequestSchema>

export const GetDatabaseDdlResponseSchema = Type.Object(
  {
    protoDescriptors: Type.Optional(
      Type.String({
        description:
          'Proto descriptors stored in the database. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      }),
    ),
    statements: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of formatted DDL statements defining the schema of the database specified in the request.',
      }),
    ),
  },
  { ref: 'GetDatabaseDdlResponse', description: 'The response for GetDatabaseDdl.' },
)

export type GetDatabaseDdlResponse = Static<typeof GetDatabaseDdlResponseSchema>

export const GetPolicyOptionsSchema = Type.Object(
  {
    requestedPolicyVersion: Type.Optional(
      Type.Integer({
        description:
          'Optional. The maximum policy version that will be used to format the policy. Valid values are 0, 1, and 3. Requests specifying an invalid value will be rejected. Requests for policies with any conditional role bindings must specify version 3. Policies with no conditional role bindings may specify any valid value or leave the field unset. The policy in the response might use the policy version that you specified, or it might use a lower policy version. For example, if you specify version 3, but the policy has no conditional role bindings, the response uses version 1. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  { ref: 'GetPolicyOptions', description: 'Encapsulates settings provided to GetIamPolicy.' },
)

export type GetPolicyOptions = Static<typeof GetPolicyOptionsSchema>

export const GetIamPolicyRequestSchema = Type.Object(
  { options: Type.Optional(GetPolicyOptionsSchema) },
  { ref: 'GetIamPolicyRequest', description: 'Request message for `GetIamPolicy` method.' },
)

export type GetIamPolicyRequest = Static<typeof GetIamPolicyRequestSchema>

export const IndexedHotKeySchema = Type.Object(
  {
    sparseHotKeys: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description:
          'A (sparse) mapping from key bucket index to the index of the specific hot row key for that key bucket. The index of the hot row key can be translated to the actual row key via the ScanData.VisualizationData.indexed_keys repeated field.',
      }),
    ),
  },
  {
    ref: 'IndexedHotKey',
    description:
      'A message representing a (sparse) collection of hot keys for specific key buckets.',
  },
)

export type IndexedHotKey = Static<typeof IndexedHotKeySchema>

export const KeyRangeInfoSchema = Type.Object(
  {
    contextValues: Type.Optional(
      Type.Array(ContextValueSchema, {
        description: 'The list of context values for this key range.',
      }),
    ),
    endKeyIndex: Type.Optional(
      Type.Integer({ description: 'The index of the end key in indexed_keys.' }),
    ),
    info: Type.Optional(LocalizedStringSchema),
    keysCount: Type.Optional(Type.String({ description: 'The number of keys this range covers.' })),
    metric: Type.Optional(LocalizedStringSchema),
    startKeyIndex: Type.Optional(
      Type.Integer({ description: 'The index of the start key in indexed_keys.' }),
    ),
    timeOffset: Type.Optional(
      Type.String({
        description: 'The time offset. This is the time since the start of the time interval.',
      }),
    ),
    unit: Type.Optional(LocalizedStringSchema),
    value: Type.Optional(Type.Number({ description: 'The value of the metric.' })),
  },
  {
    ref: 'KeyRangeInfo',
    description: 'A message representing information for a key range (possibly one key).',
  },
)

export type KeyRangeInfo = Static<typeof KeyRangeInfoSchema>

export const KeyRangeInfosSchema = Type.Object(
  {
    infos: Type.Optional(
      Type.Array(KeyRangeInfoSchema, { description: 'The list individual KeyRangeInfos.' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({
        description:
          'The total size of the list of all KeyRangeInfos. This may be larger than the number of repeated messages above. If that is the case, this number may be used to determine how many are not being shown.',
      }),
    ),
  },
  {
    ref: 'KeyRangeInfos',
    description: 'A message representing a list of specific information for multiple key ranges.',
  },
)

export type KeyRangeInfos = Static<typeof KeyRangeInfosSchema>

export const IndexedKeyRangeInfosSchema = Type.Object(
  {
    keyRangeInfos: Type.Optional(
      Type.Record(Type.String(), KeyRangeInfosSchema, {
        description:
          'A (sparse) mapping from key bucket index to the KeyRangeInfos for that key bucket.',
      }),
    ),
  },
  {
    ref: 'IndexedKeyRangeInfos',
    description:
      'A message representing a (sparse) collection of KeyRangeInfos for specific key buckets.',
  },
)

export type IndexedKeyRangeInfos = Static<typeof IndexedKeyRangeInfosSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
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
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListBackupOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListBackupOperations call to fetch more of the matching metadata.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description:
          "The list of matching backup long-running operations. Each operation's name will be prefixed by the backup's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that are pending or have completed/failed/canceled within the last 7 days. Operations returned are ordered by `operation.metadata.value.progress.start_time` in descending order starting from the most recently started operation.",
      }),
    ),
  },
  { ref: 'ListBackupOperationsResponse', description: 'The response for ListBackupOperations.' },
)

export type ListBackupOperationsResponse = Static<typeof ListBackupOperationsResponseSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, {
        description:
          'The list of matching backups. Backups returned are ordered by `create_time` in descending order, starting from the most recent `create_time`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListBackups call to fetch more of the matching backups.',
      }),
    ),
  },
  { ref: 'ListBackupsResponse', description: 'The response for ListBackups.' },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const ListDatabaseOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabaseOperations call to fetch more of the matching metadata.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description:
          "The list of matching database long-running operations. Each operation's name will be prefixed by the database's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
      }),
    ),
  },
  {
    ref: 'ListDatabaseOperationsResponse',
    description: 'The response for ListDatabaseOperations.',
  },
)

export type ListDatabaseOperationsResponse = Static<typeof ListDatabaseOperationsResponseSchema>

export const ListDatabaseRolesResponseSchema = Type.Object(
  {
    databaseRoles: Type.Optional(
      Type.Array(DatabaseRoleSchema, { description: 'Database roles that matched the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabaseRoles call to fetch more of the matching roles.',
      }),
    ),
  },
  { ref: 'ListDatabaseRolesResponse', description: 'The response for ListDatabaseRoles.' },
)

export type ListDatabaseRolesResponse = Static<typeof ListDatabaseRolesResponseSchema>

export const ListDatabasesResponseSchema = Type.Object(
  {
    databases: Type.Optional(
      Type.Array(DatabaseSchema, { description: 'Databases that matched the request.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListDatabases call to fetch more of the matching databases.',
      }),
    ),
  },
  { ref: 'ListDatabasesResponse', description: 'The response for ListDatabases.' },
)

export type ListDatabasesResponse = Static<typeof ListDatabasesResponseSchema>

export const ListInstanceConfigOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListInstanceConfigOperations call to fetch more of the matching metadata.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description:
          "The list of matching instance config long-running operations. Each operation's name will be prefixed by the instance config's name. The operation's metadata field type `metadata.type_url` describes the type of the metadata.",
      }),
    ),
  },
  {
    ref: 'ListInstanceConfigOperationsResponse',
    description: 'The response for ListInstanceConfigOperations.',
  },
)

export type ListInstanceConfigOperationsResponse = Static<
  typeof ListInstanceConfigOperationsResponseSchema
>

export const ListInstanceConfigsResponseSchema = Type.Object(
  {
    instanceConfigs: Type.Optional(
      Type.Array(InstanceConfigSchema, {
        description: 'The list of requested instance configurations.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListInstanceConfigs call to fetch more of the matching instance configurations.',
      }),
    ),
  },
  { ref: 'ListInstanceConfigsResponse', description: 'The response for ListInstanceConfigs.' },
)

export type ListInstanceConfigsResponse = Static<typeof ListInstanceConfigsResponseSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(InstanceSchema, { description: 'The list of requested instances.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListInstances call to fetch more of the matching instances.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of unreachable instances. It includes the names of instances whose metadata could not be retrieved within instance_deadline.',
      }),
    ),
  },
  { ref: 'ListInstancesResponse', description: 'The response for ListInstances.' },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const MetricMatrixRowSchema = Type.Object(
  { cols: Type.Optional(Type.Array(Type.Number(), { description: 'The columns of the row.' })) },
  { ref: 'MetricMatrixRow', description: 'A message representing a row of a matrix of floats.' },
)

export type MetricMatrixRow = Static<typeof MetricMatrixRowSchema>

export const MetricMatrixSchema = Type.Object(
  {
    rows: Type.Optional(
      Type.Array(MetricMatrixRowSchema, { description: 'The rows of the matrix.' }),
    ),
  },
  { ref: 'MetricMatrix', description: 'A message representing a matrix of floats.' },
)

export type MetricMatrix = Static<typeof MetricMatrixSchema>

export const MetricSchema = Type.Object(
  {
    aggregation: Type.Optional(
      Type.Union(
        [Type.Literal('AGGREGATION_UNSPECIFIED'), Type.Literal('MAX'), Type.Literal('SUM')],
        { description: 'The aggregation function used to aggregate each key bucket' },
      ),
    ),
    category: Type.Optional(LocalizedStringSchema),
    derived: Type.Optional(DerivedMetricSchema),
    displayLabel: Type.Optional(LocalizedStringSchema),
    hasNonzeroData: Type.Optional(
      Type.Boolean({ description: 'Whether the metric has any non-zero data.' }),
    ),
    hotValue: Type.Optional(
      Type.Number({
        description:
          'The value that is considered hot for the metric. On a per metric basis hotness signals high utilization and something that might potentially be a cause for concern by the end user. hot_value is used to calibrate and scale visual color scales.',
      }),
    ),
    indexedHotKeys: Type.Optional(
      Type.Record(Type.String(), IndexedHotKeySchema, {
        description:
          'The (sparse) mapping from time index to an IndexedHotKey message, representing those time intervals for which there are hot keys.',
      }),
    ),
    indexedKeyRangeInfos: Type.Optional(
      Type.Record(Type.String(), IndexedKeyRangeInfosSchema, {
        description:
          'The (sparse) mapping from time interval index to an IndexedKeyRangeInfos message, representing those time intervals for which there are informational messages concerning key ranges.',
      }),
    ),
    info: Type.Optional(LocalizedStringSchema),
    matrix: Type.Optional(MetricMatrixSchema),
    unit: Type.Optional(LocalizedStringSchema),
    visible: Type.Optional(
      Type.Boolean({ description: 'Whether the metric is visible to the end user.' }),
    ),
  },
  {
    ref: 'Metric',
    description:
      'A message representing the actual monitoring data, values for each key bucket over time, of a metric.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const PrefixNodeSchema = Type.Object(
  {
    dataSourceNode: Type.Optional(
      Type.Boolean({ description: 'Whether this corresponds to a data_source name.' }),
    ),
    depth: Type.Optional(Type.Integer({ description: 'The depth in the prefix hierarchy.' })),
    endIndex: Type.Optional(
      Type.Integer({
        description: 'The index of the end key bucket of the range that this node spans.',
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description: 'The index of the start key bucket of the range that this node spans.',
      }),
    ),
    word: Type.Optional(Type.String({ description: 'The string represented by the prefix node.' })),
  },
  {
    ref: 'PrefixNode',
    description:
      'A message representing a key prefix node in the key prefix hierarchy. for eg. Bigtable keyspaces are lexicographically ordered mappings of keys to values. Keys often have a shared prefix structure where users use the keys to organize data. Eg ///employee In this case Keysight will possibly use one node for a company and reuse it for all employees that fall under the company. Doing so improves legibility in the UI.',
  },
)

export type PrefixNode = Static<typeof PrefixNodeSchema>

export const VisualizationDataSchema = Type.Object(
  {
    dataSourceEndToken: Type.Optional(
      Type.String({ description: 'The token signifying the end of a data_source.' }),
    ),
    dataSourceSeparatorToken: Type.Optional(
      Type.String({
        description:
          'The token delimiting a datasource name from the rest of a key in a data_source.',
      }),
    ),
    diagnosticMessages: Type.Optional(
      Type.Array(DiagnosticMessageSchema, {
        description: 'The list of messages (info, alerts, ...)',
      }),
    ),
    endKeyStrings: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'We discretize the entire keyspace into buckets. Assuming each bucket has an inclusive keyrange and covers keys from k(i) ... k(n). In this case k(n) would be an end key for a given range. end_key_string is the collection of all such end keys',
      }),
    ),
    hasPii: Type.Optional(Type.Boolean({ description: 'Whether this scan contains PII.' })),
    indexedKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Keys of key ranges that contribute significantly to a given metric Can be thought of as heavy hitters.',
      }),
    ),
    keySeparator: Type.Optional(
      Type.String({ description: 'The token delimiting the key prefixes.' }),
    ),
    keyUnit: Type.Optional(
      Type.Union(
        [Type.Literal('KEY_UNIT_UNSPECIFIED'), Type.Literal('KEY'), Type.Literal('CHUNK')],
        { description: "The unit for the key: e.g. 'key' or 'chunk'." },
      ),
    ),
    metrics: Type.Optional(
      Type.Array(MetricSchema, { description: 'The list of data objects for each metric.' }),
    ),
    prefixNodes: Type.Optional(
      Type.Array(PrefixNodeSchema, {
        description: 'The list of extracted key prefix nodes used in the key prefix hierarchy.',
      }),
    ),
  },
  { ref: 'VisualizationData' },
)

export type VisualizationData = Static<typeof VisualizationDataSchema>

export const ScanDataSchema = Type.Object(
  {
    data: Type.Optional(VisualizationDataSchema),
    endTime: Type.Optional(
      Type.String({ description: 'The upper bound for when the contained data is defined.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'A range of time (inclusive) for when the contained data is defined. The lower bound for when the contained data is defined.',
      }),
    ),
  },
  {
    ref: 'ScanData',
    description:
      'ScanData contains Cloud Key Visualizer scan data used by the caller to construct a visualization.',
  },
)

export type ScanData = Static<typeof ScanDataSchema>

export const ScanSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Additional information provided by the implementer.' },
      ),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'The upper bound for when the scan is defined.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the scan, specific to the Database service implementing this interface.',
      }),
    ),
    scanData: Type.Optional(ScanDataSchema),
    startTime: Type.Optional(
      Type.String({
        description:
          'A range of time (inclusive) for when the scan is defined. The lower bound for when the scan is defined.',
      }),
    ),
  },
  {
    ref: 'Scan',
    description: 'Scan is a structure which describes Cloud Key Visualizer scan information.',
  },
)

export type Scan = Static<typeof ScanSchema>

export const ListScansResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    scans: Type.Optional(
      Type.Array(ScanSchema, {
        description: 'Available scans based on the list query parameters.',
      }),
    ),
  },
  { ref: 'ListScansResponse', description: 'Response method from the ListScans method.' },
)

export type ListScansResponse = Static<typeof ListScansResponseSchema>

export const ListSessionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          '`next_page_token` can be sent in a subsequent ListSessions call to fetch more of the matching sessions.',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(SessionSchema, { description: 'The list of requested sessions.' }),
    ),
  },
  { ref: 'ListSessionsResponse', description: 'The response for ListSessions.' },
)

export type ListSessionsResponse = Static<typeof ListSessionsResponseSchema>

export const OptimizeRestoredDatabaseMetadataSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the restored database being optimized.' }),
    ),
    progress: Type.Optional(OperationProgressSchema),
  },
  {
    ref: 'OptimizeRestoredDatabaseMetadata',
    description:
      'Metadata type for the long-running operation used to track the progress of optimizations performed on a newly restored database. This long-running operation is automatically created by the system after the successful completion of a database restore, and cannot be cancelled.',
  },
)

export type OptimizeRestoredDatabaseMetadata = Static<typeof OptimizeRestoredDatabaseMetadataSchema>

export const PartialResultSetSchema = Type.Object(
  {
    chunkedValue: Type.Optional(
      Type.Boolean({
        description:
          'If true, then the final value in values is chunked, and must be combined with more values from subsequent `PartialResultSet`s to obtain a complete field value.',
      }),
    ),
    metadata: Type.Optional(ResultSetMetadataSchema),
    resumeToken: Type.Optional(
      Type.String({
        description:
          'Streaming calls might be interrupted for a variety of reasons, such as TCP connection loss. If this occurs, the stream of results can be resumed by re-sending the original request and including `resume_token`. Note that executing any other transaction in the same session invalidates the token.',
      }),
    ),
    stats: Type.Optional(ResultSetStatsSchema),
    values: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'A streamed result set consists of a stream of values, which might be split into many `PartialResultSet` messages to accommodate large rows and/or large values. Every N complete values defines a row, where N is equal to the number of entries in metadata.row_type.fields. Most values are encoded based on type as described here. It is possible that the last value in values is "chunked", meaning that the rest of the value is sent in subsequent `PartialResultSet`(s). This is denoted by the chunked_value field. Two or more chunked values can be merged to form a complete value as follows: * `bool/number/null`: cannot be chunked * `string`: concatenate the strings * `list`: concatenate the lists. If the last element in a list is a `string`, `list`, or `object`, merge it with the first element in the next list by applying these rules recursively. * `object`: concatenate the (field name, field value) pairs. If a field name is duplicated, then apply these rules recursively to merge the field values. Some examples of merging: # Strings are concatenated. "foo", "bar" => "foobar" # Lists of non-strings are concatenated. [2, 3], [4] => [2, 3, 4] # Lists are concatenated, but the last and first elements are merged # because they are strings. ["a", "b"], ["c", "d"] => ["a", "bc", "d"] # Lists are concatenated, but the last and first elements are merged # because they are lists. Recursively, the last and first elements # of the inner lists are merged because they are strings. ["a", ["b", "c"]], [["d"], "e"] => ["a", ["b", "cd"], "e"] # Non-overlapping object fields are combined. {"a": "1"}, {"b": "2"} => {"a": "1", "b": 2"} # Overlapping object fields are merged. {"a": "1"}, {"a": "2"} => {"a": "12"} # Examples of merging objects containing lists of strings. {"a": ["1"]}, {"a": ["2"]} => {"a": ["12"]} For a more complete example, suppose a streaming SQL query is yielding a result set whose rows contain a single string field. The following `PartialResultSet`s might be yielded: { "metadata": { ... } "values": ["Hello", "W"] "chunked_value": true "resume_token": "Af65..." } { "values": ["orl"] "chunked_value": true } { "values": ["d"] "resume_token": "Zx1B..." } This sequence of `PartialResultSet`s encodes two rows, one containing the field value `"Hello"`, and a second containing the field value `"World" = "W" + "orl" + "d"`. Not all `PartialResultSet`s contain a `resume_token`. Execution can only be resumed from a previously yielded `resume_token`. For the above sequence of `PartialResultSet`s, resuming the query with `"resume_token": "Af65..."` will yield results from the `PartialResultSet` with value `["orl"]`.',
      }),
    ),
  },
  {
    ref: 'PartialResultSet',
    description:
      'Partial results from a streaming read or SQL query. Streaming reads and SQL queries better tolerate large result sets, large rows, and large values, but are a little trickier to consume.',
  },
)

export type PartialResultSet = Static<typeof PartialResultSetSchema>

export const PartitionSchema = Type.Object(
  {
    partitionToken: Type.Optional(
      Type.String({
        description:
          'This token can be passed to Read, StreamingRead, ExecuteSql, or ExecuteStreamingSql requests to restrict the results to those identified by this partition token.',
      }),
    ),
  },
  {
    ref: 'Partition',
    description: 'Information returned for each partition returned in a PartitionResponse.',
  },
)

export type Partition = Static<typeof PartitionSchema>

export const PartitionOptionsSchema = Type.Object(
  {
    maxPartitions: Type.Optional(
      Type.String({
        description:
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired maximum number of partitions to return. For example, this may be set to the number of workers available. The default for this option is currently 10,000. The maximum value is currently 200,000. This is only a hint. The actual number of partitions returned may be smaller or larger than this maximum count request.',
      }),
    ),
    partitionSizeBytes: Type.Optional(
      Type.String({
        description:
          '**Note:** This hint is currently ignored by PartitionQuery and PartitionRead requests. The desired data size for each partition generated. The default for this option is currently 1 GiB. This is only a hint. The actual size of each partition may be smaller or larger than this size request.',
      }),
    ),
  },
  {
    ref: 'PartitionOptions',
    description: 'Options for a PartitionQueryRequest and PartitionReadRequest.',
  },
)

export type PartitionOptions = Static<typeof PartitionOptionsSchema>

export const PartitionQueryRequestSchema = Type.Object(
  {
    paramTypes: Type.Optional(
      Type.Record(Type.String(), TypeSchema, {
        description:
          'It is not always possible for Cloud Spanner to infer the right SQL type from a JSON value. For example, values of type `BYTES` and values of type `STRING` both appear in params as JSON strings. In these cases, `param_types` can be used to specify the exact SQL type for some or all of the SQL query parameters. See the definition of Type for more information about SQL types.',
      }),
    ),
    params: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Parameter names and values that bind to placeholders in the SQL string. A parameter placeholder consists of the `@` character followed by the parameter name (for example, `@firstName`). Parameter names can contain letters, numbers, and underscores. Parameters can appear anywhere that a literal value is expected. The same parameter name can be used more than once, for example: `"WHERE id > @msg_id AND id < @msg_id + 100"` It is an error to execute a SQL statement with unbound parameters.',
      }),
    ),
    partitionOptions: Type.Optional(PartitionOptionsSchema),
    sql: Type.Optional(
      Type.String({
        description:
          'Required. The query request to generate partitions for. The request will fail if the query is not root partitionable. The query plan of a root partitionable query has a single distributed union operator. A distributed union operator conceptually divides one or more tables into multiple splits, remotely evaluates a subquery independently on each split, and then unions all results. This must not contain DML commands, such as INSERT, UPDATE, or DELETE. Use ExecuteStreamingSql with a PartitionedDml transaction for large, partition-friendly DML operations.',
      }),
    ),
    transaction: Type.Optional(TransactionSelectorSchema),
  },
  { ref: 'PartitionQueryRequest', description: 'The request for PartitionQuery' },
)

export type PartitionQueryRequest = Static<typeof PartitionQueryRequestSchema>

export const PartitionReadRequestSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The columns of table to be returned for each row matching this request.',
      }),
    ),
    index: Type.Optional(
      Type.String({
        description:
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
      }),
    ),
    keySet: Type.Optional(KeySetSchema),
    partitionOptions: Type.Optional(PartitionOptionsSchema),
    table: Type.Optional(
      Type.String({ description: 'Required. The name of the table in the database to be read.' }),
    ),
    transaction: Type.Optional(TransactionSelectorSchema),
  },
  { ref: 'PartitionReadRequest', description: 'The request for PartitionRead' },
)

export type PartitionReadRequest = Static<typeof PartitionReadRequestSchema>

export const PartitionResponseSchema = Type.Object(
  {
    partitions: Type.Optional(
      Type.Array(PartitionSchema, { description: 'Partitions created by this request.' }),
    ),
    transaction: Type.Optional(TransactionSchema),
  },
  { ref: 'PartitionResponse', description: 'The response for PartitionQuery or PartitionRead' },
)

export type PartitionResponse = Static<typeof PartitionResponseSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const ReadRequestSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The columns of table to be returned for each row matching this request.',
      }),
    ),
    dataBoostEnabled: Type.Optional(
      Type.Boolean({
        description:
          'If this is for a partitioned read and this field is set to `true`, the request will be executed via Spanner independent compute resources. If the field is set to `true` but the request does not set `partition_token`, the API will return an `INVALID_ARGUMENT` error.',
      }),
    ),
    index: Type.Optional(
      Type.String({
        description:
          'If non-empty, the name of an index on table. This index is used instead of the table primary key when interpreting key_set and sorting result rows. See key_set for further information.',
      }),
    ),
    keySet: Type.Optional(KeySetSchema),
    limit: Type.Optional(
      Type.String({
        description:
          'If greater than zero, only the first `limit` rows are yielded. If `limit` is zero, the default is no limit. A limit cannot be specified if `partition_token` is set.',
      }),
    ),
    partitionToken: Type.Optional(
      Type.String({
        description:
          'If present, results will be restricted to the specified partition previously created using PartitionRead(). There must be an exact match for the values of fields common to this message and the PartitionReadRequest message used to create this partition_token.',
      }),
    ),
    requestOptions: Type.Optional(RequestOptionsSchema),
    resumeToken: Type.Optional(
      Type.String({
        description:
          'If this request is resuming a previously interrupted read, `resume_token` should be copied from the last PartialResultSet yielded before the interruption. Doing this enables the new read to resume where the last read left off. The rest of the request parameters must exactly match the request that yielded this token.',
      }),
    ),
    table: Type.Optional(
      Type.String({ description: 'Required. The name of the table in the database to be read.' }),
    ),
    transaction: Type.Optional(TransactionSelectorSchema),
  },
  { ref: 'ReadRequest', description: 'The request for Read and StreamingRead.' },
)

export type ReadRequest = Static<typeof ReadRequestSchema>

export const RestoreDatabaseEncryptionConfigSchema = Type.Object(
  {
    encryptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_TYPE_UNSPECIFIED'),
          Type.Literal('USE_CONFIG_DEFAULT_OR_BACKUP_ENCRYPTION'),
          Type.Literal('GOOGLE_DEFAULT_ENCRYPTION'),
          Type.Literal('CUSTOMER_MANAGED_ENCRYPTION'),
        ],
        { description: 'Required. The encryption type of the restored database.' },
      ),
    ),
    kmsKeyName: Type.Optional(
      Type.String({
        description:
          'Optional. The Cloud KMS key that will be used to encrypt/decrypt the restored database. This field should be set only when encryption_type is `CUSTOMER_MANAGED_ENCRYPTION`. Values are of the form `projects//locations//keyRings//cryptoKeys/`.',
      }),
    ),
  },
  {
    ref: 'RestoreDatabaseEncryptionConfig',
    description: 'Encryption configuration for the restored database.',
  },
)

export type RestoreDatabaseEncryptionConfig = Static<typeof RestoreDatabaseEncryptionConfigSchema>

export const RestoreDatabaseMetadataSchema = Type.Object(
  {
    backupInfo: Type.Optional(BackupInfoSchema),
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which cancellation of this operation was received. Operations.CancelOperation starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the database being created and restored to.' }),
    ),
    optimizeDatabaseOperationName: Type.Optional(
      Type.String({
        description:
          'If exists, the name of the long-running operation that will be used to track the post-restore optimization process to optimize the performance of the restored database, and remove the dependency on the restore source. The name is of the form `projects//instances//databases//operations/` where the is the name of database being created and restored to. The metadata type of the long-running operation is OptimizeRestoredDatabaseMetadata. This long-running operation will be automatically created by the system after the RestoreDatabase long-running operation completes successfully. This operation will not be created if the restore was not successful.',
      }),
    ),
    progress: Type.Optional(OperationProgressSchema),
    sourceType: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('BACKUP')], {
        description: 'The type of the restore source.',
      }),
    ),
  },
  {
    ref: 'RestoreDatabaseMetadata',
    description: 'Metadata type for the long-running operation returned by RestoreDatabase.',
  },
)

export type RestoreDatabaseMetadata = Static<typeof RestoreDatabaseMetadataSchema>

export const RestoreDatabaseRequestSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.String({
        description:
          'Name of the backup from which to restore. Values are of the form `projects//instances//backups/`.',
      }),
    ),
    databaseId: Type.Optional(
      Type.String({
        description:
          'Required. The id of the database to create and restore to. This database must not already exist. The `database_id` appended to `parent` forms the full database name of the form `projects//instances//databases/`.',
      }),
    ),
    encryptionConfig: Type.Optional(RestoreDatabaseEncryptionConfigSchema),
  },
  { ref: 'RestoreDatabaseRequest', description: 'The request for RestoreDatabase.' },
)

export type RestoreDatabaseRequest = Static<typeof RestoreDatabaseRequestSchema>

export const RollbackRequestSchema = Type.Object(
  {
    transactionId: Type.Optional(
      Type.String({ description: 'Required. The transaction to roll back.' }),
    ),
  },
  { ref: 'RollbackRequest', description: 'The request for Rollback.' },
)

export type RollbackRequest = Static<typeof RollbackRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "REQUIRED: The set of permissions to check for 'resource'. Permissions with wildcards (such as '*', 'spanner.*', 'spanner.instances.*') are not allowed.",
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const UpdateDatabaseDdlMetadataSchema = Type.Object(
  {
    commitTimestamps: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Reports the commit timestamps of all statements that have succeeded so far, where `commit_timestamps[i]` is the commit timestamp for the statement `statements[i]`.',
      }),
    ),
    database: Type.Optional(Type.String({ description: 'The database being modified.' })),
    progress: Type.Optional(
      Type.Array(OperationProgressSchema, {
        description:
          'The progress of the UpdateDatabaseDdl operations. Currently, only index creation statements will have a continuously updating progress. For non-index creation statements, `progress[i]` will have start time and end time populated with commit timestamp of operation, as well as a progress of 100% once the operation has completed. `progress[i]` is the operation progress for `statements[i]`.',
      }),
    ),
    statements: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For an update this list contains all the statements. For an individual statement, this list contains only that statement.',
      }),
    ),
    throttled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. When true, indicates that the operation is throttled e.g. due to resource constraints. When resources become available the operation will resume and this field will be false again.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateDatabaseDdlMetadata',
    description: 'Metadata type for the operation returned by UpdateDatabaseDdl.',
  },
)

export type UpdateDatabaseDdlMetadata = Static<typeof UpdateDatabaseDdlMetadataSchema>

export const UpdateDatabaseDdlRequestSchema = Type.Object(
  {
    operationId: Type.Optional(
      Type.String({
        description:
          'If empty, the new update request is assigned an automatically-generated operation ID. Otherwise, `operation_id` is used to construct the name of the resulting Operation. Specifying an explicit operation ID simplifies determining whether the statements were executed in the event that the UpdateDatabaseDdl call is replayed, or the return value is otherwise lost: the database and `operation_id` fields can be combined to form the name of the resulting longrunning.Operation: `/operations/`. `operation_id` should be unique within the database, and must be a valid identifier: `a-z*`. Note that automatically-generated operation IDs always begin with an underscore. If the named operation already exists, UpdateDatabaseDdl returns `ALREADY_EXISTS`.',
      }),
    ),
    protoDescriptors: Type.Optional(
      Type.String({
        description:
          'Optional. Proto descriptors used by CREATE/ALTER PROTO BUNDLE statements. Contains a protobuf-serialized [google.protobuf.FileDescriptorSet](https://github.com/protocolbuffers/protobuf/blob/main/src/google/protobuf/descriptor.proto). To generate it, [install](https://grpc.io/docs/protoc-installation/) and run `protoc` with --include_imports and --descriptor_set_out. For example, to generate for moon/shot/app.proto, run """ $protoc --proto_path=/app_path --proto_path=/lib_path \\ --include_imports \\ --descriptor_set_out=descriptors.data \\ moon/shot/app.proto """ For more details, see protobuffer [self description](https://developers.google.com/protocol-buffers/docs/techniques#self-description).',
      }),
    ),
    statements: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. DDL statements to be applied to the database.',
      }),
    ),
  },
  {
    ref: 'UpdateDatabaseDdlRequest',
    description:
      'Enqueues the given DDL statements to be applied, in order but not necessarily all at once, to the database schema at some point (or points) in the future. The server checks that the statements are executable (syntactically valid, name tables that exist, etc.) before enqueueing them, but they may still fail upon later execution (e.g., if a statement from another batch of statements is applied first and it conflicts in some way, or if there is some data-related problem like a `NULL` value in a column to which `NOT NULL` would be added). If a statement fails, all subsequent statements in the batch are automatically cancelled. Each batch of statements is assigned a name which can be used with the Operations API to monitor progress. See the operation_id field for more details.',
  },
)

export type UpdateDatabaseDdlRequest = Static<typeof UpdateDatabaseDdlRequestSchema>

export const UpdateDatabaseRequestSchema = Type.Object(
  {
    database: Type.Optional(DatabaseSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The list of fields to update. Currently, only `enable_drop_protection` field can be updated.',
      }),
    ),
  },
  { ref: 'UpdateDatabaseRequest', description: 'The request for UpdateDatabase.' },
)

export type UpdateDatabaseRequest = Static<typeof UpdateDatabaseRequestSchema>

export const UpdateDatabaseMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is best-effort).',
      }),
    ),
    progress: Type.Optional(OperationProgressSchema),
    request: Type.Optional(UpdateDatabaseRequestSchema),
  },
  {
    ref: 'UpdateDatabaseMetadata',
    description: 'Metadata type for the operation returned by UpdateDatabase.',
  },
)

export type UpdateDatabaseMetadata = Static<typeof UpdateDatabaseMetadataSchema>

export const UpdateInstanceConfigMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({ description: 'The time at which this operation was cancelled.' }),
    ),
    instanceConfig: Type.Optional(InstanceConfigSchema),
    progress: Type.Optional(InstanceOperationProgressSchema),
  },
  {
    ref: 'UpdateInstanceConfigMetadata',
    description: 'Metadata type for the operation returned by UpdateInstanceConfig.',
  },
)

export type UpdateInstanceConfigMetadata = Static<typeof UpdateInstanceConfigMetadataSchema>

export const UpdateInstanceConfigRequestSchema = Type.Object(
  {
    instanceConfig: Type.Optional(InstanceConfigSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. A mask specifying which fields in InstanceConfig should be updated. The field mask must always be specified; this prevents any future fields in InstanceConfig from being erased accidentally by clients that do not know about them. Only display_name and labels can be updated.',
      }),
    ),
    validateOnly: Type.Optional(
      Type.Boolean({
        description:
          'An option to validate, but not actually execute, a request, and provide the same response.',
      }),
    ),
  },
  {
    ref: 'UpdateInstanceConfigRequest',
    description: 'The request for UpdateInstanceConfigRequest.',
  },
)

export type UpdateInstanceConfigRequest = Static<typeof UpdateInstanceConfigRequestSchema>

export const UpdateInstanceMetadataSchema = Type.Object(
  {
    cancelTime: Type.Optional(
      Type.String({
        description:
          'The time at which this operation was cancelled. If set, this operation is in the process of undoing itself (which is guaranteed to succeed) and cannot be cancelled again.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'The time at which this operation failed or was completed successfully.',
      }),
    ),
    instance: Type.Optional(InstanceSchema),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which UpdateInstance request was received.' }),
    ),
  },
  {
    ref: 'UpdateInstanceMetadata',
    description: 'Metadata type for the operation returned by UpdateInstance.',
  },
)

export type UpdateInstanceMetadata = Static<typeof UpdateInstanceMetadataSchema>

export const UpdateInstanceRequestSchema = Type.Object(
  {
    fieldMask: Type.Optional(
      Type.String({
        description:
          'Required. A mask specifying which fields in Instance should be updated. The field mask must always be specified; this prevents any future fields in Instance from being erased accidentally by clients that do not know about them.',
      }),
    ),
    instance: Type.Optional(InstanceSchema),
  },
  { ref: 'UpdateInstanceRequest', description: 'The request for UpdateInstance.' },
)

export type UpdateInstanceRequest = Static<typeof UpdateInstanceRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
