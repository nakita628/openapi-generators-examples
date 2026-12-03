import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BuildBazelRemoteExecutionV2DigestSchema = type({
  'hash?': type('string').describe(
    'The hash. In the case of SHA-256, it will always be a lowercase hex string exactly 64 characters long.',
  ),
  'sizeBytes?': type('string').describe('The size of the blob, in bytes.'),
}).describe(
  'A content digest. A digest for a given blob consists of the size of the blob and its hash. The hash algorithm to use is defined by the server. The size is considered to be an integral part of the digest and cannot be separated. That is, even if the `hash` field is correctly specified but `size_bytes` is not, the server MUST reject the request. The reason for including the size in the digest is as follows: in a great many cases, the server needs to know the size of the blob it is about to work with prior to starting an operation with it, such as flattening Merkle tree structures or streaming it to a worker. Technically, the server could implement a separate metadata store, but this results in a significantly more complicated implementation as opposed to having the client specify the size up-front (or storing the size along with the digest in every message where digests are embedded). This does mean that the API leaks some implementation details of (what we consider to be) a reasonable server implementation, but we consider this to be a worthwhile tradeoff. When a `Digest` is used to refer to a proto message, it always refers to the message in binary encoded form. To ensure consistent hashing, clients and servers MUST ensure that they serialize messages according to the following rules, even if there are alternate valid encodings for the same message: * Fields are serialized in tag order. * There are no unknown fields. * There are no duplicate fields. * Fields are serialized according to the default semantics for their type. Most protocol buffer implementations will always follow these rules when serializing, but care should be taken to avoid shortcuts. For instance, concatenating two messages to merge them may produce duplicate fields.',
)

export type BuildBazelRemoteExecutionV2Digest = typeof BuildBazelRemoteExecutionV2DigestSchema.infer

export const BuildBazelRemoteExecutionV2PlatformPropertySchema = type({
  'name?': type('string').describe('The property name.'),
  'value?': type('string').describe('The property value.'),
}).describe(
  "A single property for the environment. The server is responsible for specifying the property `name`s that it accepts. If an unknown `name` is provided in the requirements for an Action, the server SHOULD reject the execution request. If permitted by the server, the same `name` may occur multiple times. The server is also responsible for specifying the interpretation of property `value`s. For instance, a property describing how much RAM must be available may be interpreted as allowing a worker with 16GB to fulfill a request for 8GB, while a property describing the OS environment on which the action must be performed may require an exact match with the worker's OS. The server MAY use the `value` of one or more properties to determine how it sets up the execution environment, such as by making specific system files available to the worker. Both names and values are typically case-sensitive. Note that the platform is implicitly part of the action digest, so even tiny changes in the names or values (like changing case) may result in different action cache entries.",
)

export type BuildBazelRemoteExecutionV2PlatformProperty =
  typeof BuildBazelRemoteExecutionV2PlatformPropertySchema.infer

export const BuildBazelRemoteExecutionV2PlatformSchema = type({
  'properties?': type(BuildBazelRemoteExecutionV2PlatformPropertySchema)
    .array()
    .describe(
      'The properties that make up this platform. In order to ensure that equivalent `Platform`s always hash to the same value, the properties MUST be lexicographically sorted by name, and then by value. Sorting of strings is done by code point, equivalently, by the UTF-8 bytes.',
    ),
}).describe(
  "A `Platform` is a set of requirements, such as hardware, operating system, or compiler toolchain, for an Action's execution environment. A `Platform` is represented as a series of key-value pairs representing the properties that are required of the platform.",
)

export type BuildBazelRemoteExecutionV2Platform =
  typeof BuildBazelRemoteExecutionV2PlatformSchema.infer

export const BuildBazelRemoteExecutionV2ActionSchema = type({
  'commandDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest of the Command to run, which MUST be present in the ContentAddressableStorage.',
  ),
  'doNotCache?': type('boolean').describe(
    "If true, then the `Action`'s result cannot be cached, and in-flight requests for the same `Action` may not be merged.",
  ),
  'inputRootDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest of the root Directory for the input files. The files in the directory tree are available in the correct location on the build machine before the command is executed. The root directory, as well as every subdirectory and content blob referred to, MUST be in the ContentAddressableStorage.',
  ),
  'platform?': BuildBazelRemoteExecutionV2PlatformSchema.describe(
    'The optional platform requirements for the execution environment. The server MAY choose to execute the action on any worker satisfying the requirements, so the client SHOULD ensure that running the action on any such worker will have the same result. A detailed lexicon for this can be found in the accompanying platform.md. New in version 2.2: clients SHOULD set these platform properties as well as those in the Command. Servers SHOULD prefer those set here.',
  ),
  'salt?': type('string').describe(
    'An optional additional salt value used to place this `Action` into a separate cache namespace from other instances having the same field contents. This salt typically comes from operational configuration specific to sources such as repo and service configuration, and allows disowning an entire set of ActionResults that might have been poisoned by buggy software or tool failures.',
  ),
  'timeout?': type('string').describe(
    'A timeout after which the execution should be killed. If the timeout is absent, then the client is specifying that the execution should continue as long as the server will let it. The server SHOULD impose a timeout if the client does not specify one, however, if the client does specify a timeout that is longer than the server\'s maximum timeout, the server MUST reject the request. The timeout is only intended to cover the "execution" of the specified action and not time in queue nor any overheads before or after execution such as marshalling inputs/outputs. The server SHOULD avoid including time spent the client doesn\'t have control over, and MAY extend or reduce the timeout to account for delays or speedups that occur during execution itself (e.g., lazily loading data from the Content Addressable Storage, live migration of virtual machines, emulation overhead). The timeout is a part of the Action message, and therefore two `Actions` with different timeouts are different, even if they are otherwise identical. This is because, if they were not, running an `Action` with a lower timeout than is required might result in a cache hit from an execution run with a longer timeout, hiding the fact that the timeout is too short. By encoding it directly in the `Action`, a lower timeout will result in a cache miss and the execution timeout will fail immediately, rather than whenever the cache entry gets evicted.',
  ),
}).describe(
  'An `Action` captures all the information about an execution which is required to reproduce it. `Action`s are the core component of the [Execution] service. A single `Action` represents a repeatable action that can be performed by the execution service. `Action`s can be succinctly identified by the digest of their wire format encoding and, once an `Action` has been executed, will be cached in the action cache. Future requests can then use the cached result rather than needing to run afresh. When a server completes execution of an Action, it MAY choose to cache the result in the ActionCache unless `do_not_cache` is `true`. Clients SHOULD expect the server to do so. By default, future calls to Execute the same `Action` will also serve their results from the cache. Clients must take care to understand the caching behaviour. Ideally, all `Action`s will be reproducible so that serving a result from cache is always desirable and correct.',
)

export type BuildBazelRemoteExecutionV2Action = typeof BuildBazelRemoteExecutionV2ActionSchema.infer

export const BuildBazelRemoteExecutionV2ExecutedActionMetadataSchema = type({
  'auxiliaryMetadata?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'Details that are specific to the kind of worker used. For example, on POSIX-like systems this could contain a message with getrusage(2) statistics.',
    ),
  'executionCompletedTimestamp?': type('string').describe(
    'When the worker completed executing the action command.',
  ),
  'executionStartTimestamp?': type('string').describe(
    'When the worker started executing the action command.',
  ),
  'inputFetchCompletedTimestamp?': type('string').describe(
    'When the worker finished fetching action inputs.',
  ),
  'inputFetchStartTimestamp?': type('string').describe(
    'When the worker started fetching action inputs.',
  ),
  'outputUploadCompletedTimestamp?': type('string').describe(
    'When the worker finished uploading action outputs.',
  ),
  'outputUploadStartTimestamp?': type('string').describe(
    'When the worker started uploading action outputs.',
  ),
  'queuedTimestamp?': type('string').describe('When was the action added to the queue.'),
  'virtualExecutionDuration?': type('string').describe(
    'New in v2.3: the amount of time the worker spent executing the action command, potentially computed using a worker-specific virtual clock. The virtual execution duration is only intended to cover the "execution" of the specified action and not time in queue nor any overheads before or after execution such as marshalling inputs/outputs. The server SHOULD avoid including time spent the client doesn\'t have control over, and MAY extend or reduce the execution duration to account for delays or speedups that occur during execution itself (e.g., lazily loading data from the Content Addressable Storage, live migration of virtual machines, emulation overhead). The method of timekeeping used to compute the virtual execution duration MUST be consistent with what is used to enforce the Action\'s `timeout`. There is no relationship between the virtual execution duration and the values of `execution_start_timestamp` and `execution_completed_timestamp`.',
  ),
  'worker?': type('string').describe('The name of the worker which ran the execution.'),
  'workerCompletedTimestamp?': type('string').describe(
    'When the worker completed the action, including all stages.',
  ),
  'workerStartTimestamp?': type('string').describe('When the worker received the action.'),
}).describe('ExecutedActionMetadata contains details about a completed execution.')

export type BuildBazelRemoteExecutionV2ExecutedActionMetadata =
  typeof BuildBazelRemoteExecutionV2ExecutedActionMetadataSchema.infer

export const BuildBazelRemoteExecutionV2OutputDirectorySchema = type({
  'isTopologicallySorted?': type('boolean').describe(
    'If set, consumers MAY make the following assumptions about the directories contained in the the Tree, so that it may be instantiated on a local file system by scanning through it sequentially: - All directories with the same binary representation are stored exactly once. - All directories, apart from the root directory, are referenced by at least one parent directory. - Directories are stored in topological order, with parents being stored before the child. The root directory is thus the first to be stored. Additionally, the Tree MUST be encoded as a stream of records, where each record has the following format: - A tag byte, having one of the following two values: - (1 << 3) | 2 == 0x0a: First record (the root directory). - (2 << 3) | 2 == 0x12: Any subsequent records (child directories). - The size of the directory, encoded as a base 128 varint. - The contents of the directory, encoded as a binary serialized Protobuf message. This encoding is a subset of the Protobuf wire format of the Tree message. As it is only permitted to store data associated with field numbers 1 and 2, the tag MUST be encoded as a single byte. More details on the Protobuf wire format can be found here: https://developers.google.com/protocol-buffers/docs/encoding It is recommended that implementations using this feature construct Tree objects manually using the specification given above, as opposed to using a Protobuf library to marshal a full Tree message. As individual Directory messages already need to be marshaled to compute their digests, constructing the Tree object manually avoids redundant marshaling.',
  ),
  'path?': type('string').describe(
    'The full path of the directory relative to the working directory. The path separator is a forward slash `/`. Since this is a relative path, it MUST NOT begin with a leading forward slash. The empty string value is allowed, and it denotes the entire working directory.',
  ),
  'treeDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    "The digest of the encoded Tree proto containing the directory's contents.",
  ),
}).describe(
  "An `OutputDirectory` is the output in an `ActionResult` corresponding to a directory's full contents rather than a single file.",
)

export type BuildBazelRemoteExecutionV2OutputDirectory =
  typeof BuildBazelRemoteExecutionV2OutputDirectorySchema.infer

export const BuildBazelRemoteExecutionV2NodePropertySchema = type({
  'name?': type('string').describe('The property name.'),
  'value?': type('string').describe('The property value.'),
}).describe(
  'A single property for FileNodes, DirectoryNodes, and SymlinkNodes. The server is responsible for specifying the property `name`s that it accepts. If permitted by the server, the same `name` may occur multiple times.',
)

export type BuildBazelRemoteExecutionV2NodeProperty =
  typeof BuildBazelRemoteExecutionV2NodePropertySchema.infer

export const BuildBazelRemoteExecutionV2NodePropertiesSchema = type({
  'mtime?': type('string').describe("The file's last modification timestamp."),
  'properties?': type(BuildBazelRemoteExecutionV2NodePropertySchema)
    .array()
    .describe('A list of string-based NodeProperties.'),
  'unixMode?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The UNIX file mode, e.g., 0755.',
  ),
}).describe(
  'Node properties for FileNodes, DirectoryNodes, and SymlinkNodes. The server is responsible for specifying the properties that it accepts.',
)

export type BuildBazelRemoteExecutionV2NodeProperties =
  typeof BuildBazelRemoteExecutionV2NodePropertiesSchema.infer

export const BuildBazelRemoteExecutionV2OutputSymlinkSchema = type({
  'nodeProperties?': BuildBazelRemoteExecutionV2NodePropertiesSchema,
  'path?': type('string').describe(
    'The full path of the symlink relative to the working directory, including the filename. The path separator is a forward slash `/`. Since this is a relative path, it MUST NOT begin with a leading forward slash.',
  ),
  'target?': type('string').describe(
    'The target path of the symlink. The path separator is a forward slash `/`. The target path can be relative to the parent directory of the symlink or it can be an absolute path starting with `/`. Support for absolute paths can be checked using the Capabilities API. `..` components are allowed anywhere in the target path.',
  ),
}).describe(
  'An `OutputSymlink` is similar to a Symlink, but it is used as an output in an `ActionResult`. `OutputSymlink` is binary-compatible with `SymlinkNode`.',
)

export type BuildBazelRemoteExecutionV2OutputSymlink =
  typeof BuildBazelRemoteExecutionV2OutputSymlinkSchema.infer

export const BuildBazelRemoteExecutionV2OutputFileSchema = type({
  'contents?': type('string').describe(
    'The contents of the file if inlining was requested. The server SHOULD NOT inline file contents unless requested by the client in the GetActionResultRequest message. The server MAY omit inlining, even if requested, and MUST do so if inlining would cause the response to exceed message size limits. Clients SHOULD NOT populate this field when uploading to the cache.',
  ),
  'digest?': BuildBazelRemoteExecutionV2DigestSchema.describe("The digest of the file's content."),
  'isExecutable?': type('boolean').describe('True if file is executable, false otherwise.'),
  'nodeProperties?': BuildBazelRemoteExecutionV2NodePropertiesSchema,
  'path?': type('string').describe(
    'The full path of the file relative to the working directory, including the filename. The path separator is a forward slash `/`. Since this is a relative path, it MUST NOT begin with a leading forward slash.',
  ),
}).describe(
  'An `OutputFile` is similar to a FileNode, but it is used as an output in an `ActionResult`. It allows a full file path rather than only a name.',
)

export type BuildBazelRemoteExecutionV2OutputFile =
  typeof BuildBazelRemoteExecutionV2OutputFileSchema.infer

export const BuildBazelRemoteExecutionV2ActionResultSchema = type({
  'executionMetadata?': BuildBazelRemoteExecutionV2ExecutedActionMetadataSchema.describe(
    'The details of the execution that originally produced this result.',
  ),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The exit code of the command.',
  ),
  'outputDirectories?': type(BuildBazelRemoteExecutionV2OutputDirectorySchema)
    .array()
    .describe(
      'The output directories of the action. For each output directory requested in the `output_directories` or `output_paths` field of the Action, if the corresponding directory existed after the action completed, a single entry will be present in the output list, which will contain the digest of a Tree message containing the directory tree, and the path equal exactly to the corresponding Action output_directories member. As an example, suppose the Action had an output directory `a/b/dir` and the execution produced the following contents in `a/b/dir`: a file named `bar` and a directory named `foo` with an executable file named `baz`. Then, output_directory will contain (hashes shortened for readability): ```json // OutputDirectory proto: { path: "a/b/dir" tree_digest: { hash: "4a73bc9d03...", size: 55 } } // Tree proto with hash "4a73bc9d03..." and size 55: { root: { files: [ { name: "bar", digest: { hash: "4a73bc9d03...", size: 65534 } } ], directories: [ { name: "foo", digest: { hash: "4cf2eda940...", size: 43 } } ] } children : { // (Directory proto with hash "4cf2eda940..." and size 43) files: [ { name: "baz", digest: { hash: "b2c941073e...", size: 1294, }, is_executable: true } ] } } ``` If an output of the same name as listed in `output_files` of the Command was found in `output_directories`, but was not a directory, the server will return a FAILED_PRECONDITION.',
    ),
  'outputDirectorySymlinks?': type(BuildBazelRemoteExecutionV2OutputSymlinkSchema)
    .array()
    .describe(
      'The output directories of the action that are symbolic links to other directories. Those may be links to other output directories, or input directories, or even absolute paths outside of the working directory, if the server supports SymlinkAbsolutePathStrategy.ALLOWED. For each output directory requested in the `output_directories` field of the Action, if the directory existed after the action completed, a single entry will be present either in this field, or in the `output_directories` field, if the directory was not a symbolic link. If an output of the same name was found, but was a symbolic link to a file instead of a directory, the server will return a FAILED_PRECONDITION. If the action does not produce the requested output, then that output will be omitted from the list. The server is free to arrange the output list as desired; clients MUST NOT assume that the output list is sorted. DEPRECATED as of v2.1. Servers that wish to be compatible with v2.0 API should still populate this field in addition to `output_symlinks`.',
    ),
  'outputFileSymlinks?': type(BuildBazelRemoteExecutionV2OutputSymlinkSchema)
    .array()
    .describe(
      'The output files of the action that are symbolic links to other files. Those may be links to other output files, or input files, or even absolute paths outside of the working directory, if the server supports SymlinkAbsolutePathStrategy.ALLOWED. For each output file requested in the `output_files` or `output_paths` field of the Action, if the corresponding file existed after the action completed, a single entry will be present either in this field, or in the `output_files` field, if the file was not a symbolic link. If an output symbolic link of the same name as listed in `output_files` of the Command was found, but its target type was not a regular file, the server will return a FAILED_PRECONDITION. If the action does not produce the requested output, then that output will be omitted from the list. The server is free to arrange the output list as desired; clients MUST NOT assume that the output list is sorted. DEPRECATED as of v2.1. Servers that wish to be compatible with v2.0 API should still populate this field in addition to `output_symlinks`.',
    ),
  'outputFiles?': type(BuildBazelRemoteExecutionV2OutputFileSchema)
    .array()
    .describe(
      'The output files of the action. For each output file requested in the `output_files` or `output_paths` field of the Action, if the corresponding file existed after the action completed, a single entry will be present either in this field, or the `output_file_symlinks` field if the file was a symbolic link to another file (`output_symlinks` field after v2.1). If an output listed in `output_files` was found, but was a directory rather than a regular file, the server will return a FAILED_PRECONDITION. If the action does not produce the requested output, then that output will be omitted from the list. The server is free to arrange the output list as desired; clients MUST NOT assume that the output list is sorted.',
    ),
  'outputSymlinks?': type(BuildBazelRemoteExecutionV2OutputSymlinkSchema)
    .array()
    .describe(
      'New in v2.1: this field will only be populated if the command `output_paths` field was used, and not the pre v2.1 `output_files` or `output_directories` fields. The output paths of the action that are symbolic links to other paths. Those may be links to other outputs, or inputs, or even absolute paths outside of the working directory, if the server supports SymlinkAbsolutePathStrategy.ALLOWED. A single entry for each output requested in `output_paths` field of the Action, if the corresponding path existed after the action completed and was a symbolic link. If the action does not produce a requested output, then that output will be omitted from the list. The server is free to arrange the output list as desired; clients MUST NOT assume that the output list is sorted.',
    ),
  'stderrDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest for a blob containing the standard error of the action, which can be retrieved from the ContentAddressableStorage.',
  ),
  'stderrRaw?': type('string').describe(
    'The standard error buffer of the action. The server SHOULD NOT inline stderr unless requested by the client in the GetActionResultRequest message. The server MAY omit inlining, even if requested, and MUST do so if inlining would cause the response to exceed message size limits. Clients SHOULD NOT populate this field when uploading to the cache.',
  ),
  'stdoutDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest for a blob containing the standard output of the action, which can be retrieved from the ContentAddressableStorage.',
  ),
  'stdoutRaw?': type('string').describe(
    'The standard output buffer of the action. The server SHOULD NOT inline stdout unless requested by the client in the GetActionResultRequest message. The server MAY omit inlining, even if requested, and MUST do so if inlining would cause the response to exceed message size limits. Clients SHOULD NOT populate this field when uploading to the cache.',
  ),
}).describe(
  'An ActionResult represents the result of an Action being run. It is advised that at least one field (for example `ActionResult.execution_metadata.Worker`) have a non-default value, to ensure that the serialized value is non-empty, which can then be used as a basic data sanity check.',
)

export type BuildBazelRemoteExecutionV2ActionResult =
  typeof BuildBazelRemoteExecutionV2ActionResultSchema.infer

export const BuildBazelRemoteExecutionV2CommandEnvironmentVariableSchema = type({
  'name?': type('string').describe('The variable name.'),
  'value?': type('string').describe('The variable value.'),
}).describe("An `EnvironmentVariable` is one variable to set in the running program's environment.")

export type BuildBazelRemoteExecutionV2CommandEnvironmentVariable =
  typeof BuildBazelRemoteExecutionV2CommandEnvironmentVariableSchema.infer

export const BuildBazelRemoteExecutionV2CommandSchema = type({
  'arguments?': type('string[]').describe(
    "The arguments to the command. The first argument specifies the command to run, which may be either an absolute path, a path relative to the working directory, or an unqualified path (without path separators) which will be resolved using the operating system's equivalent of the PATH environment variable. Path separators native to the operating system running on the worker SHOULD be used. If the `environment_variables` list contains an entry for the PATH environment variable, it SHOULD be respected. If not, the resolution process is implementation-defined. Changed in v2.3. v2.2 and older require that no PATH lookups are performed, and that relative paths are resolved relative to the input root. This behavior can, however, not be relied upon, as most implementations already followed the rules described above.",
  ),
  'environmentVariables?': type(BuildBazelRemoteExecutionV2CommandEnvironmentVariableSchema)
    .array()
    .describe(
      'The environment variables to set when running the program. The worker may provide its own default environment variables; these defaults can be overridden using this field. Additional variables can also be specified. In order to ensure that equivalent Commands always hash to the same value, the environment variables MUST be lexicographically sorted by name. Sorting of strings is done by code point, equivalently, by the UTF-8 bytes.',
    ),
  'outputDirectories?': type('string[]').describe(
    'A list of the output directories that the client expects to retrieve from the action. Only the listed directories will be returned (an entire directory structure will be returned as a Tree message digest, see OutputDirectory), as well as files listed in `output_files`. Other files or directories that may be created during command execution are discarded. The paths are relative to the working directory of the action execution. The paths are specified using a single forward slash (`/`) as a path separator, even if the execution platform natively uses a different separator. The path MUST NOT include a trailing slash, nor a leading slash, being a relative path. The special value of empty string is allowed, although not recommended, and can be used to capture the entire working directory tree, including inputs. In order to ensure consistent hashing of the same Action, the output paths MUST be sorted lexicographically by code point (or, equivalently, by UTF-8 bytes). An output directory cannot be duplicated or have the same path as any of the listed output files. An output directory is allowed to be a parent of another output directory. Directories leading up to the output directories (but not the output directories themselves) are created by the worker prior to execution, even if they are not explicitly part of the input root. DEPRECATED since 2.1: Use `output_paths` instead.',
  ),
  'outputFiles?': type('string[]').describe(
    'A list of the output files that the client expects to retrieve from the action. Only the listed files, as well as directories listed in `output_directories`, will be returned to the client as output. Other files or directories that may be created during command execution are discarded. The paths are relative to the working directory of the action execution. The paths are specified using a single forward slash (`/`) as a path separator, even if the execution platform natively uses a different separator. The path MUST NOT include a trailing slash, nor a leading slash, being a relative path. In order to ensure consistent hashing of the same Action, the output paths MUST be sorted lexicographically by code point (or, equivalently, by UTF-8 bytes). An output file cannot be duplicated, be a parent of another output file, or have the same path as any of the listed output directories. Directories leading up to the output files are created by the worker prior to execution, even if they are not explicitly part of the input root. DEPRECATED since v2.1: Use `output_paths` instead.',
  ),
  'outputNodeProperties?': type('string[]').describe(
    'A list of keys for node properties the client expects to retrieve for output files and directories. Keys are either names of string-based NodeProperty or names of fields in NodeProperties. In order to ensure that equivalent `Action`s always hash to the same value, the node properties MUST be lexicographically sorted by name. Sorting of strings is done by code point, equivalently, by the UTF-8 bytes. The interpretation of string-based properties is server-dependent. If a property is not recognized by the server, the server will return an `INVALID_ARGUMENT`.',
  ),
  'outputPaths?': type('string[]').describe(
    'A list of the output paths that the client expects to retrieve from the action. Only the listed paths will be returned to the client as output. The type of the output (file or directory) is not specified, and will be determined by the server after action execution. If the resulting path is a file, it will be returned in an OutputFile typed field. If the path is a directory, the entire directory structure will be returned as a Tree message digest, see OutputDirectory Other files or directories that may be created during command execution are discarded. The paths are relative to the working directory of the action execution. The paths are specified using a single forward slash (`/`) as a path separator, even if the execution platform natively uses a different separator. The path MUST NOT include a trailing slash, nor a leading slash, being a relative path. In order to ensure consistent hashing of the same Action, the output paths MUST be deduplicated and sorted lexicographically by code point (or, equivalently, by UTF-8 bytes). Directories leading up to the output paths are created by the worker prior to execution, even if they are not explicitly part of the input root. New in v2.1: this field supersedes the DEPRECATED `output_files` and `output_directories` fields. If `output_paths` is used, `output_files` and `output_directories` will be ignored!',
  ),
  'platform?': BuildBazelRemoteExecutionV2PlatformSchema.describe(
    'The platform requirements for the execution environment. The server MAY choose to execute the action on any worker satisfying the requirements, so the client SHOULD ensure that running the action on any such worker will have the same result. A detailed lexicon for this can be found in the accompanying platform.md. DEPRECATED as of v2.2: platform properties are now specified directly in the action. See documentation note in the Action for migration.',
  ),
  'workingDirectory?': type('string').describe(
    'The working directory, relative to the input root, for the command to run in. It must be a directory which exists in the input tree. If it is left empty, then the action is run in the input root.',
  ),
}).describe(
  'A `Command` is the actual command executed by a worker running an Action and specifications of its environment. Except as otherwise required, the environment (such as which system libraries or binaries are available, and what filesystems are mounted where) is defined by and specific to the implementation of the remote execution API.',
)

export type BuildBazelRemoteExecutionV2Command =
  typeof BuildBazelRemoteExecutionV2CommandSchema.infer

export const BuildBazelRemoteExecutionV2DirectoryNodeSchema = type({
  'digest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest of the Directory object represented. See Digest for information about how to take the digest of a proto message.',
  ),
  'name?': type('string').describe('The name of the directory.'),
}).describe(
  'A `DirectoryNode` represents a child of a Directory which is itself a `Directory` and its associated metadata.',
)

export type BuildBazelRemoteExecutionV2DirectoryNode =
  typeof BuildBazelRemoteExecutionV2DirectoryNodeSchema.infer

export const BuildBazelRemoteExecutionV2FileNodeSchema = type({
  'digest?': BuildBazelRemoteExecutionV2DigestSchema.describe("The digest of the file's content."),
  'isExecutable?': type('boolean').describe('True if file is executable, false otherwise.'),
  'name?': type('string').describe('The name of the file.'),
  'nodeProperties?': BuildBazelRemoteExecutionV2NodePropertiesSchema,
}).describe('A `FileNode` represents a single file and associated metadata.')

export type BuildBazelRemoteExecutionV2FileNode =
  typeof BuildBazelRemoteExecutionV2FileNodeSchema.infer

export const BuildBazelRemoteExecutionV2SymlinkNodeSchema = type({
  'name?': type('string').describe('The name of the symlink.'),
  'nodeProperties?': BuildBazelRemoteExecutionV2NodePropertiesSchema,
  'target?': type('string').describe(
    'The target path of the symlink. The path separator is a forward slash `/`. The target path can be relative to the parent directory of the symlink or it can be an absolute path starting with `/`. Support for absolute paths can be checked using the Capabilities API. `..` components are allowed anywhere in the target path as logical canonicalization may lead to different behavior in the presence of directory symlinks (e.g. `foo/../bar` may not be the same as `bar`). To reduce potential cache misses, canonicalization is still recommended where this is possible without impacting correctness.',
  ),
}).describe('A `SymlinkNode` represents a symbolic link.')

export type BuildBazelRemoteExecutionV2SymlinkNode =
  typeof BuildBazelRemoteExecutionV2SymlinkNodeSchema.infer

export const BuildBazelRemoteExecutionV2DirectorySchema = type({
  'directories?': type(BuildBazelRemoteExecutionV2DirectoryNodeSchema)
    .array()
    .describe('The subdirectories in the directory.'),
  'files?': type(BuildBazelRemoteExecutionV2FileNodeSchema)
    .array()
    .describe('The files in the directory.'),
  'nodeProperties?': BuildBazelRemoteExecutionV2NodePropertiesSchema,
  'symlinks?': type(BuildBazelRemoteExecutionV2SymlinkNodeSchema)
    .array()
    .describe('The symlinks in the directory.'),
}).describe(
  'A `Directory` represents a directory node in a file tree, containing zero or more children FileNodes, DirectoryNodes and SymlinkNodes. Each `Node` contains its name in the directory, either the digest of its content (either a file blob or a `Directory` proto) or a symlink target, as well as possibly some metadata about the file or directory. In order to ensure that two equivalent directory trees hash to the same value, the following restrictions MUST be obeyed when constructing a a `Directory`: * Every child in the directory must have a path of exactly one segment. Multiple levels of directory hierarchy may not be collapsed. * Each child in the directory must have a unique path segment (file name). Note that while the API itself is case-sensitive, the environment where the Action is executed may or may not be case-sensitive. That is, it is legal to call the API with a Directory that has both "Foo" and "foo" as children, but the Action may be rejected by the remote system upon execution. * The files, directories and symlinks in the directory must each be sorted in lexicographical order by path. The path strings must be sorted by code point, equivalently, by UTF-8 bytes. * The NodeProperties of files, directories, and symlinks must be sorted in lexicographical order by property name. A `Directory` that obeys the restrictions is said to be in canonical form. As an example, the following could be used for a file named `bar` and a directory named `foo` with an executable file named `baz` (hashes shortened for readability): ```json // (Directory proto) { files: [ { name: "bar", digest: { hash: "4a73bc9d03...", size: 65534 }, node_properties: [ { "name": "MTime", "value": "2017-01-15T01:30:15.01Z" } ] } ], directories: [ { name: "foo", digest: { hash: "4cf2eda940...", size: 43 } } ] } // (Directory proto with hash "4cf2eda940..." and size 43) { files: [ { name: "baz", digest: { hash: "b2c941073e...", size: 1294, }, is_executable: true } ] } ```',
)

export type BuildBazelRemoteExecutionV2Directory =
  typeof BuildBazelRemoteExecutionV2DirectorySchema.infer

export const BuildBazelRemoteExecutionV2ExecuteOperationMetadataSchema = type({
  'actionDigest?': BuildBazelRemoteExecutionV2DigestSchema.describe(
    'The digest of the Action being executed.',
  ),
  'partialExecutionMetadata?': BuildBazelRemoteExecutionV2ExecutedActionMetadataSchema.describe(
    'The client can read this field to view details about the ongoing execution.',
  ),
  'stage?': type("'UNKNOWN' | 'CACHE_CHECK' | 'QUEUED' | 'EXECUTING' | 'COMPLETED'").describe(
    'The current stage of execution.',
  ),
  'stderrStreamName?': type('string').describe(
    'If set, the client can use this resource name with ByteStream.Read to stream the standard error from the endpoint hosting streamed responses.',
  ),
  'stdoutStreamName?': type('string').describe(
    'If set, the client can use this resource name with ByteStream.Read to stream the standard output from the endpoint hosting streamed responses.',
  ),
}).describe(
  'Metadata about an ongoing execution, which will be contained in the metadata field of the Operation.',
)

export type BuildBazelRemoteExecutionV2ExecuteOperationMetadata =
  typeof BuildBazelRemoteExecutionV2ExecuteOperationMetadataSchema.infer

export const BuildBazelRemoteExecutionV2LogFileSchema = type({
  'digest?': BuildBazelRemoteExecutionV2DigestSchema.describe('The digest of the log contents.'),
  'humanReadable?': type('boolean').describe(
    'This is a hint as to the purpose of the log, and is set to true if the log is human-readable text that can be usefully displayed to a user, and false otherwise. For instance, if a command-line client wishes to print the server logs to the terminal for a failed action, this allows it to avoid displaying a binary file.',
  ),
}).describe('A `LogFile` is a log stored in the CAS.')

export type BuildBazelRemoteExecutionV2LogFile =
  typeof BuildBazelRemoteExecutionV2LogFileSchema.infer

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
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const BuildBazelRemoteExecutionV2ExecuteResponseSchema = type({
  'cachedResult?': type('boolean').describe(
    'True if the result was served from cache, false if it was executed.',
  ),
  'message?': type('string').describe(
    'Freeform informational message with details on the execution of the action that may be displayed to the user upon failure or when requested explicitly.',
  ),
  'result?': BuildBazelRemoteExecutionV2ActionResultSchema.describe('The result of the action.'),
  'serverLogs?': type({ '[string]': BuildBazelRemoteExecutionV2LogFileSchema }).describe(
    "An optional list of additional log outputs the server wishes to provide. A server can use this to return execution-specific logs however it wishes. This is intended primarily to make it easier for users to debug issues that may be outside of the actual job execution, such as by identifying the worker executing the action or by providing logs from the worker's setup phase. The keys SHOULD be human readable so that a client can display them to a user.",
  ),
  'status?': GoogleRpcStatusSchema.describe(
    'If the status has a code other than `OK`, it indicates that the action did not finish execution. For example, if the operation times out during execution, the status will have a `DEADLINE_EXCEEDED` code. Servers MUST use this field for errors in execution, rather than the error field on the `Operation` object. If the status code is other than `OK`, then the result MUST NOT be cached. For an error status, the `result` field is optional; the server may populate the output-, stdout-, and stderr-related fields if it has any information available, such as the stdout and stderr of a timed-out action.',
  ),
}).describe(
  'The response message for Execution.Execute, which will be contained in the response field of the Operation.',
)

export type BuildBazelRemoteExecutionV2ExecuteResponse =
  typeof BuildBazelRemoteExecutionV2ExecuteResponseSchema.infer

export const BuildBazelRemoteExecutionV2ToolDetailsSchema = type({
  'toolName?': type('string').describe('Name of the tool, e.g. bazel.'),
  'toolVersion?': type('string').describe('Version of the tool used for the request, e.g. 5.0.3.'),
}).describe('Details for the tool used to call the API.')

export type BuildBazelRemoteExecutionV2ToolDetails =
  typeof BuildBazelRemoteExecutionV2ToolDetailsSchema.infer

export const BuildBazelRemoteExecutionV2RequestMetadataSchema = type({
  'actionId?': type('string').describe(
    'An identifier that ties multiple requests to the same action. For example, multiple requests to the CAS, Action Cache, and Execution API are used in order to compile foo.cc.',
  ),
  'actionMnemonic?': type('string').describe(
    'A brief description of the kind of action, for example, CppCompile or GoLink. There is no standard agreed set of values for this, and they are expected to vary between different client tools.',
  ),
  'configurationId?': type('string').describe(
    'An identifier for the configuration in which the target was built, e.g. for differentiating building host tools or different target platforms. There is no expectation that this value will have any particular structure, or equality across invocations, though some client tools may offer these guarantees.',
  ),
  'correlatedInvocationsId?': type('string').describe(
    'An identifier to tie multiple tool invocations together. For example, runs of foo_test, bar_test and baz_test on a post-submit of a given patch.',
  ),
  'targetId?': type('string').describe(
    'An identifier for the target which produced this action. No guarantees are made around how many actions may relate to a single target.',
  ),
  'toolDetails?': BuildBazelRemoteExecutionV2ToolDetailsSchema.describe(
    'The details for the tool invoking the requests.',
  ),
  'toolInvocationId?': type('string').describe(
    'An identifier that ties multiple actions together to a final result. For example, multiple actions are required to build and run foo_test.',
  ),
}).describe(
  'An optional Metadata to attach to any RPC request to tell the server about an external context of the request. The server may use this for logging or other purposes. To use it, the client attaches the header to the call using the canonical proto serialization: * name: `build.bazel.remote.execution.v2.requestmetadata-bin` * contents: the base64 encoded binary `RequestMetadata` message. Note: the gRPC library serializes binary headers encoded in base 64 by default (https://github.com/grpc/grpc/blob/master/doc/PROTOCOL-HTTP2.md#requests). Therefore, if the gRPC library is used to pass/retrieve this metadata, the user may ignore the base64 encoding and assume it is simply serialized as a binary message.',
)

export type BuildBazelRemoteExecutionV2RequestMetadata =
  typeof BuildBazelRemoteExecutionV2RequestMetadataSchema.infer

export const BuildBazelRemoteExecutionV2TreeSchema = type({
  'children?': type(BuildBazelRemoteExecutionV2DirectorySchema)
    .array()
    .describe(
      'All the child directories: the directories referred to by the root and, recursively, all its children. In order to reconstruct the directory tree, the client must take the digests of each of the child directories and then build up a tree starting from the `root`. Servers SHOULD ensure that these are ordered consistently such that two actions producing equivalent output directories on the same server implementation also produce Tree messages with matching digests.',
    ),
  'root?': BuildBazelRemoteExecutionV2DirectorySchema.describe('The root directory in the tree.'),
}).describe(
  'A `Tree` contains all the Directory protos in a single directory Merkle tree, compressed into one message.',
)

export type BuildBazelRemoteExecutionV2Tree = typeof BuildBazelRemoteExecutionV2TreeSchema.infer

export const GoogleDevtoolsRemotebuildbotCommandDurationsSchema = type({
  'casRelease?': type('string').describe(
    'The time spent to release the CAS blobs used by the task.',
  ),
  'cmWaitForAssignment?': type('string').describe(
    'The time spent waiting for Container Manager to assign an asynchronous container for execution.',
  ),
  'dockerPrep?': type('string').describe(
    'The time spent preparing the command to be run in a Docker container (includes pulling the Docker image, if necessary).',
  ),
  'dockerPrepStartTime?': type('string').describe('The timestamp when docker preparation begins.'),
  'download?': type('string').describe(
    'The time spent downloading the input files and constructing the working directory.',
  ),
  'downloadStartTime?': type('string').describe(
    'The timestamp when downloading the input files begins.',
  ),
  'execStartTime?': type('string').describe('The timestamp when execution begins.'),
  'execution?': type('string').describe(
    'The time spent executing the command (i.e., doing useful work).',
  ),
  'isoPrepDone?': type('string').describe(
    'The timestamp when preparation is done and bot starts downloading files.',
  ),
  'overall?': type('string').describe('The time spent completing the command, in total.'),
  'stderr?': type('string').describe('The time spent uploading the stderr logs.'),
  'stdout?': type('string').describe('The time spent uploading the stdout logs.'),
  'upload?': type('string').describe('The time spent uploading the output files.'),
  'uploadStartTime?': type('string').describe(
    'The timestamp when uploading the output files begins.',
  ),
}).describe(
  'CommandDuration contains the various duration metrics tracked when a bot performs a command.',
)

export type GoogleDevtoolsRemotebuildbotCommandDurations =
  typeof GoogleDevtoolsRemotebuildbotCommandDurationsSchema.infer

export const GoogleDevtoolsRemotebuildbotCommandEventsSchema = type({
  'cmUsage?': type("'CONFIG_NONE' | 'CONFIG_MATCH' | 'CONFIG_MISMATCH'").describe(
    'Indicates if and how Container Manager is being used for task execution.',
  ),
  'dockerCacheHit?': type('boolean').describe(
    'Indicates whether we are using a cached Docker image (true) or had to pull the Docker image (false) for this command.',
  ),
  'dockerImageName?': type('string').describe('Docker Image name.'),
  'inputCacheMiss?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The input cache miss ratio.'),
  'numErrors?': type('string').describe('The number of errors reported.'),
  'numWarnings?': type('string').describe('The number of warnings reported.'),
  'outputLocation?': type(
    "'LOCATION_UNDEFINED' | 'LOCATION_NONE' | 'LOCATION_EXEC_ROOT_RELATIVE' | 'LOCATION_WORKING_DIR_RELATIVE' | 'LOCATION_EXEC_ROOT_AND_WORKING_DIR_RELATIVE' | 'LOCATION_EXEC_ROOT_RELATIVE_OUTPUT_OUTSIDE_WORKING_DIR' | 'LOCATION_EXEC_ROOT_AND_WORKING_DIR_RELATIVE_OUTPUT_OUTSIDE_WORKING_DIR'",
  ).describe(
    'Indicates whether output files and/or output directories were found relative to the execution root or to the user provided work directory or both or none.',
  ),
  'usedAsyncContainer?': type('boolean').describe(
    'Indicates whether an asynchronous container was used for execution.',
  ),
}).describe(
  'CommandEvents contains counters for the number of warnings and errors that occurred during the execution of a command.',
)

export type GoogleDevtoolsRemotebuildbotCommandEvents =
  typeof GoogleDevtoolsRemotebuildbotCommandEventsSchema.infer

export const GoogleDevtoolsRemotebuildbotCommandStatusSchema = type({
  'code?': type
    .enumerated(
      'OK',
      'INVALID_ARGUMENT',
      'DEADLINE_EXCEEDED',
      'NOT_FOUND',
      'PERMISSION_DENIED',
      'INTERNAL',
      'ABORTED',
      'FAILED_PRECONDITION',
      'CLEANUP_ERROR',
      'DOWNLOAD_INPUTS_ERROR',
      'UNKNOWN',
      'UPLOAD_OUTPUTS_ERROR',
      'UPLOAD_OUTPUTS_BYTES_LIMIT_EXCEEDED',
      'DOCKER_LOGIN_ERROR',
      'DOCKER_IMAGE_PULL_ERROR',
      'DOCKER_IMAGE_EXIST_ERROR',
      'DUPLICATE_INPUTS',
      'DOCKER_IMAGE_PERMISSION_DENIED',
      'DOCKER_IMAGE_NOT_FOUND',
      'WORKING_DIR_NOT_FOUND',
      'WORKING_DIR_NOT_IN_BASE_DIR',
      'DOCKER_UNAVAILABLE',
      'NO_CUDA_CAPABLE_DEVICE',
      'REMOTE_CAS_DOWNLOAD_ERROR',
      'REMOTE_CAS_UPLOAD_ERROR',
      'LOCAL_CASPROXY_NOT_RUNNING',
      'DOCKER_CREATE_CONTAINER_ERROR',
      'DOCKER_INVALID_ULIMIT',
      'DOCKER_UNKNOWN_RUNTIME',
      'DOCKER_UNKNOWN_CAPABILITY',
      'DOCKER_UNKNOWN_ERROR',
      'DOCKER_CREATE_COMPUTE_SYSTEM_ERROR',
      'DOCKER_PREPARELAYER_ERROR',
      'DOCKER_INCOMPATIBLE_OS_ERROR',
      'DOCKER_CREATE_RUNTIME_FILE_NOT_FOUND',
      'DOCKER_CREATE_RUNTIME_PERMISSION_DENIED',
      'DOCKER_CREATE_PROCESS_FILE_NOT_FOUND',
      'DOCKER_CREATE_COMPUTE_SYSTEM_INCORRECT_PARAMETER_ERROR',
      'DOCKER_TOO_MANY_SYMBOLIC_LINK_LEVELS',
      'LOCAL_CONTAINER_MANAGER_NOT_RUNNING',
      'DOCKER_IMAGE_VPCSC_PERMISSION_DENIED',
      'WORKING_DIR_NOT_RELATIVE',
      'DOCKER_MISSING_CONTAINER',
      'DOCKER_MISSING_BLOB_IN_IMAGE',
      'DOCKER_INVALID_VOLUME',
      'DOCKER_CREATE_RUNTIME_CANNOT_MOUNT_TO_PROC',
      'DOCKER_START_RUNTIME_FILE_NOT_FOUND',
      'DOCKER_CREATE_INVALID_LAYERCHAIN_JSON',
      'INCOMPATIBLE_CUDA_VERSION',
      'LOCAL_WORKER_MANAGER_NOT_RUNNING',
    )
    .describe('The status code.'),
  'message?': type('string').describe('The error message.'),
}).describe('The internal status of the command result.')

export type GoogleDevtoolsRemotebuildbotCommandStatus =
  typeof GoogleDevtoolsRemotebuildbotCommandStatusSchema.infer

export const GoogleDevtoolsRemotebuildbotResourceUsageStatSchema = type({
  'total?': 'string',
  'used?': 'string',
})

export type GoogleDevtoolsRemotebuildbotResourceUsageStat =
  typeof GoogleDevtoolsRemotebuildbotResourceUsageStatSchema.infer

export const GoogleDevtoolsRemotebuildbotResourceUsageIOStatsSchema = type({
  'readBytesCount?': 'string',
  'readCount?': 'string',
  'readTimeMs?': 'string',
  'writeBytesCount?': 'string',
  'writeCount?': 'string',
  'writeTimeMs?': 'string',
})

export type GoogleDevtoolsRemotebuildbotResourceUsageIOStats =
  typeof GoogleDevtoolsRemotebuildbotResourceUsageIOStatsSchema.infer

export const GoogleDevtoolsRemotebuildbotResourceUsageSchema = type({
  'cpuUsedPercent?': 'number',
  'diskUsage?': GoogleDevtoolsRemotebuildbotResourceUsageStatSchema,
  'memoryUsage?': GoogleDevtoolsRemotebuildbotResourceUsageStatSchema,
  'totalDiskIoStats?': GoogleDevtoolsRemotebuildbotResourceUsageIOStatsSchema,
}).describe('ResourceUsage is the system resource usage of the host machine.')

export type GoogleDevtoolsRemotebuildbotResourceUsage =
  typeof GoogleDevtoolsRemotebuildbotResourceUsageSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfigSchema = type({
  'acceleratorCount?': type('string').describe(
    'The number of guest accelerator cards exposed to each VM.',
  ),
  'acceleratorType?': type('string').describe(
    'The type of accelerator to attach to each VM, e.g. "nvidia-tesla-k80" for nVidia Tesla K80.',
  ),
}).describe('AcceleratorConfig defines the accelerator cards to attach to the VM.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfig =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfigSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscaleSchema = type({
  'maxSize?': type('string').describe(
    'The maximal number of workers. Must be equal to or greater than min_size.',
  ),
  'minSize?': type('string').describe('The minimal number of workers. Must be greater than 0.'),
}).describe('Autoscale defines the autoscaling policy of a worker pool.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscale =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscaleSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema = type({
  'allowedValues?': type('string[]').describe(
    'A list of acceptable values. Only effective when the policy is `RESTRICTED`.',
  ),
  'policy?': type("'POLICY_UNSPECIFIED' | 'ALLOWED' | 'FORBIDDEN' | 'RESTRICTED'").describe(
    'The policy of the feature.',
  ),
}).describe('Defines whether a feature can be used or what values are accepted.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeature =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicySchema = type({
  'actionHermeticity?': type(
    "'ACTION_HERMETICITY_UNSPECIFIED' | 'ACTION_HERMETICITY_OFF' | 'ACTION_HERMETICITY_ENFORCED' | 'ACTION_HERMETICITY_BEST_EFFORT'",
  ).describe(
    'Defines the hermeticity policy for actions on this instance. DO NOT USE: Experimental / unlaunched feature.',
  ),
  'actionIsolation?': type(
    "'ACTION_ISOLATION_UNSPECIFIED' | 'ACTION_ISOLATION_OFF' | 'ACTION_ISOLATION_ENFORCED'",
  ).describe(
    'Defines the isolation policy for actions on this instance. DO NOT USE: Experimental / unlaunched feature.',
  ),
  'containerImageSources?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Which container image sources are allowed. Currently only RBE-supported registry (gcr.io) is allowed. One can allow all repositories under a project or one specific repository only. E.g. container_image_sources { policy: RESTRICTED allowed_values: [ "gcr.io/project-foo", "gcr.io/project-bar/repo-baz", ] } will allow any repositories under "gcr.io/project-foo" plus the repository "gcr.io/project-bar/repo-baz". Default (UNSPECIFIED) is equivalent to any source is allowed.',
    ),
  'dockerAddCapabilities?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerAddCapabilities can be used or what capabilities are allowed.',
    ),
  'dockerChrootPath?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerChrootPath can be used.',
    ),
  'dockerNetwork?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerNetwork can be used or what network modes are allowed. E.g. one may allow `off` value only via `allowed_values`.',
    ),
  'dockerPrivileged?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerPrivileged can be used.',
    ),
  'dockerRunAsContainerProvidedUser?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerRunAsContainerProvidedUser can be used.',
    ),
  'dockerRunAsRoot?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerRunAsRoot can be used.',
    ),
  'dockerRuntime?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerRuntime is allowed to be set or what runtimes are allowed. Note linux_isolation takes precedence, and if set, docker_runtime values may be rejected if they are incompatible with the selected isolation.',
    ),
  'dockerSiblingContainers?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema.describe(
      'Whether dockerSiblingContainers can be used.',
    ),
  'linuxExecution?': type(
    "'LINUX_EXECUTION_UNSPECIFIED' | 'LINUX_EXECUTION_FORBIDDEN' | 'LINUX_EXECUTION_UNRESTRICTED' | 'LINUX_EXECUTION_HARDENED_GVISOR' | 'LINUX_EXECUTION_HARDENED_GVISOR_OR_TERMINAL'",
  ).describe(
    'Defines how Linux actions are allowed to execute. DO NOT USE: Experimental / unlaunched feature.',
  ),
  'linuxIsolation?': type("'LINUX_ISOLATION_UNSPECIFIED' | 'GVISOR' | 'OFF'").describe(
    'linux_isolation allows overriding the docker runtime used for containers started on Linux.',
  ),
  'macExecution?': type("'MAC_EXECUTION_UNSPECIFIED' | 'MAC_EXECUTION_FORBIDDEN'").describe(
    'Defines how Windows actions are allowed to execute. DO NOT USE: Experimental / unlaunched feature.',
  ),
  'vmVerification?': type(
    "'VM_VERIFICATION_UNSPECIFIED' | 'VM_VERIFICATION_GCP_TOKEN' | 'VM_VERIFICATION_OFF'",
  ).describe('Whether to verify CreateBotSession and UpdateBotSession from the bot.'),
  'windowsExecution?': type(
    "'WINDOWS_EXECUTION_UNSPECIFIED' | 'WINDOWS_EXECUTION_FORBIDDEN' | 'WINDOWS_EXECUTION_UNRESTRICTED' | 'WINDOWS_EXECUTION_TERMINAL'",
  ).describe(
    'Defines how Windows actions are allowed to execute. DO NOT USE: Experimental / unlaunched feature.',
  ),
}).describe(
  'FeaturePolicy defines features allowed to be used on RBE instances, as well as instance-wide behavior changes that take effect without opt-in or opt-out at usage time.',
)

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicy =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicySchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfigSchema = type(
  {
    'topic?': type('string').describe(
      'The Pub/Sub topic resource name to issue notifications to. Note that the topic does not need to be owned by the same project as this instance. Format: `projects//topics/`.',
    ),
  },
).describe(
  "Defines configurations for an instance's scheduler notifications, where a target Pub/Sub topic will be notified whenever a task (e.g. an action or reservation) completes on this instance.",
)

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfig =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfigSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema = type({
  'featurePolicy?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicySchema.describe(
    'The policy to define whether or not RBE features can be used or how they can be used.',
  ),
  'location?': type('string').describe(
    'The location is a GCP region. Currently only `us-central1` is supported.',
  ),
  'loggingEnabled?': type('boolean').describe(
    'Output only. Whether stack driver logging is enabled for the instance.',
  ),
  'name?': type('string').describe(
    'Output only. Instance resource name formatted as: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`. Name should not be populated when creating an instance since it is provided in the `instance_id` field.',
  ),
  'schedulerNotificationConfig?':
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfigSchema.describe(
      "The instance's configuration for scheduler notifications. Absence implies that this feature is not enabled for this instance.",
    ),
  'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'INACTIVE'").describe(
    'Output only. State of the instance.',
  ),
}).describe(
  'Instance conceptually encapsulates all Remote Build Execution resources for remote builds. An instance consists of storage and compute resources (for example, `ContentAddressableStorage`, `ActionCache`, `WorkerPools`) used for running remote builds. All Remote Build Execution API calls are scoped to an instance.',
)

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstance =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequestSchema = type({
  'instance?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema.describe(
    'Required. Specifies the instance to create. The name in the instance, if specified in the instance, is ignored.',
  ),
  'instanceId?': type('string').describe(
    'Required. ID of the created instance. A valid `instance_id` must: be 6-50 characters long, contain only lowercase letters, digits, hyphens and underscores, start with a lowercase letter, and end with a lowercase letter or a digit.',
  ),
  'parent?': type('string').describe(
    'Required. Resource name of the project containing the instance. Format: `projects/[PROJECT_ID]`.',
  ),
}).describe('The request used for `CreateInstance`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfigSchema = type({
  'accelerator?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfigSchema.describe(
    'The accelerator card attached to each VM.',
  ),
  'diskSizeGb?': type('string').describe(
    'Required. Size of the disk attached to the worker, in GB. See https://cloud.google.com/compute/docs/disks/',
  ),
  'diskType?': type('string').describe(
    'Required. Disk Type to use for the worker. See [Storage options](https://cloud.google.com/compute/docs/disks/#introduction). Currently only `pd-standard` and `pd-ssd` are supported.',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Labels associated with the workers. Label keys and values can be no longer than 63 characters, can only contain lowercase letters, numeric characters, underscores and dashes. International letters are permitted. Label keys must start with a letter. Label values are optional. There can not be more than 64 labels per resource.',
  ),
  'machineType?': type('string').describe(
    'Required. Machine type of the worker, such as `e2-standard-2`. See https://cloud.google.com/compute/docs/machine-types for a list of supported machine types. Note that `f1-micro` and `g1-small` are not yet supported.',
  ),
  'maxConcurrentActions?': type('string').describe(
    'The maximum number of actions a worker can execute concurrently.',
  ),
  'minCpuPlatform?': type('string').describe(
    'Minimum CPU platform to use when creating the worker. See [CPU Platforms](https://cloud.google.com/compute/docs/cpu-platforms).',
  ),
  'networkAccess?': type('string').describe(
    'Determines the type of network access granted to workers. Possible values: - "public": Workers can connect to the public internet. - "private": Workers can only connect to Google APIs and services. - "restricted-private": Workers can only connect to Google APIs that are reachable through `restricted.googleapis.com` (`199.36.153.4/30`).',
  ),
  'reserved?': type('boolean').describe(
    "Determines whether the worker is reserved (equivalent to a Compute Engine on-demand VM and therefore won't be preempted). See [Preemptible VMs](https://cloud.google.com/preemptible-vms/) for more details.",
  ),
  'soleTenantNodeType?': type('string').describe(
    'The node type name to be used for sole-tenant nodes.',
  ),
  'vmImage?': type('string').describe('The name of the image used by each VM.'),
}).describe('Defines the configuration to be used for creating workers in the worker pool.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfig =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfigSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema = type({
  'autoscale?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscaleSchema.describe(
    'The autoscale policy to apply on a pool.',
  ),
  'channel?': type('string').describe('Channel specifies the release channel of the pool.'),
  'hostOs?': type('string').describe(
    'HostOS specifies the OS version of the image for the worker VMs.',
  ),
  'name?': type('string').describe(
    'WorkerPool resource name formatted as: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]/workerpools/[POOL_ID]`. name should not be populated when creating a worker pool since it is provided in the `poolId` field.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'UPDATING' | 'DELETING' | 'INACTIVE'",
  ).describe('Output only. State of the worker pool.'),
  'workerConfig?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfigSchema.describe(
    'Specifies the properties, such as machine type and disk size, used for creating workers in a worker pool.',
  ),
  'workerCount?': type('string').describe(
    'The desired number of workers in the worker pool. Must be a value between 0 and 15000.',
  ),
}).describe('A worker pool resource in the Remote Build Execution API.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPool =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequestSchema = type({
  'parent?': type('string').describe(
    'Resource name of the instance in which to create the new worker pool. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`.',
  ),
  'poolId?': type('string').describe(
    'ID of the created worker pool. A valid pool ID must: be 6-50 characters long, contain only lowercase letters, digits, hyphens and underscores, start with a lowercase letter, and end with a lowercase letter or a digit.',
  ),
  'workerPool?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema.describe(
    'Specifies the worker pool to create. The name in the worker pool, if specified, is ignored.',
  ),
}).describe('The request used for `CreateWorkerPool`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteInstanceRequestSchema = type({
  'name?': type('string').describe(
    'Required. Name of the instance to delete. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`.',
  ),
}).describe('The request used for `DeleteInstance`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteInstanceRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteInstanceRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteWorkerPoolRequestSchema = type({
  'name?': type('string').describe(
    'Name of the worker pool to delete. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]/workerpools/[POOL_ID]`.',
  ),
}).describe('The request used for DeleteWorkerPool.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteWorkerPoolRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaDeleteWorkerPoolRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetInstanceRequestSchema = type({
  'name?': type('string').describe(
    'Required. Name of the instance to retrieve. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`.',
  ),
}).describe('The request used for `GetInstance`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetInstanceRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetInstanceRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetWorkerPoolRequestSchema = type({
  'name?': type('string').describe(
    'Name of the worker pool to retrieve. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]/workerpools/[POOL_ID]`.',
  ),
}).describe('The request used for GetWorkerPool.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetWorkerPoolRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaGetWorkerPoolRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesRequestSchema = type({
  'parent?': type('string').describe(
    'Required. Resource name of the project. Format: `projects/[PROJECT_ID]`.',
  ),
}).describe('The request used for `ListInstances`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponseSchema = type({
  'instances?': type(GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema)
    .array()
    .describe('The list of instances in a given project.'),
  'unreachable?': type('string[]').describe('Unreachable regions.'),
}).describe('The response used for `ListInstances`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponse =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponseSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsRequestSchema = type({
  'filter?': type('string').describe(
    'Optional. A filter expression that filters resources listed in the response. The expression must specify the field name, a comparison operator, and the value that you want to use for filtering. The value must be a string, a number, or a boolean. String values are case-insensitive. The comparison operator must be either `:`, `=`, `!=`, `>`, `>=`, `<=` or `<`. The `:` operator can be used with string fields to match substrings. For non-string fields it is equivalent to the `=` operator. The `:*` comparison can be used to test whether a key has been defined. You can also filter on nested fields. To filter on multiple expressions, you can separate expression using `AND` and `OR` operators, using parentheses to specify precedence. If neither operator is specified, `AND` is assumed. Examples: Include only pools with more than 100 reserved workers: `(worker_count > 100) (worker_config.reserved = true)` Include only pools with a certain label or machines of the e2-standard family: `worker_config.labels.key1 : * OR worker_config.machine_type: e2-standard`',
  ),
  'parent?': type('string').describe(
    'Resource name of the instance. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`.',
  ),
})

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponseSchema = type({
  'workerPools?': type(GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema)
    .array()
    .describe('The list of worker pools in a given instance.'),
})

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponse =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponseSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaTestNotifyInstanceRequestSchema = type(
  {},
).describe('The request used for `TestNotifyInstance`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaTestNotifyInstanceRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaTestNotifyInstanceRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateInstanceRequestSchema = type({
  'instance?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema.describe(
    'Specifies the instance to update.',
  ),
  'loggingEnabled?': type('boolean').describe(
    'Deprecated, use instance.logging_enabled instead. Whether to enable Stackdriver logging for this instance.',
  ),
  'name?': type('string').describe(
    'Deprecated, use instance.Name instead. Name of the instance to update. Format: `projects/[PROJECT_ID]/instances/[INSTANCE_ID]`.',
  ),
  'updateMask?': type('string').describe(
    'The update mask applies to instance. For the `FieldMask` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask If an empty update_mask is provided, only the non-default valued field in the worker pool field will be updated. Note that in order to update a field to the default value (zero, false, empty string) an explicit update_mask must be provided.',
  ),
}).describe('The request used for `UpdateInstance`.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateInstanceRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateInstanceRequestSchema.infer

export const GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequestSchema = type({
  'updateMask?': type('string').describe(
    'The update mask applies to worker_pool. For the `FieldMask` definition, see https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#fieldmask If an empty update_mask is provided, only the non-default valued field in the worker pool field will be updated. Note that in order to update a field to the default value (zero, false, empty string) an explicit update_mask must be provided.',
  ),
  'workerPool?': GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema.describe(
    'Specifies the worker pool to update.',
  ),
}).describe('The request used for UpdateWorkerPool.')

export type GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequest =
  typeof GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequestSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2AdminTempSchema = type({
  'arg?': type('string').describe('The argument to the admin action; see `Command` for semantics.'),
  'command?': type(
    "'UNSPECIFIED' | 'BOT_UPDATE' | 'BOT_RESTART' | 'BOT_TERMINATE' | 'HOST_RESTART'",
  ).describe('The admin action; see `Command` for legal values.'),
}).describe(
  'AdminTemp is a prelimiary set of administration tasks. It\'s called "Temp" because we do not yet know the best way to represent admin tasks; it\'s possible that this will be entirely replaced in later versions of this API. If this message proves to be sufficient, it will be renamed in the alpha or beta release of this API. This message (suitably marshalled into a protobuf.Any) can be used as the inline_assignment field in a lease; the lease assignment field should simply be `"admin"` in these cases. This message is heavily based on Swarming administration tasks from the LUCI project (http://github.com/luci/luci-py/appengine/swarming).',
)

export type GoogleDevtoolsRemoteworkersV1test2AdminTemp =
  typeof GoogleDevtoolsRemoteworkersV1test2AdminTempSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2DigestSchema = type({
  'hash?': type('string').describe(
    'A string-encoded hash (eg "1a2b3c", not the byte array [0x1a, 0x2b, 0x3c]) using an implementation-defined hash algorithm (eg SHA-256).',
  ),
  'sizeBytes?': type('string').describe(
    "The size of the contents. While this is not strictly required as part of an identifier (after all, any given hash will have exactly one canonical size), it's useful in almost all cases when one might want to send or retrieve blobs of content and is included here for this reason.",
  ),
}).describe(
  'The CommandTask and CommandResult messages assume the existence of a service that can serve blobs of content, identified by a hash and size known as a "digest." The method by which these blobs may be retrieved is not specified here, but a model implementation is in the Remote Execution API\'s "ContentAddressibleStorage" interface. In the context of the RWAPI, a Digest will virtually always refer to the contents of a file or a directory. The latter is represented by the byte-encoded Directory message.',
)

export type GoogleDevtoolsRemoteworkersV1test2Digest =
  typeof GoogleDevtoolsRemoteworkersV1test2DigestSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2BlobSchema = type({
  'contents?': type('string').describe('The contents of the blob.'),
  'digest?': GoogleDevtoolsRemoteworkersV1test2DigestSchema.describe(
    'The digest of the blob. This should be verified by the receiver.',
  ),
}).describe('Describes a blob of binary content with its digest.')

export type GoogleDevtoolsRemoteworkersV1test2Blob =
  typeof GoogleDevtoolsRemoteworkersV1test2BlobSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandOutputsSchema = type({
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "exit_code is only fully reliable if the status' code is OK. If the task exceeded its deadline or was cancelled, the process may still produce an exit code as it is cancelled, and this will be populated, but a successful (zero) is unlikely to be correct unless the status code is OK.",
  ),
  'outputs?': GoogleDevtoolsRemoteworkersV1test2DigestSchema.describe(
    'The output files. The blob referenced by the digest should contain one of the following (implementation-dependent): * A marshalled DirectoryMetadata of the returned filesystem * A LUCI-style .isolated file',
  ),
}).describe('DEPRECATED - use CommandResult instead. Describes the actual outputs from the task.')

export type GoogleDevtoolsRemoteworkersV1test2CommandOutputs =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandOutputsSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandOverheadSchema = type({
  'duration?': type('string').describe(
    'The elapsed time between calling Accept and Complete. The server will also have its own idea of what this should be, but this excludes the overhead of the RPCs and the bot response time.',
  ),
  'overhead?': type('string').describe(
    'The amount of time *not* spent executing the command (ie uploading/downloading files).',
  ),
}).describe(
  'DEPRECATED - use CommandResult instead. Can be used as part of CompleteRequest.metadata, or are part of a more sophisticated message.',
)

export type GoogleDevtoolsRemoteworkersV1test2CommandOverhead =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandOverheadSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandResultSchema = type({
  'duration?': type('string').describe(
    'The elapsed time between calling Accept and Complete. The server will also have its own idea of what this should be, but this excludes the overhead of the RPCs and the bot response time.',
  ),
  'exitCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The exit code of the process. An exit code of "0" should only be trusted if `status` has a code of OK (otherwise it may simply be unset).',
  ),
  'metadata?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      "Implementation-dependent metadata about the task. Both servers and bots may define messages which can be encoded here; bots are free to provide metadata in multiple formats, and servers are free to choose one or more of the values to process and ignore others. In particular, it is *not* considered an error for the bot to provide the server with a field that it doesn't know about.",
    ),
  'outputs?': GoogleDevtoolsRemoteworkersV1test2DigestSchema.describe(
    'The output files. The blob referenced by the digest should contain one of the following (implementation-dependent): * A marshalled DirectoryMetadata of the returned filesystem * A LUCI-style .isolated file',
  ),
  'overhead?': type('string').describe(
    'The amount of time *not* spent executing the command (ie uploading/downloading files).',
  ),
  'status?': GoogleRpcStatusSchema.describe(
    'An overall status for the command. For example, if the command timed out, this might have a code of DEADLINE_EXCEEDED; if it was killed by the OS for memory exhaustion, it might have a code of RESOURCE_EXHAUSTED.',
  ),
}).describe(
  "All information about the execution of a command, suitable for providing as the Bots interface's `Lease.result` field.",
)

export type GoogleDevtoolsRemoteworkersV1test2CommandResult =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandResultSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandTaskOutputsSchema = type({
  'directories?': type('string[]').describe(
    'A list of expected directories, relative to the execution root. All paths MUST be delimited by forward slashes.',
  ),
  'files?': type('string[]').describe(
    'A list of expected files, relative to the execution root. All paths MUST be delimited by forward slashes.',
  ),
  'stderrDestination?': type('string').describe(
    'The destination to which any stderr should be sent. The method by which the bot should send the stream contents to that destination is not defined in this API. As examples, the destination could be a file referenced in the `files` field in this message, or it could be a URI that must be written via the ByteStream API.',
  ),
  'stdoutDestination?': type('string').describe(
    'The destination to which any stdout should be sent. The method by which the bot should send the stream contents to that destination is not defined in this API. As examples, the destination could be a file referenced in the `files` field in this message, or it could be a URI that must be written via the ByteStream API.',
  ),
}).describe('Describes the expected outputs of the command.')

export type GoogleDevtoolsRemoteworkersV1test2CommandTaskOutputs =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandTaskOutputsSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsEnvironmentVariableSchema = type({
  'name?': type('string').describe('The envvar name.'),
  'value?': type('string').describe('The envvar value.'),
}).describe('An environment variable required by this task.')

export type GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsEnvironmentVariable =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsEnvironmentVariableSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsSchema = type({
  'arguments?': type('string[]').describe(
    'The command itself to run (e.g., argv). This field should be passed directly to the underlying operating system, and so it must be sensible to that operating system. For example, on Windows, the first argument might be "C:\\Windows\\System32\\ping.exe" - that is, using drive letters and backslashes. A command for a *nix system, on the other hand, would use forward slashes. All other fields in the RWAPI must consistently use forward slashes, since those fields may be interpretted by both the service and the bot.',
  ),
  'environmentVariables?': type(
    GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsEnvironmentVariableSchema,
  )
    .array()
    .describe('All environment variables required by the task.'),
  'files?': type(GoogleDevtoolsRemoteworkersV1test2DigestSchema)
    .array()
    .describe(
      "The input filesystem to be set up prior to the task beginning. The contents should be a repeated set of FileMetadata messages though other formats are allowed if better for the implementation (eg, a LUCI-style .isolated file). This field is repeated since implementations might want to cache the metadata, in which case it may be useful to break up portions of the filesystem that change frequently (eg, specific input files) from those that don't (eg, standard header files).",
    ),
  'inlineBlobs?': type(GoogleDevtoolsRemoteworkersV1test2BlobSchema)
    .array()
    .describe(
      'Inline contents for blobs expected to be needed by the bot to execute the task. For example, contents of entries in `files` or blobs that are indirectly referenced by an entry there. The bot should check against this list before downloading required task inputs to reduce the number of communications between itself and the remote CAS server.',
    ),
  'workingDirectory?': type('string').describe(
    'Directory from which a command is executed. It is a relative directory with respect to the bot\'s working directory (i.e., "./"). If it is non-empty, then it must exist under "./". Otherwise, "./" will be used.',
  ),
}).describe('Describes the inputs to a shell-style task.')

export type GoogleDevtoolsRemoteworkersV1test2CommandTaskInputs =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandTaskTimeoutsSchema = type({
  'execution?': type('string').describe(
    'This specifies the maximum time that the task can run, excluding the time required to download inputs or upload outputs. That is, the worker will terminate the task if it runs longer than this.',
  ),
  'idle?': type('string').describe(
    'This specifies the maximum amount of time the task can be idle - that is, go without generating some output in either stdout or stderr. If the process is silent for more than the specified time, the worker will terminate the task.',
  ),
  'shutdown?': type('string').describe(
    'If the execution or IO timeouts are exceeded, the worker will try to gracefully terminate the task and return any existing logs. However, tasks may be hard-frozen in which case this process will fail. This timeout specifies how long to wait for a terminated task to shut down gracefully (e.g. via SIGTERM) before we bring down the hammer (e.g. SIGKILL on *nix, CTRL_BREAK_EVENT on Windows).',
  ),
}).describe('Describes the timeouts associated with this task.')

export type GoogleDevtoolsRemoteworkersV1test2CommandTaskTimeouts =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandTaskTimeoutsSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2CommandTaskSchema = type({
  'expectedOutputs?': GoogleDevtoolsRemoteworkersV1test2CommandTaskOutputsSchema.describe(
    'The expected outputs from the task.',
  ),
  'inputs?':
    GoogleDevtoolsRemoteworkersV1test2CommandTaskInputsSchema.describe('The inputs to the task.'),
  'timeouts?': GoogleDevtoolsRemoteworkersV1test2CommandTaskTimeoutsSchema.describe(
    'The timeouts of this task.',
  ),
}).describe(
  "Describes a shell-style task to execute, suitable for providing as the Bots interface's `Lease.payload` field.",
)

export type GoogleDevtoolsRemoteworkersV1test2CommandTask =
  typeof GoogleDevtoolsRemoteworkersV1test2CommandTaskSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2DirectoryMetadataSchema = type({
  'digest?': GoogleDevtoolsRemoteworkersV1test2DigestSchema.describe(
    'A pointer to the contents of the directory, in the form of a marshalled Directory message.',
  ),
  'path?': type('string').describe('The path of the directory, as in FileMetadata.path.'),
}).describe(
  'The metadata for a directory. Similar to the equivalent message in the Remote Execution API.',
)

export type GoogleDevtoolsRemoteworkersV1test2DirectoryMetadata =
  typeof GoogleDevtoolsRemoteworkersV1test2DirectoryMetadataSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2FileMetadataSchema = type({
  'contents?': type('string').describe(
    'If the file is small enough, its contents may also or alternatively be listed here.',
  ),
  'digest?': GoogleDevtoolsRemoteworkersV1test2DigestSchema.describe(
    'A pointer to the contents of the file. The method by which a client retrieves the contents from a CAS system is not defined here.',
  ),
  'isExecutable?': type('boolean').describe('Properties of the file'),
  'path?': type('string').describe(
    'The path of this file. If this message is part of the CommandOutputs.outputs fields, the path is relative to the execution root and must correspond to an entry in CommandTask.outputs.files. If this message is part of a Directory message, then the path is relative to the root of that directory. All paths MUST be delimited by forward slashes.',
  ),
}).describe(
  'The metadata for a file. Similar to the equivalent message in the Remote Execution API.',
)

export type GoogleDevtoolsRemoteworkersV1test2FileMetadata =
  typeof GoogleDevtoolsRemoteworkersV1test2FileMetadataSchema.infer

export const GoogleDevtoolsRemoteworkersV1test2DirectorySchema = type({
  'directories?': type(GoogleDevtoolsRemoteworkersV1test2DirectoryMetadataSchema)
    .array()
    .describe('Any subdirectories'),
  'files?': type(GoogleDevtoolsRemoteworkersV1test2FileMetadataSchema)
    .array()
    .describe('The files in this directory'),
}).describe(
  'The contents of a directory. Similar to the equivalent message in the Remote Execution API.',
)

export type GoogleDevtoolsRemoteworkersV1test2Directory =
  typeof GoogleDevtoolsRemoteworkersV1test2DirectorySchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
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
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1alphaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const deleteV1alphaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const patchV1alphaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'loggingEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name1?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1alphaNameTestNotifyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaTestNotifyInstanceRequestSchema['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1alphaParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponseSchema['~standard'],
  },
})

export const postV1alphaParentInstancesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1alphaParentWorkerpoolsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponseSchema['~standard'],
  },
})

export const postV1alphaParentWorkerpoolsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard':
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequestSchema['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})
