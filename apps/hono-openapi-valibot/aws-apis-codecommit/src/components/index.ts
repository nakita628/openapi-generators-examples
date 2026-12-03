import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApprovalRuleTemplateNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ApprovalRuleTemplateName' }),
)

export type ApprovalRuleTemplateName = v.InferOutput<typeof ApprovalRuleTemplateNameSchema>

export const RepositoryNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w\.-]+/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'RepositoryName' }),
)

export type RepositoryName = v.InferOutput<typeof RepositoryNameSchema>

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(v.any(), v.description('The name for the approval rule template. ')),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository that you want to associate with the template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AssociateApprovalRuleTemplateWithRepositoryInput' }),
)

export type AssociateApprovalRuleTemplateWithRepositoryInput = v.InferOutput<
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema
>

export const ApprovalRuleTemplateNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleTemplateNameRequiredException' }),
)

export type ApprovalRuleTemplateNameRequiredException = v.InferOutput<
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalRuleTemplateNameException' }),
)

export type InvalidApprovalRuleTemplateNameException = v.InferOutput<
  typeof InvalidApprovalRuleTemplateNameExceptionSchema
>

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleTemplateDoesNotExistException' }),
)

export type ApprovalRuleTemplateDoesNotExistException = v.InferOutput<
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema
>

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumRuleTemplatesAssociatedWithRepositoryException' }),
)

export type MaximumRuleTemplatesAssociatedWithRepositoryException = v.InferOutput<
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema
>

export const RepositoryNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNameRequiredException' }),
)

export type RepositoryNameRequiredException = v.InferOutput<
  typeof RepositoryNameRequiredExceptionSchema
>

export const InvalidRepositoryNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryNameException' }),
)

export type InvalidRepositoryNameException = v.InferOutput<
  typeof InvalidRepositoryNameExceptionSchema
>

export const RepositoryDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryDoesNotExistException' }),
)

export type RepositoryDoesNotExistException = v.InferOutput<
  typeof RepositoryDoesNotExistExceptionSchema
>

export const EncryptionIntegrityChecksFailedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EncryptionIntegrityChecksFailedException' }),
)

export type EncryptionIntegrityChecksFailedException = v.InferOutput<
  typeof EncryptionIntegrityChecksFailedExceptionSchema
>

export const EncryptionKeyAccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EncryptionKeyAccessDeniedException' }),
)

export type EncryptionKeyAccessDeniedException = v.InferOutput<
  typeof EncryptionKeyAccessDeniedExceptionSchema
>

export const EncryptionKeyDisabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EncryptionKeyDisabledException' }),
)

export type EncryptionKeyDisabledException = v.InferOutput<
  typeof EncryptionKeyDisabledExceptionSchema
>

export const EncryptionKeyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EncryptionKeyNotFoundException' }),
)

export type EncryptionKeyNotFoundException = v.InferOutput<
  typeof EncryptionKeyNotFoundExceptionSchema
>

export const EncryptionKeyUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EncryptionKeyUnavailableException' }),
)

export type EncryptionKeyUnavailableException = v.InferOutput<
  typeof EncryptionKeyUnavailableExceptionSchema
>

export const RepositoryNameListSchema = v.pipe(
  v.array(RepositoryNameSchema),
  v.metadata({ ref: 'RepositoryNameList' }),
)

export type RepositoryNameList = v.InferOutput<typeof RepositoryNameListSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCode' }))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where the association was not made.'),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that specifies whether the repository name was not valid or not found.',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message that provides details about why the repository name was not found or not valid.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
    ),
  ),
  v.metadata({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesError' }),
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = v.pipe(
  v.array(BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema),
  v.metadata({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList' }),
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = v.pipe(
  v.object({
    associatedRepositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of names of the repositories that have been associated with the template.',
        ),
      ),
    ]),
    errors: v.intersect([
      BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any errors that might have occurred while attempting to create the association between the template and the repositories.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesOutput' }),
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the template you want to associate with one or more repositories.',
        ),
      ),
    ]),
    repositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput' }),
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput = v.InferOutput<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema
>

export const RepositoryNamesRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNamesRequiredException' }),
)

export type RepositoryNamesRequiredException = v.InferOutput<
  typeof RepositoryNamesRequiredExceptionSchema
>

export const MaximumRepositoryNamesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumRepositoryNamesExceededException' }),
)

export type MaximumRepositoryNamesExceededException = v.InferOutput<
  typeof MaximumRepositoryNamesExceededExceptionSchema
>

export const PathSchema = v.pipe(v.string(), v.metadata({ ref: 'Path' }))

export type Path = v.InferOutput<typeof PathSchema>

export const FileSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'FileSize' }),
)

export type FileSize = v.InferOutput<typeof FileSizeSchema>

export const FileSizesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          FileSizeSchema,
          v.pipe(
            v.any(),
            v.description('The size of a file in the source of a merge or pull request.'),
          ),
        ]),
        destination: v.intersect([
          FileSizeSchema,
          v.pipe(
            v.any(),
            v.description('The size of a file in the destination of a merge or pull request.'),
          ),
        ]),
        base: v.intersect([
          FileSizeSchema,
          v.pipe(
            v.any(),
            v.description('The size of a file in the base of a merge or pull request.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the size of files in a merge or pull request.'),
  ),
  v.metadata({ ref: 'FileSizes' }),
)

export type FileSizes = v.InferOutput<typeof FileSizesSchema>

export const FileModeTypeEnumSchema = v.pipe(
  v.picklist(['EXECUTABLE', 'NORMAL', 'SYMLINK']),
  v.metadata({ ref: 'FileModeTypeEnum' }),
)

export type FileModeTypeEnum = v.InferOutput<typeof FileModeTypeEnumSchema>

export const FileModesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description('The file mode of a file in the source of a merge or pull request.'),
          ),
        ]),
        destination: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description('The file mode of a file in the destination of a merge or pull request.'),
          ),
        ]),
        base: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description('The file mode of a file in the base of a merge or pull request.'),
          ),
        ]),
      }),
    ),
    v.description('Information about file modes in a merge or pull request.'),
  ),
  v.metadata({ ref: 'FileModes' }),
)

export type FileModes = v.InferOutput<typeof FileModesSchema>

export const ObjectTypeEnumSchema = v.pipe(
  v.picklist(['FILE', 'DIRECTORY', 'GIT_LINK', 'SYMBOLIC_LINK']),
  v.metadata({ ref: 'ObjectTypeEnum' }),
)

export type ObjectTypeEnum = v.InferOutput<typeof ObjectTypeEnumSchema>

export const ObjectTypesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          ObjectTypeEnumSchema,
          v.pipe(v.any(), v.description('The type of the object in the source branch.')),
        ]),
        destination: v.intersect([
          ObjectTypeEnumSchema,
          v.pipe(v.any(), v.description('The type of the object in the destination branch.')),
        ]),
        base: v.intersect([
          ObjectTypeEnumSchema,
          v.pipe(v.any(), v.description('The type of the object in the base commit of the merge.')),
        ]),
      }),
    ),
    v.description('Information about the type of an object in a merge operation.'),
  ),
  v.metadata({ ref: 'ObjectTypes' }),
)

export type ObjectTypes = v.InferOutput<typeof ObjectTypesSchema>

export const NumberOfConflictsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'NumberOfConflicts' }),
)

export type NumberOfConflicts = v.InferOutput<typeof NumberOfConflictsSchema>

export const CapitalBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'CapitalBoolean' }))

export type CapitalBoolean = v.InferOutput<typeof CapitalBooleanSchema>

export const IsBinaryFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          CapitalBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The binary or non-binary status of file in the source of a merge or pull request.',
            ),
          ),
        ]),
        destination: v.intersect([
          CapitalBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The binary or non-binary status of a file in the destination of a merge or pull request.',
            ),
          ),
        ]),
        base: v.intersect([
          CapitalBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'The binary or non-binary status of a file in the base of a merge or pull request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about whether a file is binary or textual in a merge or pull request operation.',
    ),
  ),
  v.metadata({ ref: 'IsBinaryFile' }),
)

export type IsBinaryFile = v.InferOutput<typeof IsBinaryFileSchema>

export const IsContentConflictSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsContentConflict' }))

export type IsContentConflict = v.InferOutput<typeof IsContentConflictSchema>

export const IsFileModeConflictSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IsFileModeConflict' }),
)

export type IsFileModeConflict = v.InferOutput<typeof IsFileModeConflictSchema>

export const IsObjectTypeConflictSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IsObjectTypeConflict' }),
)

export type IsObjectTypeConflict = v.InferOutput<typeof IsObjectTypeConflictSchema>

export const ChangeTypeEnumSchema = v.pipe(
  v.picklist(['A', 'M', 'D']),
  v.metadata({ ref: 'ChangeTypeEnum' }),
)

export type ChangeTypeEnum = v.InferOutput<typeof ChangeTypeEnumSchema>

export const MergeOperationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.intersect([
          ChangeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The operation (add, modify, or delete) on a file in the source of a merge or pull request.',
            ),
          ),
        ]),
        destination: v.intersect([
          ChangeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description('The operation on a file in the destination of a merge or pull request.'),
          ),
        ]),
      }),
    ),
    v.description('Information about the file operation conflicts in a merge operation.'),
  ),
  v.metadata({ ref: 'MergeOperations' }),
)

export type MergeOperations = v.InferOutput<typeof MergeOperationsSchema>

export const ConflictMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The path of the file that contains conflicts.')),
        ]),
        fileSizes: v.intersect([
          FileSizesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file sizes of the file in the source, destination, and base of the merge.',
            ),
          ),
        ]),
        fileModes: v.intersect([
          FileModesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file modes of the file in the source, destination, and base of the merge.',
            ),
          ),
        ]),
        objectTypes: v.intersect([
          ObjectTypesSchema,
          v.pipe(
            v.any(),
            v.description('Information about any object type conflicts in a merge operation.'),
          ),
        ]),
        numberOfConflicts: v.intersect([
          NumberOfConflictsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of conflicts, including both hunk conflicts and metadata conflicts.',
            ),
          ),
        ]),
        isBinaryFile: v.intersect([
          IsBinaryFileSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value (true or false) indicating whether the file is binary or textual in the source, destination, and base of the merge.',
            ),
          ),
        ]),
        contentConflict: v.intersect([
          IsContentConflictSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value indicating whether there are conflicts in the content of a file.',
            ),
          ),
        ]),
        fileModeConflict: v.intersect([
          IsFileModeConflictSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value indicating whether there are conflicts in the file mode of a file.',
            ),
          ),
        ]),
        objectTypeConflict: v.intersect([
          IsObjectTypeConflictSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value (true or false) indicating whether there are conflicts between the branches in the object type of a file, folder, or submodule.',
            ),
          ),
        ]),
        mergeOperations: v.intersect([
          MergeOperationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether an add, modify, or delete operation caused the conflict between the source and destination of the merge.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the metadata for a conflict in a merge operation.'),
  ),
  v.metadata({ ref: 'ConflictMetadata' }),
)

export type ConflictMetadata = v.InferOutput<typeof ConflictMetadataSchema>

export const IsHunkConflictSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsHunkConflict' }))

export type IsHunkConflict = v.InferOutput<typeof IsHunkConflictSchema>

export const LineNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LineNumber' }),
)

export type LineNumber = v.InferOutput<typeof LineNumberSchema>

export const HunkContentSchema = v.pipe(v.string(), v.metadata({ ref: 'HunkContent' }))

export type HunkContent = v.InferOutput<typeof HunkContentSchema>

export const MergeHunkDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        startLine: v.intersect([
          LineNumberSchema,
          v.pipe(v.any(), v.description('The start position of the hunk in the merge result.')),
        ]),
        endLine: v.intersect([
          LineNumberSchema,
          v.pipe(v.any(), v.description('The end position of the hunk in the merge result.')),
        ]),
        hunkContent: v.intersect([
          HunkContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The base-64 encoded content of the hunk merged region that might contain a conflict.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
    ),
  ),
  v.metadata({ ref: 'MergeHunkDetail' }),
)

export type MergeHunkDetail = v.InferOutput<typeof MergeHunkDetailSchema>

export const MergeHunkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isConflict: v.intersect([
          IsHunkConflictSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur when the same file or the same lines in a file were modified in both the source and destination of a merge or pull request. Valid values include true, false, and null. True when the hunk represents a conflict and one or more files contains a line conflict. File mode conflicts in a merge do not set this to true.',
            ),
          ),
        ]),
        source: v.intersect([
          MergeHunkDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the merge hunk in the source of a merge or pull request.',
            ),
          ),
        ]),
        destination: v.intersect([
          MergeHunkDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the merge hunk in the destination of a merge or pull request.',
            ),
          ),
        ]),
        base: v.intersect([
          MergeHunkDetailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the merge hunk in the base of a merge or pull request.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about merge hunks in a merge or pull request operation.'),
  ),
  v.metadata({ ref: 'MergeHunk' }),
)

export type MergeHunk = v.InferOutput<typeof MergeHunkSchema>

export const MergeHunksSchema = v.pipe(v.array(MergeHunkSchema), v.metadata({ ref: 'MergeHunks' }))

export type MergeHunks = v.InferOutput<typeof MergeHunksSchema>

export const ConflictSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conflictMetadata: v.intersect([
          ConflictMetadataSchema,
          v.pipe(v.any(), v.description('Metadata about a conflict in a merge operation.')),
        ]),
        mergeHunks: v.intersect([
          MergeHunksSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of hunks that contain the differences between files or lines causing the conflict.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about conflicts in a merge operation.'),
  ),
  v.metadata({ ref: 'Conflict' }),
)

export type Conflict = v.InferOutput<typeof ConflictSchema>

export const ConflictsSchema = v.pipe(v.array(ConflictSchema), v.metadata({ ref: 'Conflicts' }))

export type Conflicts = v.InferOutput<typeof ConflictsSchema>

export const NextTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'NextToken' }))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ExceptionNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ExceptionName' }))

export type ExceptionName = v.InferOutput<typeof ExceptionNameSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ ref: 'Message' }))

export type Message = v.InferOutput<typeof MessageSchema>

export const BatchDescribeMergeConflictsErrorSchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([PathSchema, v.pipe(v.any(), v.description('The path to the file.'))]),
      exceptionName: v.intersect([
        ExceptionNameSchema,
        v.pipe(v.any(), v.description('The name of the exception.')),
      ]),
      message: v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The message provided by the exception.')),
      ]),
    }),
    v.description('Returns information about errors in a BatchDescribeMergeConflicts operation.'),
  ),
  v.metadata({ ref: 'BatchDescribeMergeConflictsError' }),
)

export type BatchDescribeMergeConflictsError = v.InferOutput<
  typeof BatchDescribeMergeConflictsErrorSchema
>

export const BatchDescribeMergeConflictsErrorsSchema = v.pipe(
  v.array(BatchDescribeMergeConflictsErrorSchema),
  v.metadata({ ref: 'BatchDescribeMergeConflictsErrors' }),
)

export type BatchDescribeMergeConflictsErrors = v.InferOutput<
  typeof BatchDescribeMergeConflictsErrorsSchema
>

export const ObjectIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ObjectId' }))

export type ObjectId = v.InferOutput<typeof ObjectIdSchema>

export const BatchDescribeMergeConflictsOutputSchema = v.pipe(
  v.object({
    conflicts: v.intersect([
      ConflictsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of conflicts for each file, including the conflict metadata and the hunks of the differences between the files.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    ),
    errors: v.optional(
      v.intersect([
        BatchDescribeMergeConflictsErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of any errors returned while describing the merge conflicts for each file.',
          ),
        ),
      ]),
    ),
    destinationCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    sourceCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    baseCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The commit ID of the merge base.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDescribeMergeConflictsOutput' }),
)

export type BatchDescribeMergeConflictsOutput = v.InferOutput<
  typeof BatchDescribeMergeConflictsOutputSchema
>

export const CommitNameSchema = v.pipe(v.string(), v.metadata({ ref: 'CommitName' }))

export type CommitName = v.InferOutput<typeof CommitNameSchema>

export const MergeOptionTypeEnumSchema = v.pipe(
  v.picklist(['FAST_FORWARD_MERGE', 'SQUASH_MERGE', 'THREE_WAY_MERGE']),
  v.metadata({ ref: 'MergeOptionTypeEnum' }),
)

export type MergeOptionTypeEnum = v.InferOutput<typeof MergeOptionTypeEnumSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const FilePathsSchema = v.pipe(v.array(PathSchema), v.metadata({ ref: 'FilePaths' }))

export type FilePaths = v.InferOutput<typeof FilePathsSchema>

export const ConflictDetailLevelTypeEnumSchema = v.pipe(
  v.picklist(['FILE_LEVEL', 'LINE_LEVEL']),
  v.metadata({ ref: 'ConflictDetailLevelTypeEnum' }),
)

export type ConflictDetailLevelTypeEnum = v.InferOutput<typeof ConflictDetailLevelTypeEnumSchema>

export const ConflictResolutionStrategyTypeEnumSchema = v.pipe(
  v.picklist(['NONE', 'ACCEPT_SOURCE', 'ACCEPT_DESTINATION', 'AUTOMERGE']),
  v.metadata({ ref: 'ConflictResolutionStrategyTypeEnum' }),
)

export type ConflictResolutionStrategyTypeEnum = v.InferOutput<
  typeof ConflictResolutionStrategyTypeEnumSchema
>

export const BatchDescribeMergeConflictsInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository that contains the merge conflicts you want to review.',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    mergeOption: v.intersect([
      MergeOptionTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The merge option or strategy you want to use to merge the code.'),
      ),
    ]),
    maxMergeHunks: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of merge hunks to include in the output.'),
        ),
      ]),
    ),
    maxConflictFiles: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of files to include in the output.')),
      ]),
    ),
    filePaths: v.optional(
      v.intersect([
        FilePathsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.',
          ),
        ),
      ]),
    ),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDescribeMergeConflictsInput' }),
)

export type BatchDescribeMergeConflictsInput = v.InferOutput<
  typeof BatchDescribeMergeConflictsInputSchema
>

export const MergeOptionRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MergeOptionRequiredException' }),
)

export type MergeOptionRequiredException = v.InferOutput<typeof MergeOptionRequiredExceptionSchema>

export const InvalidMergeOptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMergeOptionException' }),
)

export type InvalidMergeOptionException = v.InferOutput<typeof InvalidMergeOptionExceptionSchema>

export const InvalidContinuationTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidContinuationTokenException' }),
)

export type InvalidContinuationTokenException = v.InferOutput<
  typeof InvalidContinuationTokenExceptionSchema
>

export const CommitRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitRequiredException' }),
)

export type CommitRequiredException = v.InferOutput<typeof CommitRequiredExceptionSchema>

export const CommitDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitDoesNotExistException' }),
)

export type CommitDoesNotExistException = v.InferOutput<typeof CommitDoesNotExistExceptionSchema>

export const InvalidCommitExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCommitException' }),
)

export type InvalidCommitException = v.InferOutput<typeof InvalidCommitExceptionSchema>

export const TipsDivergenceExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TipsDivergenceExceededException' }),
)

export type TipsDivergenceExceededException = v.InferOutput<
  typeof TipsDivergenceExceededExceptionSchema
>

export const InvalidMaxConflictFilesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMaxConflictFilesException' }),
)

export type InvalidMaxConflictFilesException = v.InferOutput<
  typeof InvalidMaxConflictFilesExceptionSchema
>

export const InvalidMaxMergeHunksExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMaxMergeHunksException' }),
)

export type InvalidMaxMergeHunksException = v.InferOutput<
  typeof InvalidMaxMergeHunksExceptionSchema
>

export const InvalidConflictDetailLevelExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidConflictDetailLevelException' }),
)

export type InvalidConflictDetailLevelException = v.InferOutput<
  typeof InvalidConflictDetailLevelExceptionSchema
>

export const InvalidConflictResolutionStrategyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidConflictResolutionStrategyException' }),
)

export type InvalidConflictResolutionStrategyException = v.InferOutput<
  typeof InvalidConflictResolutionStrategyExceptionSchema
>

export const MaximumFileContentToLoadExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumFileContentToLoadExceededException' }),
)

export type MaximumFileContentToLoadExceededException = v.InferOutput<
  typeof MaximumFileContentToLoadExceededExceptionSchema
>

export const MaximumItemsToCompareExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumItemsToCompareExceededException' }),
)

export type MaximumItemsToCompareExceededException = v.InferOutput<
  typeof MaximumItemsToCompareExceededExceptionSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the repository where the association with the template was not able to be removed.',
            ),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that specifies whether the repository name was not valid or not found.',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message that provides details about why the repository name was either not found or not valid.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
    ),
  ),
  v.metadata({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesError' }),
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = v.pipe(
  v.array(BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema),
  v.metadata({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList' }),
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = v.pipe(
  v.object({
    disassociatedRepositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of repository names that have had their association with the template removed.',
        ),
      ),
    ]),
    errors: v.intersect([
      BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of any errors that might have occurred while attempting to remove the association between the template and the repositories.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput' }),
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the template that you want to disassociate from one or more repositories.',
        ),
      ),
    ]),
    repositoryNames: v.intersect([
      RepositoryNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput' }),
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput = v.InferOutput<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema
>

export const ParentListSchema = v.pipe(v.array(ObjectIdSchema), v.metadata({ ref: 'ParentList' }))

export type ParentList = v.InferOutput<typeof ParentListSchema>

export const NameSchema = v.pipe(v.string(), v.metadata({ ref: 'Name' }))

export type Name = v.InferOutput<typeof NameSchema>

export const EmailSchema = v.pipe(v.string(), v.metadata({ ref: 'Email' }))

export type Email = v.InferOutput<typeof EmailSchema>

export const DateSchema = v.pipe(v.string(), v.metadata({ ref: 'Date' }))

export type Date = v.InferOutput<typeof DateSchema>

export const UserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the user who made the specified commit.')),
        ]),
        email: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address associated with the user who made the commit, if any.',
            ),
          ),
        ]),
        date: v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date when the specified commit was commited, in timestamp format with GMT offset.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the user who made a specified commit.'),
  ),
  v.metadata({ ref: 'UserInfo' }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AdditionalDataSchema = v.pipe(v.string(), v.metadata({ ref: 'AdditionalData' }))

export type AdditionalData = v.InferOutput<typeof AdditionalDataSchema>

export const CommitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitId: v.intersect([
          ObjectIdSchema,
          v.pipe(v.any(), v.description('The full SHA ID of the specified commit. ')),
        ]),
        treeId: v.intersect([
          ObjectIdSchema,
          v.pipe(v.any(), v.description('Tree information for the specified commit.')),
        ]),
        parents: v.intersect([
          ParentListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.',
            ),
          ),
        ]),
        message: v.intersect([
          MessageSchema,
          v.pipe(
            v.any(),
            v.description('The commit message associated with the specified commit.'),
          ),
        ]),
        author: v.intersect([
          UserInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the author of the specified commit. Information includes the date in timestamp format with GMT offset, the name of the author, and the email address for the author, as configured in Git.',
            ),
          ),
        ]),
        committer: v.intersect([
          UserInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Information about the person who committed the specified commit, also known as the committer. Information includes the date in timestamp format with GMT offset, the name of the committer, and the email address for the committer, as configured in Git.</p> <p>For more information about the difference between an author and a committer in Git, see <a href="http://git-scm.com/book/ch2-3.html">Viewing the Commit History</a> in Pro Git by Scott Chacon and Ben Straub.</p>',
            ),
          ),
        ]),
        additionalData: v.intersect([
          AdditionalDataSchema,
          v.pipe(v.any(), v.description('Any other data associated with the specified commit.')),
        ]),
      }),
    ),
    v.description('Returns information about a specific commit.'),
  ),
  v.metadata({ ref: 'Commit' }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

export const CommitObjectsListSchema = v.pipe(
  v.array(CommitSchema),
  v.metadata({ ref: 'CommitObjectsList' }),
)

export type CommitObjectsList = v.InferOutput<typeof CommitObjectsListSchema>

export const BatchGetCommitsErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A commit ID that either could not be found or was not in a valid format.',
            ),
          ),
        ]),
        errorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error code that specifies whether the commit ID was not valid or not found.',
            ),
          ),
        ]),
        errorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'An error message that provides detail about why the commit ID either was not found or was not valid.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about errors in a BatchGetCommits operation.'),
  ),
  v.metadata({ ref: 'BatchGetCommitsError' }),
)

export type BatchGetCommitsError = v.InferOutput<typeof BatchGetCommitsErrorSchema>

export const BatchGetCommitsErrorsListSchema = v.pipe(
  v.array(BatchGetCommitsErrorSchema),
  v.metadata({ ref: 'BatchGetCommitsErrorsList' }),
)

export type BatchGetCommitsErrorsList = v.InferOutput<typeof BatchGetCommitsErrorsListSchema>

export const BatchGetCommitsOutputSchema = v.pipe(
  v.partial(
    v.object({
      commits: v.intersect([
        CommitObjectsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of commit data type objects, each of which contains information about a specified commit.',
          ),
        ),
      ]),
      errors: v.intersect([
        BatchGetCommitsErrorsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns any commit IDs for which information could not be found. For example, if one of the commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the ID returns an error object with more information.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchGetCommitsOutput' }),
)

export type BatchGetCommitsOutput = v.InferOutput<typeof BatchGetCommitsOutputSchema>

export const CommitIdsInputListSchema = v.pipe(
  v.array(ObjectIdSchema),
  v.metadata({ ref: 'CommitIdsInputList' }),
)

export type CommitIdsInputList = v.InferOutput<typeof CommitIdsInputListSchema>

export const BatchGetCommitsInputSchema = v.pipe(
  v.object({
    commitIds: v.intersect([
      CommitIdsInputListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the commits.')),
    ]),
  }),
  v.metadata({ ref: 'BatchGetCommitsInput' }),
)

export type BatchGetCommitsInput = v.InferOutput<typeof BatchGetCommitsInputSchema>

export const CommitIdsListRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitIdsListRequiredException' }),
)

export type CommitIdsListRequiredException = v.InferOutput<
  typeof CommitIdsListRequiredExceptionSchema
>

export const CommitIdsLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitIdsLimitExceededException' }),
)

export type CommitIdsLimitExceededException = v.InferOutput<
  typeof CommitIdsLimitExceededExceptionSchema
>

export const AccountIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AccountId' }))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const RepositoryIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RepositoryId' }))

export type RepositoryId = v.InferOutput<typeof RepositoryIdSchema>

export const RepositoryDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'RepositoryDescription' }),
)

export type RepositoryDescription = v.InferOutput<typeof RepositoryDescriptionSchema>

export const BranchNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'BranchName' }),
)

export type BranchName = v.InferOutput<typeof BranchNameSchema>

export const LastModifiedDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastModifiedDate' }),
)

export type LastModifiedDate = v.InferOutput<typeof LastModifiedDateSchema>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreationDate' }),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const CloneUrlHttpSchema = v.pipe(v.string(), v.metadata({ ref: 'CloneUrlHttp' }))

export type CloneUrlHttp = v.InferOutput<typeof CloneUrlHttpSchema>

export const CloneUrlSshSchema = v.pipe(v.string(), v.metadata({ ref: 'CloneUrlSsh' }))

export type CloneUrlSsh = v.InferOutput<typeof CloneUrlSshSchema>

export const ArnSchema = v.pipe(v.string(), v.metadata({ ref: 'Arn' }))

export type Arn = v.InferOutput<typeof ArnSchema>

export const RepositoryMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the AWS account associated with the repository.'),
          ),
        ]),
        repositoryId: v.intersect([
          RepositoryIdSchema,
          v.pipe(v.any(), v.description('The ID of the repository.')),
        ]),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description("The repository's name.")),
        ]),
        repositoryDescription: v.intersect([
          RepositoryDescriptionSchema,
          v.pipe(v.any(), v.description('A comment or description about the repository.')),
        ]),
        defaultBranch: v.intersect([
          BranchNameSchema,
          v.pipe(v.any(), v.description("The repository's default branch name.")),
        ]),
        lastModifiedDate: v.intersect([
          LastModifiedDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time the repository was last modified, in timestamp format.',
            ),
          ),
        ]),
        creationDate: v.intersect([
          CreationDateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time the repository was created, in timestamp format.'),
          ),
        ]),
        cloneUrlHttp: v.intersect([
          CloneUrlHttpSchema,
          v.pipe(v.any(), v.description('The URL to use for cloning the repository over HTTPS.')),
        ]),
        cloneUrlSsh: v.intersect([
          CloneUrlSshSchema,
          v.pipe(v.any(), v.description('The URL to use for cloning the repository over SSH.')),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the repository.')),
        ]),
      }),
    ),
    v.description('Information about a repository.'),
  ),
  v.metadata({ ref: 'RepositoryMetadata' }),
)

export type RepositoryMetadata = v.InferOutput<typeof RepositoryMetadataSchema>

export const RepositoryMetadataListSchema = v.pipe(
  v.array(RepositoryMetadataSchema),
  v.metadata({ ref: 'RepositoryMetadataList' }),
)

export type RepositoryMetadataList = v.InferOutput<typeof RepositoryMetadataListSchema>

export const RepositoryNotFoundListSchema = v.pipe(
  v.array(RepositoryNameSchema),
  v.metadata({ ref: 'RepositoryNotFoundList' }),
)

export type RepositoryNotFoundList = v.InferOutput<typeof RepositoryNotFoundListSchema>

export const BatchGetRepositoriesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositories: v.intersect([
          RepositoryMetadataListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of repositories returned by the batch get repositories operation.',
            ),
          ),
        ]),
        repositoriesNotFound: v.intersect([
          RepositoryNotFoundListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns a list of repository names for which information could not be found.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a batch get repositories operation.'),
  ),
  v.metadata({ ref: 'BatchGetRepositoriesOutput' }),
)

export type BatchGetRepositoriesOutput = v.InferOutput<typeof BatchGetRepositoriesOutputSchema>

export const BatchGetRepositoriesInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryNames: v.intersect([
        RepositoryNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Represents the input of a batch get repositories operation.'),
  ),
  v.metadata({ ref: 'BatchGetRepositoriesInput' }),
)

export type BatchGetRepositoriesInput = v.InferOutput<typeof BatchGetRepositoriesInputSchema>

export const ApprovalRuleTemplateIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ApprovalRuleTemplateId' }),
)

export type ApprovalRuleTemplateId = v.InferOutput<typeof ApprovalRuleTemplateIdSchema>

export const ApprovalRuleTemplateDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
  v.metadata({ ref: 'ApprovalRuleTemplateDescription' }),
)

export type ApprovalRuleTemplateDescription = v.InferOutput<
  typeof ApprovalRuleTemplateDescriptionSchema
>

export const ApprovalRuleTemplateContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
  v.metadata({ ref: 'ApprovalRuleTemplateContent' }),
)

export type ApprovalRuleTemplateContent = v.InferOutput<typeof ApprovalRuleTemplateContentSchema>

export const RuleContentSha256Schema = v.pipe(v.string(), v.metadata({ ref: 'RuleContentSha256' }))

export type RuleContentSha256 = v.InferOutput<typeof RuleContentSha256Schema>

export const ApprovalRuleTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRuleTemplateId: v.intersect([
          ApprovalRuleTemplateIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the approval rule template.')),
        ]),
        approvalRuleTemplateName: v.intersect([
          ApprovalRuleTemplateNameSchema,
          v.pipe(v.any(), v.description('The name of the approval rule template.')),
        ]),
        approvalRuleTemplateDescription: v.intersect([
          ApprovalRuleTemplateDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the approval rule template.')),
        ]),
        approvalRuleTemplateContent: v.intersect([
          ApprovalRuleTemplateContentSchema,
          v.pipe(v.any(), v.description('The content of the approval rule template.')),
        ]),
        ruleContentSha256: v.intersect([
          RuleContentSha256Schema,
          v.pipe(
            v.any(),
            v.description(
              'The SHA-256 hash signature for the content of the approval rule template.',
            ),
          ),
        ]),
        lastModifiedDate: v.intersect([
          LastModifiedDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date the approval rule template was most recently changed, in timestamp format.',
            ),
          ),
        ]),
        creationDate: v.intersect([
          CreationDateSchema,
          v.pipe(
            v.any(),
            v.description('The date the approval rule template was created, in timestamp format.'),
          ),
        ]),
        lastModifiedUser: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule template.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about an approval rule template.'),
  ),
  v.metadata({ ref: 'ApprovalRuleTemplate' }),
)

export type ApprovalRuleTemplate = v.InferOutput<typeof ApprovalRuleTemplateSchema>

export const CreateApprovalRuleTemplateOutputSchema = v.pipe(
  v.object({
    approvalRuleTemplate: v.intersect([
      ApprovalRuleTemplateSchema,
      v.pipe(
        v.any(),
        v.description('The content and structure of the created approval rule template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateApprovalRuleTemplateOutput' }),
)

export type CreateApprovalRuleTemplateOutput = v.InferOutput<
  typeof CreateApprovalRuleTemplateOutputSchema
>

export const CreateApprovalRuleTemplateInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.',
        ),
      ),
    ]),
    approvalRuleTemplateContent: v.intersect([
      ApprovalRuleTemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        ),
      ),
    ]),
    approvalRuleTemplateDescription: v.optional(
      v.intersect([
        ApprovalRuleTemplateDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApprovalRuleTemplateInput' }),
)

export type CreateApprovalRuleTemplateInput = v.InferOutput<
  typeof CreateApprovalRuleTemplateInputSchema
>

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleTemplateNameAlreadyExistsException' }),
)

export type ApprovalRuleTemplateNameAlreadyExistsException = v.InferOutput<
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleTemplateContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleTemplateContentRequiredException' }),
)

export type ApprovalRuleTemplateContentRequiredException = v.InferOutput<
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalRuleTemplateContentException' }),
)

export type InvalidApprovalRuleTemplateContentException = v.InferOutput<
  typeof InvalidApprovalRuleTemplateContentExceptionSchema
>

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalRuleTemplateDescriptionException' }),
)

export type InvalidApprovalRuleTemplateDescriptionException = v.InferOutput<
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema
>

export const NumberOfRuleTemplatesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NumberOfRuleTemplatesExceededException' }),
)

export type NumberOfRuleTemplatesExceededException = v.InferOutput<
  typeof NumberOfRuleTemplatesExceededExceptionSchema
>

export const CommitIdSchema = v.pipe(v.string(), v.metadata({ ref: 'CommitId' }))

export type CommitId = v.InferOutput<typeof CommitIdSchema>

export const CreateBranchInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository in which you want to create the new branch.'),
        ),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The name of the new branch to create.')),
      ]),
      commitId: v.intersect([
        CommitIdSchema,
        v.pipe(v.any(), v.description('The ID of the commit to point the new branch to.')),
      ]),
    }),
    v.description('Represents the input of a create branch operation.'),
  ),
  v.metadata({ ref: 'CreateBranchInput' }),
)

export type CreateBranchInput = v.InferOutput<typeof CreateBranchInputSchema>

export const BranchNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BranchNameRequiredException' }),
)

export type BranchNameRequiredException = v.InferOutput<typeof BranchNameRequiredExceptionSchema>

export const BranchNameExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BranchNameExistsException' }),
)

export type BranchNameExistsException = v.InferOutput<typeof BranchNameExistsExceptionSchema>

export const InvalidBranchNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidBranchNameException' }),
)

export type InvalidBranchNameException = v.InferOutput<typeof InvalidBranchNameExceptionSchema>

export const CommitIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitIdRequiredException' }),
)

export type CommitIdRequiredException = v.InferOutput<typeof CommitIdRequiredExceptionSchema>

export const InvalidCommitIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCommitIdException' }),
)

export type InvalidCommitIdException = v.InferOutput<typeof InvalidCommitIdExceptionSchema>

export const FileMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        absolutePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full path to the file to be added or updated, including the name of the file.',
            ),
          ),
        ]),
        blobId: v.intersect([
          ObjectIdSchema,
          v.pipe(v.any(), v.description('The blob ID that contains the file information.')),
        ]),
        fileMode: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A file to be added, updated, or deleted as part of a commit.'),
  ),
  v.metadata({ ref: 'FileMetadata' }),
)

export type FileMetadata = v.InferOutput<typeof FileMetadataSchema>

export const FilesMetadataSchema = v.pipe(
  v.array(FileMetadataSchema),
  v.metadata({ ref: 'FilesMetadata' }),
)

export type FilesMetadata = v.InferOutput<typeof FilesMetadataSchema>

export const CreateCommitOutputSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit that contains your committed file changes.',
          ),
        ),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full SHA-1 pointer of the tree information for the commit that contains the commited file changes.',
          ),
        ),
      ]),
      filesAdded: v.intersect([
        FilesMetadataSchema,
        v.pipe(v.any(), v.description('The files added as part of the committed file changes.')),
      ]),
      filesUpdated: v.intersect([
        FilesMetadataSchema,
        v.pipe(v.any(), v.description('The files updated as part of the commited file changes.')),
      ]),
      filesDeleted: v.intersect([
        FilesMetadataSchema,
        v.pipe(v.any(), v.description('The files deleted as part of the committed file changes.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCommitOutput' }),
)

export type CreateCommitOutput = v.InferOutput<typeof CreateCommitOutputSchema>

export const KeepEmptyFoldersSchema = v.pipe(v.boolean(), v.metadata({ ref: 'KeepEmptyFolders' }))

export type KeepEmptyFolders = v.InferOutput<typeof KeepEmptyFoldersSchema>

export const FileContentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(6291456)),
  v.metadata({ ref: 'FileContent' }),
)

export type FileContent = v.InferOutput<typeof FileContentSchema>

export const IsMoveSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsMove' }))

export type IsMove = v.InferOutput<typeof IsMoveSchema>

export const SourceFileSpecifierSchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The full path to the file, including the name of the file.'),
        ),
      ]),
      isMove: v.optional(
        v.intersect([
          IsMoveSchema,
          v.pipe(
            v.any(),
            v.description('Whether to remove the source file from the parent commit.'),
          ),
        ]),
      ),
    }),
    v.description('Information about a source file that is part of changes made in a commit.'),
  ),
  v.metadata({ ref: 'SourceFileSpecifier' }),
)

export type SourceFileSpecifier = v.InferOutput<typeof SourceFileSpecifierSchema>

export const PutFileEntrySchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full path to the file in the repository, including the name of the file.',
          ),
        ),
      ]),
      fileMode: v.optional(
        v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
            ),
          ),
        ]),
      ),
      fileContent: v.optional(
        v.intersect([
          FileContentSchema,
          v.pipe(
            v.any(),
            v.description('The content of the file, if a source file is not specified.'),
          ),
        ]),
      ),
      sourceFile: v.optional(
        v.intersect([
          SourceFileSpecifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name and full path of the file that contains the changes you want to make as part of the commit, if you are not providing the file content directly.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information about a file added or updated as part of a commit.'),
  ),
  v.metadata({ ref: 'PutFileEntry' }),
)

export type PutFileEntry = v.InferOutput<typeof PutFileEntrySchema>

export const PutFileEntriesSchema = v.pipe(
  v.array(PutFileEntrySchema),
  v.metadata({ ref: 'PutFileEntries' }),
)

export type PutFileEntries = v.InferOutput<typeof PutFileEntriesSchema>

export const DeleteFileEntrySchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The full path of the file to be deleted, including the name of the file.'),
        ),
      ]),
    }),
    v.description('A file that is deleted as part of a commit.'),
  ),
  v.metadata({ ref: 'DeleteFileEntry' }),
)

export type DeleteFileEntry = v.InferOutput<typeof DeleteFileEntrySchema>

export const DeleteFileEntriesSchema = v.pipe(
  v.array(DeleteFileEntrySchema),
  v.metadata({ ref: 'DeleteFileEntries' }),
)

export type DeleteFileEntries = v.InferOutput<typeof DeleteFileEntriesSchema>

export const SetFileModeEntrySchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The full path to the file, including the name of the file.'),
        ),
      ]),
      fileMode: v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(v.any(), v.description('The file mode for the file.')),
      ]),
    }),
    v.description('Information about the file mode changes.'),
  ),
  v.metadata({ ref: 'SetFileModeEntry' }),
)

export type SetFileModeEntry = v.InferOutput<typeof SetFileModeEntrySchema>

export const SetFileModeEntriesSchema = v.pipe(
  v.array(SetFileModeEntrySchema),
  v.metadata({ ref: 'SetFileModeEntries' }),
)

export type SetFileModeEntries = v.InferOutput<typeof SetFileModeEntriesSchema>

export const CreateCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository where you create the commit.')),
    ]),
    branchName: v.intersect([
      BranchNameSchema,
      v.pipe(v.any(), v.description('The name of the branch where you create the commit.')),
    ]),
    parentCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.',
          ),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('The email address of the person who created the commit.')),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
          ),
        ),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    putFiles: v.optional(
      v.intersect([
        PutFileEntriesSchema,
        v.pipe(v.any(), v.description('The files to add or update in this commit.')),
      ]),
    ),
    deleteFiles: v.optional(
      v.intersect([
        DeleteFileEntriesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The files to delete in this commit. These files still exist in earlier commits.',
          ),
        ),
      ]),
    ),
    setFileModes: v.optional(
      v.intersect([
        SetFileModeEntriesSchema,
        v.pipe(v.any(), v.description('The file modes to update for files in this commit.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCommitInput' }),
)

export type CreateCommitInput = v.InferOutput<typeof CreateCommitInputSchema>

export const ParentCommitIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParentCommitIdRequiredException' }),
)

export type ParentCommitIdRequiredException = v.InferOutput<
  typeof ParentCommitIdRequiredExceptionSchema
>

export const InvalidParentCommitIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParentCommitIdException' }),
)

export type InvalidParentCommitIdException = v.InferOutput<
  typeof InvalidParentCommitIdExceptionSchema
>

export const ParentCommitDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParentCommitDoesNotExistException' }),
)

export type ParentCommitDoesNotExistException = v.InferOutput<
  typeof ParentCommitDoesNotExistExceptionSchema
>

export const ParentCommitIdOutdatedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParentCommitIdOutdatedException' }),
)

export type ParentCommitIdOutdatedException = v.InferOutput<
  typeof ParentCommitIdOutdatedExceptionSchema
>

export const BranchDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BranchDoesNotExistException' }),
)

export type BranchDoesNotExistException = v.InferOutput<typeof BranchDoesNotExistExceptionSchema>

export const BranchNameIsTagNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BranchNameIsTagNameException' }),
)

export type BranchNameIsTagNameException = v.InferOutput<typeof BranchNameIsTagNameExceptionSchema>

export const FileEntryRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileEntryRequiredException' }),
)

export type FileEntryRequiredException = v.InferOutput<typeof FileEntryRequiredExceptionSchema>

export const MaximumFileEntriesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumFileEntriesExceededException' }),
)

export type MaximumFileEntriesExceededException = v.InferOutput<
  typeof MaximumFileEntriesExceededExceptionSchema
>

export const PutFileEntryConflictExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PutFileEntryConflictException' }),
)

export type PutFileEntryConflictException = v.InferOutput<
  typeof PutFileEntryConflictExceptionSchema
>

export const SourceFileOrContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SourceFileOrContentRequiredException' }),
)

export type SourceFileOrContentRequiredException = v.InferOutput<
  typeof SourceFileOrContentRequiredExceptionSchema
>

export const FileContentAndSourceFileSpecifiedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileContentAndSourceFileSpecifiedException' }),
)

export type FileContentAndSourceFileSpecifiedException = v.InferOutput<
  typeof FileContentAndSourceFileSpecifiedExceptionSchema
>

export const PathRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PathRequiredException' }),
)

export type PathRequiredException = v.InferOutput<typeof PathRequiredExceptionSchema>

export const InvalidPathExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPathException' }),
)

export type InvalidPathException = v.InferOutput<typeof InvalidPathExceptionSchema>

export const SamePathRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SamePathRequestException' }),
)

export type SamePathRequestException = v.InferOutput<typeof SamePathRequestExceptionSchema>

export const FileDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileDoesNotExistException' }),
)

export type FileDoesNotExistException = v.InferOutput<typeof FileDoesNotExistExceptionSchema>

export const FileContentSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileContentSizeLimitExceededException' }),
)

export type FileContentSizeLimitExceededException = v.InferOutput<
  typeof FileContentSizeLimitExceededExceptionSchema
>

export const FolderContentSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FolderContentSizeLimitExceededException' }),
)

export type FolderContentSizeLimitExceededException = v.InferOutput<
  typeof FolderContentSizeLimitExceededExceptionSchema
>

export const InvalidDeletionParameterExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeletionParameterException' }),
)

export type InvalidDeletionParameterException = v.InferOutput<
  typeof InvalidDeletionParameterExceptionSchema
>

export const RestrictedSourceFileExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RestrictedSourceFileException' }),
)

export type RestrictedSourceFileException = v.InferOutput<
  typeof RestrictedSourceFileExceptionSchema
>

export const FileModeRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileModeRequiredException' }),
)

export type FileModeRequiredException = v.InferOutput<typeof FileModeRequiredExceptionSchema>

export const InvalidFileModeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidFileModeException' }),
)

export type InvalidFileModeException = v.InferOutput<typeof InvalidFileModeExceptionSchema>

export const NameLengthExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NameLengthExceededException' }),
)

export type NameLengthExceededException = v.InferOutput<typeof NameLengthExceededExceptionSchema>

export const InvalidEmailExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidEmailException' }),
)

export type InvalidEmailException = v.InferOutput<typeof InvalidEmailExceptionSchema>

export const CommitMessageLengthExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitMessageLengthExceededException' }),
)

export type CommitMessageLengthExceededException = v.InferOutput<
  typeof CommitMessageLengthExceededExceptionSchema
>

export const NoChangeExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NoChangeException' }))

export type NoChangeException = v.InferOutput<typeof NoChangeExceptionSchema>

export const FileNameConflictsWithDirectoryNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileNameConflictsWithDirectoryNameException' }),
)

export type FileNameConflictsWithDirectoryNameException = v.InferOutput<
  typeof FileNameConflictsWithDirectoryNameExceptionSchema
>

export const DirectoryNameConflictsWithFileNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DirectoryNameConflictsWithFileNameException' }),
)

export type DirectoryNameConflictsWithFileNameException = v.InferOutput<
  typeof DirectoryNameConflictsWithFileNameExceptionSchema
>

export const FilePathConflictsWithSubmodulePathExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FilePathConflictsWithSubmodulePathException' }),
)

export type FilePathConflictsWithSubmodulePathException = v.InferOutput<
  typeof FilePathConflictsWithSubmodulePathExceptionSchema
>

export const PullRequestIdSchema = v.pipe(v.string(), v.metadata({ ref: 'PullRequestId' }))

export type PullRequestId = v.InferOutput<typeof PullRequestIdSchema>

export const TitleSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(150)),
  v.metadata({ ref: 'Title' }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(10240)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const PullRequestStatusEnumSchema = v.pipe(
  v.picklist(['OPEN', 'CLOSED']),
  v.metadata({ ref: 'PullRequestStatusEnum' }),
)

export type PullRequestStatusEnum = v.InferOutput<typeof PullRequestStatusEnumSchema>

export const ReferenceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ReferenceName' }))

export type ReferenceName = v.InferOutput<typeof ReferenceNameSchema>

export const IsMergedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsMerged' }))

export type IsMerged = v.InferOutput<typeof IsMergedSchema>

export const MergeMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isMerged: v.intersect([
          IsMergedSchema,
          v.pipe(
            v.any(),
            v.description('A Boolean value indicating whether the merge has been made.'),
          ),
        ]),
        mergedBy: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the user who merged the branches.'),
          ),
        ]),
        mergeCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(v.any(), v.description('The commit ID for the merge commit, if any.')),
        ]),
        mergeOption: v.intersect([
          MergeOptionTypeEnumSchema,
          v.pipe(v.any(), v.description('The merge strategy used in the merge.')),
        ]),
      }),
    ),
    v.description(
      'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
    ),
  ),
  v.metadata({ ref: 'MergeMetadata' }),
)

export type MergeMetadata = v.InferOutput<typeof MergeMetadataSchema>

export const PullRequestTargetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the repository that contains the pull request source and destination branches.',
            ),
          ),
        ]),
        sourceReference: v.intersect([
          ReferenceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
            ),
          ),
        ]),
        destinationReference: v.intersect([
          ReferenceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The branch of the repository where the pull request changes are merged. Also known as the destination branch. ',
            ),
          ),
        ]),
        destinationCommit: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID that is the tip of the destination branch. This is the commit where the pull request was or will be merged.',
            ),
          ),
        ]),
        sourceCommit: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the tip of the source branch used to create the pull request. If the pull request branch is updated by a push while the pull request is open, the commit ID changes to reflect the new tip of the branch.',
            ),
          ),
        ]),
        mergeBase: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
            ),
          ),
        ]),
        mergeMetadata: v.intersect([
          MergeMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns metadata about the state of the merge, including whether the merge has been made.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a pull request target.'),
  ),
  v.metadata({ ref: 'PullRequestTarget' }),
)

export type PullRequestTarget = v.InferOutput<typeof PullRequestTargetSchema>

export const PullRequestTargetListSchema = v.pipe(
  v.array(PullRequestTargetSchema),
  v.metadata({ ref: 'PullRequestTargetList' }),
)

export type PullRequestTargetList = v.InferOutput<typeof PullRequestTargetListSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const RevisionIdSchema = v.pipe(v.string(), v.metadata({ ref: 'RevisionId' }))

export type RevisionId = v.InferOutput<typeof RevisionIdSchema>

export const ApprovalRuleIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ApprovalRuleId' }))

export type ApprovalRuleId = v.InferOutput<typeof ApprovalRuleIdSchema>

export const ApprovalRuleNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'ApprovalRuleName' }),
)

export type ApprovalRuleName = v.InferOutput<typeof ApprovalRuleNameSchema>

export const ApprovalRuleContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
  v.metadata({ ref: 'ApprovalRuleContent' }),
)

export type ApprovalRuleContent = v.InferOutput<typeof ApprovalRuleContentSchema>

export const OriginApprovalRuleTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRuleTemplateId: v.intersect([
          ApprovalRuleTemplateIdSchema,
          v.pipe(v.any(), v.description('The ID of the template that created the approval rule.')),
        ]),
        approvalRuleTemplateName: v.intersect([
          ApprovalRuleTemplateNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the template that created the approval rule.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns information about the template that created the approval rule for a pull request.',
    ),
  ),
  v.metadata({ ref: 'OriginApprovalRuleTemplate' }),
)

export type OriginApprovalRuleTemplate = v.InferOutput<typeof OriginApprovalRuleTemplateSchema>

export const ApprovalRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRuleId: v.intersect([
          ApprovalRuleIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the approval rule.')),
        ]),
        approvalRuleName: v.intersect([
          ApprovalRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the approval rule.')),
        ]),
        approvalRuleContent: v.intersect([
          ApprovalRuleContentSchema,
          v.pipe(v.any(), v.description('The content of the approval rule.')),
        ]),
        ruleContentSha256: v.intersect([
          RuleContentSha256Schema,
          v.pipe(
            v.any(),
            v.description('The SHA-256 hash signature for the content of the approval rule.'),
          ),
        ]),
        lastModifiedDate: v.intersect([
          LastModifiedDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date the approval rule was most recently changed, in timestamp format.',
            ),
          ),
        ]),
        creationDate: v.intersect([
          CreationDateSchema,
          v.pipe(
            v.any(),
            v.description('The date the approval rule was created, in timestamp format.'),
          ),
        ]),
        lastModifiedUser: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule.',
            ),
          ),
        ]),
        originApprovalRuleTemplate: v.intersect([
          OriginApprovalRuleTemplateSchema,
          v.pipe(v.any(), v.description('The approval rule template used to create the rule.')),
        ]),
      }),
    ),
    v.description('Returns information about an approval rule.'),
  ),
  v.metadata({ ref: 'ApprovalRule' }),
)

export type ApprovalRule = v.InferOutput<typeof ApprovalRuleSchema>

export const ApprovalRulesListSchema = v.pipe(
  v.array(ApprovalRuleSchema),
  v.metadata({ ref: 'ApprovalRulesList' }),
)

export type ApprovalRulesList = v.InferOutput<typeof ApprovalRulesListSchema>

export const PullRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the pull request. ')),
        ]),
        title: v.intersect([
          TitleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user-defined title of the pull request. This title is displayed in the list of pull requests to other repository users.',
            ),
          ),
        ]),
        description: v.intersect([
          DescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user-defined description of the pull request. This description can be used to clarify what should be reviewed and other details of the request.',
            ),
          ),
        ]),
        lastActivityDate: v.intersect([
          LastModifiedDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The day and time of the last user or system activity on the pull request, in timestamp format.',
            ),
          ),
        ]),
        creationDate: v.intersect([
          CreationDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time the pull request was originally created, in timestamp format.',
            ),
          ),
        ]),
        pullRequestStatus: v.intersect([
          PullRequestStatusEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the pull request. Pull request status can only change from <code>OPEN</code> to <code>CLOSED</code>.',
            ),
          ),
        ]),
        authorArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the user who created the pull request.',
            ),
          ),
        ]),
        pullRequestTargets: v.intersect([
          PullRequestTargetListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The targets of the pull request, including the source branch and destination branch for the pull request.',
            ),
          ),
        ]),
        clientRequestToken: v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
            ),
          ),
        ]),
        revisionId: v.intersect([
          RevisionIdSchema,
          v.pipe(v.any(), v.description('The system-generated revision ID for the pull request.')),
        ]),
        approvalRules: v.intersect([
          ApprovalRulesListSchema,
          v.pipe(v.any(), v.description('The approval rules applied to the pull request.')),
        ]),
      }),
    ),
    v.description('Returns information about a pull request.'),
  ),
  v.metadata({ ref: 'PullRequest' }),
)

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const CreatePullRequestOutputSchema = v.pipe(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(v.any(), v.description('Information about the newly created pull request.')),
    ]),
  }),
  v.metadata({ ref: 'CreatePullRequestOutput' }),
)

export type CreatePullRequestOutput = v.InferOutput<typeof CreatePullRequestOutputSchema>

export const TargetSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that contains the pull request.'),
        ),
      ]),
      sourceReference: v.intersect([
        ReferenceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
          ),
        ),
      ]),
      destinationReference: v.optional(
        v.intersect([
          ReferenceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The branch of the repository where the pull request changes are merged. Also known as the destination branch.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Returns information about a target for a pull request.'),
  ),
  v.metadata({ ref: 'Target' }),
)

export type Target = v.InferOutput<typeof TargetSchema>

export const TargetListSchema = v.pipe(v.array(TargetSchema), v.metadata({ ref: 'TargetList' }))

export type TargetList = v.InferOutput<typeof TargetListSchema>

export const CreatePullRequestInputSchema = v.pipe(
  v.object({
    title: v.intersect([
      TitleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The title of the pull request. This title is used to identify the pull request to other users in the repository.',
        ),
      ),
    ]),
    description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('A description of the pull request.')),
      ]),
    ),
    targets: v.intersect([
      TargetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePullRequestInput' }),
)

export type CreatePullRequestInput = v.InferOutput<typeof CreatePullRequestInputSchema>

export const ClientRequestTokenRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClientRequestTokenRequiredException' }),
)

export type ClientRequestTokenRequiredException = v.InferOutput<
  typeof ClientRequestTokenRequiredExceptionSchema
>

export const InvalidClientRequestTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidClientRequestTokenException' }),
)

export type InvalidClientRequestTokenException = v.InferOutput<
  typeof InvalidClientRequestTokenExceptionSchema
>

export const IdempotencyParameterMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IdempotencyParameterMismatchException' }),
)

export type IdempotencyParameterMismatchException = v.InferOutput<
  typeof IdempotencyParameterMismatchExceptionSchema
>

export const ReferenceNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReferenceNameRequiredException' }),
)

export type ReferenceNameRequiredException = v.InferOutput<
  typeof ReferenceNameRequiredExceptionSchema
>

export const InvalidReferenceNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReferenceNameException' }),
)

export type InvalidReferenceNameException = v.InferOutput<
  typeof InvalidReferenceNameExceptionSchema
>

export const ReferenceDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReferenceDoesNotExistException' }),
)

export type ReferenceDoesNotExistException = v.InferOutput<
  typeof ReferenceDoesNotExistExceptionSchema
>

export const ReferenceTypeNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReferenceTypeNotSupportedException' }),
)

export type ReferenceTypeNotSupportedException = v.InferOutput<
  typeof ReferenceTypeNotSupportedExceptionSchema
>

export const TitleRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TitleRequiredException' }),
)

export type TitleRequiredException = v.InferOutput<typeof TitleRequiredExceptionSchema>

export const InvalidTitleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTitleException' }),
)

export type InvalidTitleException = v.InferOutput<typeof InvalidTitleExceptionSchema>

export const InvalidDescriptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDescriptionException' }),
)

export type InvalidDescriptionException = v.InferOutput<typeof InvalidDescriptionExceptionSchema>

export const TargetsRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetsRequiredException' }),
)

export type TargetsRequiredException = v.InferOutput<typeof TargetsRequiredExceptionSchema>

export const InvalidTargetsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetsException' }),
)

export type InvalidTargetsException = v.InferOutput<typeof InvalidTargetsExceptionSchema>

export const TargetRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetRequiredException' }),
)

export type TargetRequiredException = v.InferOutput<typeof TargetRequiredExceptionSchema>

export const InvalidTargetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetException' }),
)

export type InvalidTargetException = v.InferOutput<typeof InvalidTargetExceptionSchema>

export const MultipleRepositoriesInPullRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MultipleRepositoriesInPullRequestException' }),
)

export type MultipleRepositoriesInPullRequestException = v.InferOutput<
  typeof MultipleRepositoriesInPullRequestExceptionSchema
>

export const MaximumOpenPullRequestsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumOpenPullRequestsExceededException' }),
)

export type MaximumOpenPullRequestsExceededException = v.InferOutput<
  typeof MaximumOpenPullRequestsExceededExceptionSchema
>

export const SourceAndDestinationAreSameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SourceAndDestinationAreSameException' }),
)

export type SourceAndDestinationAreSameException = v.InferOutput<
  typeof SourceAndDestinationAreSameExceptionSchema
>

export const CreatePullRequestApprovalRuleOutputSchema = v.pipe(
  v.object({
    approvalRule: v.intersect([
      ApprovalRuleSchema,
      v.pipe(v.any(), v.description('Information about the created approval rule.')),
    ]),
  }),
  v.metadata({ ref: 'CreatePullRequestApprovalRuleOutput' }),
)

export type CreatePullRequestApprovalRuleOutput = v.InferOutput<
  typeof CreatePullRequestApprovalRuleOutputSchema
>

export const CreatePullRequestApprovalRuleInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request for which you want to create the approval rule.',
        ),
      ),
    ]),
    approvalRuleName: v.intersect([
      ApprovalRuleNameSchema,
      v.pipe(v.any(), v.description('The name for the approval rule.')),
    ]),
    approvalRuleContent: v.intersect([
      ApprovalRuleContentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreatePullRequestApprovalRuleInput' }),
)

export type CreatePullRequestApprovalRuleInput = v.InferOutput<
  typeof CreatePullRequestApprovalRuleInputSchema
>

export const ApprovalRuleNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleNameRequiredException' }),
)

export type ApprovalRuleNameRequiredException = v.InferOutput<
  typeof ApprovalRuleNameRequiredExceptionSchema
>

export const InvalidApprovalRuleNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalRuleNameException' }),
)

export type InvalidApprovalRuleNameException = v.InferOutput<
  typeof InvalidApprovalRuleNameExceptionSchema
>

export const ApprovalRuleNameAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleNameAlreadyExistsException' }),
)

export type ApprovalRuleNameAlreadyExistsException = v.InferOutput<
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleContentRequiredException' }),
)

export type ApprovalRuleContentRequiredException = v.InferOutput<
  typeof ApprovalRuleContentRequiredExceptionSchema
>

export const InvalidApprovalRuleContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalRuleContentException' }),
)

export type InvalidApprovalRuleContentException = v.InferOutput<
  typeof InvalidApprovalRuleContentExceptionSchema
>

export const NumberOfRulesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NumberOfRulesExceededException' }),
)

export type NumberOfRulesExceededException = v.InferOutput<
  typeof NumberOfRulesExceededExceptionSchema
>

export const PullRequestDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestDoesNotExistException' }),
)

export type PullRequestDoesNotExistException = v.InferOutput<
  typeof PullRequestDoesNotExistExceptionSchema
>

export const InvalidPullRequestIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPullRequestIdException' }),
)

export type InvalidPullRequestIdException = v.InferOutput<
  typeof InvalidPullRequestIdExceptionSchema
>

export const PullRequestIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestIdRequiredException' }),
)

export type PullRequestIdRequiredException = v.InferOutput<
  typeof PullRequestIdRequiredExceptionSchema
>

export const PullRequestAlreadyClosedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestAlreadyClosedException' }),
)

export type PullRequestAlreadyClosedException = v.InferOutput<
  typeof PullRequestAlreadyClosedExceptionSchema
>

export const CreateRepositoryOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryMetadata: v.intersect([
          RepositoryMetadataSchema,
          v.pipe(v.any(), v.description('Information about the newly created repository.')),
        ]),
      }),
    ),
    v.description('Represents the output of a create repository operation.'),
  ),
  v.metadata({ ref: 'CreateRepositoryOutput' }),
)

export type CreateRepositoryOutput = v.InferOutput<typeof CreateRepositoryOutputSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const CreateRepositoryInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>',
          ),
        ),
      ]),
      repositoryDescription: v.optional(
        v.intersect([
          RepositoryDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
            ),
          ),
        ]),
      ),
      tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description('One or more tag key-value pairs to use when tagging this repository.'),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a create repository operation.'),
  ),
  v.metadata({ ref: 'CreateRepositoryInput' }),
)

export type CreateRepositoryInput = v.InferOutput<typeof CreateRepositoryInputSchema>

export const RepositoryNameExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNameExistsException' }),
)

export type RepositoryNameExistsException = v.InferOutput<
  typeof RepositoryNameExistsExceptionSchema
>

export const InvalidRepositoryDescriptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryDescriptionException' }),
)

export type InvalidRepositoryDescriptionException = v.InferOutput<
  typeof InvalidRepositoryDescriptionExceptionSchema
>

export const RepositoryLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryLimitExceededException' }),
)

export type RepositoryLimitExceededException = v.InferOutput<
  typeof RepositoryLimitExceededExceptionSchema
>

export const InvalidTagsMapExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagsMapException' }),
)

export type InvalidTagsMapException = v.InferOutput<typeof InvalidTagsMapExceptionSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const InvalidSystemTagUsageExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSystemTagUsageException' }),
)

export type InvalidSystemTagUsageException = v.InferOutput<
  typeof InvalidSystemTagUsageExceptionSchema
>

export const TagPolicyExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'TagPolicyException' }))

export type TagPolicyException = v.InferOutput<typeof TagPolicyExceptionSchema>

export const CreateUnreferencedMergeCommitOutputSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The full commit ID of the commit that contains your merge results.'),
        ),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full SHA-1 pointer of the tree information for the commit that contains the merge results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUnreferencedMergeCommitOutput' }),
)

export type CreateUnreferencedMergeCommitOutput = v.InferOutput<
  typeof CreateUnreferencedMergeCommitOutputSchema
>

export const ReplacementTypeEnumSchema = v.pipe(
  v.picklist(['KEEP_BASE', 'KEEP_SOURCE', 'KEEP_DESTINATION', 'USE_NEW_CONTENT']),
  v.metadata({ ref: 'ReplacementTypeEnum' }),
)

export type ReplacementTypeEnum = v.InferOutput<typeof ReplacementTypeEnumSchema>

export const ReplaceContentEntrySchema = v.pipe(
  v.pipe(
    v.object({
      filePath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('The path of the conflicting file.')),
      ]),
      replacementType: v.intersect([
        ReplacementTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The replacement type to use when determining how to resolve the conflict.',
          ),
        ),
      ]),
      content: v.optional(
        v.intersect([
          FileContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT.',
            ),
          ),
        ]),
      ),
      fileMode: v.optional(
        v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(v.any(), v.description('The file mode to apply during conflict resoltion.')),
        ]),
      ),
    }),
    v.description(
      'Information about a replacement content entry in the conflict of a merge or pull request operation.',
    ),
  ),
  v.metadata({ ref: 'ReplaceContentEntry' }),
)

export type ReplaceContentEntry = v.InferOutput<typeof ReplaceContentEntrySchema>

export const ReplaceContentEntriesSchema = v.pipe(
  v.array(ReplaceContentEntrySchema),
  v.metadata({ ref: 'ReplaceContentEntries' }),
)

export type ReplaceContentEntries = v.InferOutput<typeof ReplaceContentEntriesSchema>

export const ConflictResolutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        replaceContents: v.intersect([
          ReplaceContentEntriesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Files to have content replaced as part of the merge conflict resolution.',
            ),
          ),
        ]),
        deleteFiles: v.intersect([
          DeleteFileEntriesSchema,
          v.pipe(
            v.any(),
            v.description('Files to be deleted as part of the merge conflict resolution.'),
          ),
        ]),
        setFileModes: v.intersect([
          SetFileModeEntriesSchema,
          v.pipe(
            v.any(),
            v.description('File modes that are set as part of the merge conflict resolution.'),
          ),
        ]),
      }),
    ),
    v.description(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
  v.metadata({ ref: 'ConflictResolution' }),
)

export type ConflictResolution = v.InferOutput<typeof ConflictResolutionSchema>

export const CreateUnreferencedMergeCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository where you want to create the unreferenced merge commit.',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    mergeOption: v.intersect([
      MergeOptionTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The merge option or strategy you want to use to merge the code.'),
      ),
    ]),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description('The email address for the person who created the unreferenced commit.'),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The commit message for the unreferenced commit.')),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    conflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUnreferencedMergeCommitInput' }),
)

export type CreateUnreferencedMergeCommitInput = v.InferOutput<
  typeof CreateUnreferencedMergeCommitInputSchema
>

export const InvalidConflictResolutionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidConflictResolutionException' }),
)

export type InvalidConflictResolutionException = v.InferOutput<
  typeof InvalidConflictResolutionExceptionSchema
>

export const ManualMergeRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ManualMergeRequiredException' }),
)

export type ManualMergeRequiredException = v.InferOutput<typeof ManualMergeRequiredExceptionSchema>

export const MaximumConflictResolutionEntriesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumConflictResolutionEntriesExceededException' }),
)

export type MaximumConflictResolutionEntriesExceededException = v.InferOutput<
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema
>

export const MultipleConflictResolutionEntriesExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MultipleConflictResolutionEntriesException' }),
)

export type MultipleConflictResolutionEntriesException = v.InferOutput<
  typeof MultipleConflictResolutionEntriesExceptionSchema
>

export const ReplacementTypeRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplacementTypeRequiredException' }),
)

export type ReplacementTypeRequiredException = v.InferOutput<
  typeof ReplacementTypeRequiredExceptionSchema
>

export const InvalidReplacementTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReplacementTypeException' }),
)

export type InvalidReplacementTypeException = v.InferOutput<
  typeof InvalidReplacementTypeExceptionSchema
>

export const ReplacementContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReplacementContentRequiredException' }),
)

export type ReplacementContentRequiredException = v.InferOutput<
  typeof ReplacementContentRequiredExceptionSchema
>

export const InvalidReplacementContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReplacementContentException' }),
)

export type InvalidReplacementContentException = v.InferOutput<
  typeof InvalidReplacementContentExceptionSchema
>

export const ConcurrentReferenceUpdateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentReferenceUpdateException' }),
)

export type ConcurrentReferenceUpdateException = v.InferOutput<
  typeof ConcurrentReferenceUpdateExceptionSchema
>

export const DeleteApprovalRuleTemplateOutputSchema = v.pipe(
  v.object({
    approvalRuleTemplateId: v.intersect([
      ApprovalRuleTemplateIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApprovalRuleTemplateOutput' }),
)

export type DeleteApprovalRuleTemplateOutput = v.InferOutput<
  typeof DeleteApprovalRuleTemplateOutputSchema
>

export const DeleteApprovalRuleTemplateInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(v.any(), v.description('The name of the approval rule template to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteApprovalRuleTemplateInput' }),
)

export type DeleteApprovalRuleTemplateInput = v.InferOutput<
  typeof DeleteApprovalRuleTemplateInputSchema
>

export const ApprovalRuleTemplateInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleTemplateInUseException' }),
)

export type ApprovalRuleTemplateInUseException = v.InferOutput<
  typeof ApprovalRuleTemplateInUseExceptionSchema
>

export const BranchInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branchName: v.intersect([
          BranchNameSchema,
          v.pipe(v.any(), v.description('The name of the branch.')),
        ]),
        commitId: v.intersect([
          CommitIdSchema,
          v.pipe(v.any(), v.description('The ID of the last commit made to the branch.')),
        ]),
      }),
    ),
    v.description('Returns information about a branch.'),
  ),
  v.metadata({ ref: 'BranchInfo' }),
)

export type BranchInfo = v.InferOutput<typeof BranchInfoSchema>

export const DeleteBranchOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deletedBranch: v.intersect([
          BranchInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the branch deleted by the operation, including the branch name and the commit ID that was the tip of the branch.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a delete branch operation.'),
  ),
  v.metadata({ ref: 'DeleteBranchOutput' }),
)

export type DeleteBranchOutput = v.InferOutput<typeof DeleteBranchOutputSchema>

export const DeleteBranchInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that contains the branch to be deleted.'),
        ),
      ]),
      branchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The name of the branch to delete.')),
      ]),
    }),
    v.description('Represents the input of a delete branch operation.'),
  ),
  v.metadata({ ref: 'DeleteBranchInput' }),
)

export type DeleteBranchInput = v.InferOutput<typeof DeleteBranchInputSchema>

export const DefaultBranchCannotBeDeletedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DefaultBranchCannotBeDeletedException' }),
)

export type DefaultBranchCannotBeDeletedException = v.InferOutput<
  typeof DefaultBranchCannotBeDeletedExceptionSchema
>

export const CommentIdSchema = v.pipe(v.string(), v.metadata({ ref: 'CommentId' }))

export type CommentId = v.InferOutput<typeof CommentIdSchema>

export const ContentSchema = v.pipe(v.string(), v.metadata({ ref: 'Content' }))

export type Content = v.InferOutput<typeof ContentSchema>

export const IsCommentDeletedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsCommentDeleted' }))

export type IsCommentDeleted = v.InferOutput<typeof IsCommentDeletedSchema>

export const ReactionValueSchema = v.pipe(v.string(), v.metadata({ ref: 'ReactionValue' }))

export type ReactionValue = v.InferOutput<typeof ReactionValueSchema>

export const CallerReactionsSchema = v.pipe(
  v.array(ReactionValueSchema),
  v.metadata({ ref: 'CallerReactions' }),
)

export type CallerReactions = v.InferOutput<typeof CallerReactionsSchema>

export const CountSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Count' }))

export type Count = v.InferOutput<typeof CountSchema>

export const ReactionCountsMapSchema = v.pipe(
  v.record(v.string(), CountSchema),
  v.metadata({ ref: 'ReactionCountsMap' }),
)

export type ReactionCountsMap = v.InferOutput<typeof ReactionCountsMapSchema>

export const CommentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commentId: v.intersect([
          CommentIdSchema,
          v.pipe(v.any(), v.description('The system-generated comment ID.')),
        ]),
        content: v.intersect([
          ContentSchema,
          v.pipe(v.any(), v.description('The content of the comment.')),
        ]),
        inReplyTo: v.intersect([
          CommentIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the comment for which this comment is a reply, if any.'),
          ),
        ]),
        creationDate: v.intersect([
          CreationDateSchema,
          v.pipe(
            v.any(),
            v.description('The date and time the comment was created, in timestamp format.'),
          ),
        ]),
        lastModifiedDate: v.intersect([
          LastModifiedDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time the comment was most recently modified, in timestamp format.',
            ),
          ),
        ]),
        authorArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the person who posted the comment.'),
          ),
        ]),
        deleted: v.intersect([
          IsCommentDeletedSchema,
          v.pipe(
            v.any(),
            v.description('A Boolean value indicating whether the comment has been deleted.'),
          ),
        ]),
        clientRequestToken: v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
            ),
          ),
        ]),
        callerReactions: v.intersect([
          CallerReactionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The emoji reactions to a comment, if any, submitted by the user whose credentials are associated with the call to the API.',
            ),
          ),
        ]),
        reactionCounts: v.intersect([
          ReactionCountsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string to integer map that represents the number of individual users who have responded to a comment with the specified reactions.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a specific comment.'),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const DeleteCommentContentOutputSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('Information about the comment you just deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCommentContentOutput' }),
)

export type DeleteCommentContentOutput = v.InferOutput<typeof DeleteCommentContentOutputSchema>

export const DeleteCommentContentInputSchema = v.pipe(
  v.object({
    commentId: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteCommentContentInput' }),
)

export type DeleteCommentContentInput = v.InferOutput<typeof DeleteCommentContentInputSchema>

export const CommentDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentDoesNotExistException' }),
)

export type CommentDoesNotExistException = v.InferOutput<typeof CommentDoesNotExistExceptionSchema>

export const CommentIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentIdRequiredException' }),
)

export type CommentIdRequiredException = v.InferOutput<typeof CommentIdRequiredExceptionSchema>

export const InvalidCommentIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidCommentIdException' }),
)

export type InvalidCommentIdException = v.InferOutput<typeof InvalidCommentIdExceptionSchema>

export const CommentDeletedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentDeletedException' }),
)

export type CommentDeletedException = v.InferOutput<typeof CommentDeletedExceptionSchema>

export const DeleteFileOutputSchema = v.pipe(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit that contains the change that deletes the file.',
        ),
      ),
    ]),
    blobId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The blob ID removed from the tree as part of deleting the file.'),
      ),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full SHA-1 pointer of the tree information for the commit that contains the delete file change.',
        ),
      ),
    ]),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified path to the file to be deleted, including the full name and extension of that file.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteFileOutput' }),
)

export type DeleteFileOutput = v.InferOutput<typeof DeleteFileOutputSchema>

export const DeleteFileInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository that contains the file to delete.'),
      ),
    ]),
    branchName: v.intersect([
      BranchNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the branch where the commit that deletes the file is made.'),
      ),
    ]),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.',
        ),
      ),
    ]),
    parentCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.',
        ),
      ),
    ]),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteFileInput' }),
)

export type DeleteFileInput = v.InferOutput<typeof DeleteFileInputSchema>

export const DeletePullRequestApprovalRuleOutputSchema = v.pipe(
  v.object({
    approvalRuleId: v.intersect([
      ApprovalRuleIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeletePullRequestApprovalRuleOutput' }),
)

export type DeletePullRequestApprovalRuleOutput = v.InferOutput<
  typeof DeletePullRequestApprovalRuleOutputSchema
>

export const DeletePullRequestApprovalRuleInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request that contains the approval rule you want to delete.',
        ),
      ),
    ]),
    approvalRuleName: v.intersect([
      ApprovalRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the approval rule you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeletePullRequestApprovalRuleInput' }),
)

export type DeletePullRequestApprovalRuleInput = v.InferOutput<
  typeof DeletePullRequestApprovalRuleInputSchema
>

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CannotDeleteApprovalRuleFromTemplateException' }),
)

export type CannotDeleteApprovalRuleFromTemplateException = v.InferOutput<
  typeof CannotDeleteApprovalRuleFromTemplateExceptionSchema
>

export const DeleteRepositoryOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryId: v.intersect([
          RepositoryIdSchema,
          v.pipe(v.any(), v.description('The ID of the repository that was deleted.')),
        ]),
      }),
    ),
    v.description('Represents the output of a delete repository operation.'),
  ),
  v.metadata({ ref: 'DeleteRepositoryOutput' }),
)

export type DeleteRepositoryOutput = v.InferOutput<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository to delete.')),
      ]),
    }),
    v.description('Represents the input of a delete repository operation.'),
  ),
  v.metadata({ ref: 'DeleteRepositoryInput' }),
)

export type DeleteRepositoryInput = v.InferOutput<typeof DeleteRepositoryInputSchema>

export const DescribeMergeConflictsOutputSchema = v.pipe(
  v.object({
    conflictMetadata: v.intersect([
      ConflictMetadataSchema,
      v.pipe(v.any(), v.description('Contains metadata about the conflicts found in the merge.')),
    ]),
    mergeHunks: v.intersect([
      MergeHunksSchema,
      v.pipe(
        v.any(),
        v.description('A list of merge hunks of the differences between the files or lines.'),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    ),
    destinationCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    sourceCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    baseCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The commit ID of the merge base.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeMergeConflictsOutput' }),
)

export type DescribeMergeConflictsOutput = v.InferOutput<typeof DescribeMergeConflictsOutputSchema>

export const DescribeMergeConflictsInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository where you want to get information about a merge conflict.',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    mergeOption: v.intersect([
      MergeOptionTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The merge option or strategy you want to use to merge the code.'),
      ),
    ]),
    maxMergeHunks: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of merge hunks to include in the output.'),
        ),
      ]),
    ),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description('The path of the target files used to describe the conflicts. '),
      ),
    ]),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeMergeConflictsInput' }),
)

export type DescribeMergeConflictsInput = v.InferOutput<typeof DescribeMergeConflictsInputSchema>

export const EventDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'EventDate' }),
)

export type EventDate = v.InferOutput<typeof EventDateSchema>

export const PullRequestEventTypeSchema = v.pipe(
  v.picklist([
    'PULL_REQUEST_CREATED',
    'PULL_REQUEST_STATUS_CHANGED',
    'PULL_REQUEST_SOURCE_REFERENCE_UPDATED',
    'PULL_REQUEST_MERGE_STATE_CHANGED',
    'PULL_REQUEST_APPROVAL_RULE_CREATED',
    'PULL_REQUEST_APPROVAL_RULE_UPDATED',
    'PULL_REQUEST_APPROVAL_RULE_DELETED',
    'PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN',
    'PULL_REQUEST_APPROVAL_STATE_CHANGED',
  ]),
  v.metadata({ ref: 'PullRequestEventType' }),
)

export type PullRequestEventType = v.InferOutput<typeof PullRequestEventTypeSchema>

export const PullRequestCreatedEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where the pull request was created.'),
          ),
        ]),
        sourceCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The commit ID on the source branch used when the pull request was created.',
            ),
          ),
        ]),
        destinationCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The commit ID of the tip of the branch specified as the destination branch when the pull request was created.',
            ),
          ),
        ]),
        mergeBase: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Metadata about the pull request that is used when comparing the pull request source with its destination.',
    ),
  ),
  v.metadata({ ref: 'PullRequestCreatedEventMetadata' }),
)

export type PullRequestCreatedEventMetadata = v.InferOutput<
  typeof PullRequestCreatedEventMetadataSchema
>

export const PullRequestStatusChangedEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pullRequestStatus: v.intersect([
          PullRequestStatusEnumSchema,
          v.pipe(v.any(), v.description('The changed status of the pull request.')),
        ]),
      }),
    ),
    v.description('Information about a change to the status of a pull request.'),
  ),
  v.metadata({ ref: 'PullRequestStatusChangedEventMetadata' }),
)

export type PullRequestStatusChangedEventMetadata = v.InferOutput<
  typeof PullRequestStatusChangedEventMetadataSchema
>

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where the pull request was updated.'),
          ),
        ]),
        beforeCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was updated.',
            ),
          ),
        ]),
        afterCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit in the source branch that was the tip of the branch at the time the pull request was updated.',
            ),
          ),
        ]),
        mergeBase: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about an update to the source branch of a pull request.'),
  ),
  v.metadata({ ref: 'PullRequestSourceReferenceUpdatedEventMetadata' }),
)

export type PullRequestSourceReferenceUpdatedEventMetadata = v.InferOutput<
  typeof PullRequestSourceReferenceUpdatedEventMetadataSchema
>

export const PullRequestMergedStateChangedEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where the pull request was created.'),
          ),
        ]),
        destinationReference: v.intersect([
          ReferenceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the branch that the pull request is merged into.'),
          ),
        ]),
        mergeMetadata: v.intersect([
          MergeMetadataSchema,
          v.pipe(v.any(), v.description('Information about the merge state change event.')),
        ]),
      }),
    ),
    v.description(
      'Returns information about the change in the merge state for a pull request event. ',
    ),
  ),
  v.metadata({ ref: 'PullRequestMergedStateChangedEventMetadata' }),
)

export type PullRequestMergedStateChangedEventMetadata = v.InferOutput<
  typeof PullRequestMergedStateChangedEventMetadataSchema
>

export const ApprovalRuleEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approvalRuleName: v.intersect([
          ApprovalRuleNameSchema,
          v.pipe(v.any(), v.description('The name of the approval rule.')),
        ]),
        approvalRuleId: v.intersect([
          ApprovalRuleIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the approval rule.')),
        ]),
        approvalRuleContent: v.intersect([
          ApprovalRuleContentSchema,
          v.pipe(v.any(), v.description('The content of the approval rule.')),
        ]),
      }),
    ),
    v.description('Returns information about an event for an approval rule.'),
  ),
  v.metadata({ ref: 'ApprovalRuleEventMetadata' }),
)

export type ApprovalRuleEventMetadata = v.InferOutput<typeof ApprovalRuleEventMetadataSchema>

export const ApprovalStateSchema = v.pipe(
  v.picklist(['APPROVE', 'REVOKE']),
  v.metadata({ ref: 'ApprovalState' }),
)

export type ApprovalState = v.InferOutput<typeof ApprovalStateSchema>

export const ApprovalStateChangedEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisionId: v.intersect([
          RevisionIdSchema,
          v.pipe(
            v.any(),
            v.description('The revision ID of the pull request when the approval state changed.'),
          ),
        ]),
        approvalStatus: v.intersect([
          ApprovalStateSchema,
          v.pipe(v.any(), v.description('The approval status for the pull request.')),
        ]),
      }),
    ),
    v.description('Returns information about a change in the approval state for a pull request.'),
  ),
  v.metadata({ ref: 'ApprovalStateChangedEventMetadata' }),
)

export type ApprovalStateChangedEventMetadata = v.InferOutput<
  typeof ApprovalStateChangedEventMetadataSchema
>

export const OverrideStatusSchema = v.pipe(
  v.picklist(['OVERRIDE', 'REVOKE']),
  v.metadata({ ref: 'OverrideStatus' }),
)

export type OverrideStatus = v.InferOutput<typeof OverrideStatusSchema>

export const ApprovalRuleOverriddenEventMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        revisionId: v.intersect([
          RevisionIdSchema,
          v.pipe(
            v.any(),
            v.description('The revision ID of the pull request when the override event occurred.'),
          ),
        ]),
        overrideStatus: v.intersect([
          OverrideStatusSchema,
          v.pipe(v.any(), v.description('The status of the override event.')),
        ]),
      }),
    ),
    v.description(
      'Returns information about an override event for approval rules for a pull request.',
    ),
  ),
  v.metadata({ ref: 'ApprovalRuleOverriddenEventMetadata' }),
)

export type ApprovalRuleOverriddenEventMetadata = v.InferOutput<
  typeof ApprovalRuleOverriddenEventMetadataSchema
>

export const PullRequestEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
        ]),
        eventDate: v.intersect([
          EventDateSchema,
          v.pipe(
            v.any(),
            v.description('The day and time of the pull request event, in timestamp format.'),
          ),
        ]),
        pullRequestEventType: v.intersect([
          PullRequestEventTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of the pull request event (for example, a status change event (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).',
            ),
          ),
        ]),
        actorArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
            ),
          ),
        ]),
        pullRequestCreatedEventMetadata: v.intersect([
          PullRequestCreatedEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the source and destination branches for the pull request.',
            ),
          ),
        ]),
        pullRequestStatusChangedEventMetadata: v.intersect([
          PullRequestStatusChangedEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description('Information about the change in status for the pull request event.'),
          ),
        ]),
        pullRequestSourceReferenceUpdatedEventMetadata: v.intersect([
          PullRequestSourceReferenceUpdatedEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the updated source branch for the pull request event. ',
            ),
          ),
        ]),
        pullRequestMergedStateChangedEventMetadata: v.intersect([
          PullRequestMergedStateChangedEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the change in mergability state for the pull request event.',
            ),
          ),
        ]),
        approvalRuleEventMetadata: v.intersect([
          ApprovalRuleEventMetadataSchema,
          v.pipe(v.any(), v.description('Information about a pull request event.')),
        ]),
        approvalStateChangedEventMetadata: v.intersect([
          ApprovalStateChangedEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description('Information about an approval state change for a pull request.'),
          ),
        ]),
        approvalRuleOverriddenEventMetadata: v.intersect([
          ApprovalRuleOverriddenEventMetadataSchema,
          v.pipe(
            v.any(),
            v.description('Information about an approval rule override event for a pull request.'),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a pull request event.'),
  ),
  v.metadata({ ref: 'PullRequestEvent' }),
)

export type PullRequestEvent = v.InferOutput<typeof PullRequestEventSchema>

export const PullRequestEventListSchema = v.pipe(
  v.array(PullRequestEventSchema),
  v.metadata({ ref: 'PullRequestEventList' }),
)

export type PullRequestEventList = v.InferOutput<typeof PullRequestEventListSchema>

export const DescribePullRequestEventsOutputSchema = v.pipe(
  v.object({
    pullRequestEvents: v.intersect([
      PullRequestEventListSchema,
      v.pipe(v.any(), v.description('Information about the pull request events.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribePullRequestEventsOutput' }),
)

export type DescribePullRequestEventsOutput = v.InferOutput<
  typeof DescribePullRequestEventsOutputSchema
>

export const DescribePullRequestEventsInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    pullRequestEventType: v.optional(
      v.intersect([
        PullRequestEventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The pull request event type about which you want to return information.',
          ),
        ),
      ]),
    ),
    actorArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribePullRequestEventsInput' }),
)

export type DescribePullRequestEventsInput = v.InferOutput<
  typeof DescribePullRequestEventsInputSchema
>

export const InvalidPullRequestEventTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPullRequestEventTypeException' }),
)

export type InvalidPullRequestEventTypeException = v.InferOutput<
  typeof InvalidPullRequestEventTypeExceptionSchema
>

export const InvalidActorArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidActorArnException' }),
)

export type InvalidActorArnException = v.InferOutput<typeof InvalidActorArnExceptionSchema>

export const ActorDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ActorDoesNotExistException' }),
)

export type ActorDoesNotExistException = v.InferOutput<typeof ActorDoesNotExistExceptionSchema>

export const InvalidMaxResultsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMaxResultsException' }),
)

export type InvalidMaxResultsException = v.InferOutput<typeof InvalidMaxResultsExceptionSchema>

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the approval rule template to disassociate from a specified repository.',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository you want to disassociate from the template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateApprovalRuleTemplateFromRepositoryInput' }),
)

export type DisassociateApprovalRuleTemplateFromRepositoryInput = v.InferOutput<
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema
>

export const ApprovedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Approved' }))

export type Approved = v.InferOutput<typeof ApprovedSchema>

export const OverriddenSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Overridden' }))

export type Overridden = v.InferOutput<typeof OverriddenSchema>

export const ApprovalRulesSatisfiedListSchema = v.pipe(
  v.array(ApprovalRuleNameSchema),
  v.metadata({ ref: 'ApprovalRulesSatisfiedList' }),
)

export type ApprovalRulesSatisfiedList = v.InferOutput<typeof ApprovalRulesSatisfiedListSchema>

export const ApprovalRulesNotSatisfiedListSchema = v.pipe(
  v.array(ApprovalRuleNameSchema),
  v.metadata({ ref: 'ApprovalRulesNotSatisfiedList' }),
)

export type ApprovalRulesNotSatisfiedList = v.InferOutput<
  typeof ApprovalRulesNotSatisfiedListSchema
>

export const EvaluationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        approved: v.intersect([
          ApprovedSchema,
          v.pipe(v.any(), v.description('Whether the state of the pull request is approved.')),
        ]),
        overridden: v.intersect([
          OverriddenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the approval rule requirements for the pull request have been overridden and no longer need to be met.',
            ),
          ),
        ]),
        approvalRulesSatisfied: v.intersect([
          ApprovalRulesSatisfiedListSchema,
          v.pipe(
            v.any(),
            v.description('The names of the approval rules that have had their conditions met.'),
          ),
        ]),
        approvalRulesNotSatisfied: v.intersect([
          ApprovalRulesNotSatisfiedListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The names of the approval rules that have not had their conditions met.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
    ),
  ),
  v.metadata({ ref: 'Evaluation' }),
)

export type Evaluation = v.InferOutput<typeof EvaluationSchema>

export const EvaluatePullRequestApprovalRulesOutputSchema = v.pipe(
  v.object({
    evaluation: v.intersect([
      EvaluationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EvaluatePullRequestApprovalRulesOutput' }),
)

export type EvaluatePullRequestApprovalRulesOutput = v.InferOutput<
  typeof EvaluatePullRequestApprovalRulesOutputSchema
>

export const EvaluatePullRequestApprovalRulesInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description('The system-generated ID of the pull request you want to evaluate.'),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EvaluatePullRequestApprovalRulesInput' }),
)

export type EvaluatePullRequestApprovalRulesInput = v.InferOutput<
  typeof EvaluatePullRequestApprovalRulesInputSchema
>

export const InvalidRevisionIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRevisionIdException' }),
)

export type InvalidRevisionIdException = v.InferOutput<typeof InvalidRevisionIdExceptionSchema>

export const RevisionIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RevisionIdRequiredException' }),
)

export type RevisionIdRequiredException = v.InferOutput<typeof RevisionIdRequiredExceptionSchema>

export const RevisionNotCurrentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RevisionNotCurrentException' }),
)

export type RevisionNotCurrentException = v.InferOutput<typeof RevisionNotCurrentExceptionSchema>

export const GetApprovalRuleTemplateOutputSchema = v.pipe(
  v.object({
    approvalRuleTemplate: v.intersect([
      ApprovalRuleTemplateSchema,
      v.pipe(v.any(), v.description('The content and structure of the approval rule template.')),
    ]),
  }),
  v.metadata({ ref: 'GetApprovalRuleTemplateOutput' }),
)

export type GetApprovalRuleTemplateOutput = v.InferOutput<
  typeof GetApprovalRuleTemplateOutputSchema
>

export const GetApprovalRuleTemplateInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the approval rule template for which you want to get information.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetApprovalRuleTemplateInput' }),
)

export type GetApprovalRuleTemplateInput = v.InferOutput<typeof GetApprovalRuleTemplateInputSchema>

export const BlobSchema = v.pipe(v.string(), v.metadata({ ref: 'blob' }))

export type Blob = v.InferOutput<typeof BlobSchema>

export const GetBlobOutputSchema = v.pipe(
  v.pipe(
    v.object({
      content: v.intersect([
        BlobSchema,
        v.pipe(v.any(), v.description('The content of the blob, usually a file.')),
      ]),
    }),
    v.description('Represents the output of a get blob operation.'),
  ),
  v.metadata({ ref: 'GetBlobOutput' }),
)

export type GetBlobOutput = v.InferOutput<typeof GetBlobOutputSchema>

export const GetBlobInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository that contains the blob.')),
      ]),
      blobId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The ID of the blob, which is its SHA-1 pointer.')),
      ]),
    }),
    v.description('Represents the input of a get blob operation.'),
  ),
  v.metadata({ ref: 'GetBlobInput' }),
)

export type GetBlobInput = v.InferOutput<typeof GetBlobInputSchema>

export const BlobIdRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BlobIdRequiredException' }),
)

export type BlobIdRequiredException = v.InferOutput<typeof BlobIdRequiredExceptionSchema>

export const InvalidBlobIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidBlobIdException' }),
)

export type InvalidBlobIdException = v.InferOutput<typeof InvalidBlobIdExceptionSchema>

export const BlobIdDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BlobIdDoesNotExistException' }),
)

export type BlobIdDoesNotExistException = v.InferOutput<typeof BlobIdDoesNotExistExceptionSchema>

export const FileTooLargeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileTooLargeException' }),
)

export type FileTooLargeException = v.InferOutput<typeof FileTooLargeExceptionSchema>

export const GetBranchOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branch: v.intersect([
          BranchInfoSchema,
          v.pipe(v.any(), v.description('The name of the branch.')),
        ]),
      }),
    ),
    v.description('Represents the output of a get branch operation.'),
  ),
  v.metadata({ ref: 'GetBranchOutput' }),
)

export type GetBranchOutput = v.InferOutput<typeof GetBranchOutputSchema>

export const GetBranchInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the repository that contains the branch for which you want to retrieve information.',
            ),
          ),
        ]),
        branchName: v.intersect([
          BranchNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the branch for which you want to retrieve information.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a get branch operation.'),
  ),
  v.metadata({ ref: 'GetBranchInput' }),
)

export type GetBranchInput = v.InferOutput<typeof GetBranchInputSchema>

export const GetCommentOutputSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('The contents of the comment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCommentOutput' }),
)

export type GetCommentOutput = v.InferOutput<typeof GetCommentOutputSchema>

export const GetCommentInputSchema = v.pipe(
  v.object({
    commentId: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetCommentInput' }),
)

export type GetCommentInput = v.InferOutput<typeof GetCommentInputSchema>

export const ReactionEmojiSchema = v.pipe(v.string(), v.metadata({ ref: 'ReactionEmoji' }))

export type ReactionEmoji = v.InferOutput<typeof ReactionEmojiSchema>

export const ReactionShortCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ReactionShortCode' }))

export type ReactionShortCode = v.InferOutput<typeof ReactionShortCodeSchema>

export const ReactionUnicodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ReactionUnicode' }))

export type ReactionUnicode = v.InferOutput<typeof ReactionUnicodeSchema>

export const ReactionValueFormatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        emoji: v.intersect([
          ReactionEmojiSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly differently on different operating systems.',
            ),
          ),
        ]),
        shortCode: v.intersect([
          ReactionShortCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The emoji short code for the reaction. Short codes are interpreted slightly differently on different operating systems. ',
            ),
          ),
        ]),
        unicode: v.intersect([
          ReactionUnicodeSchema,
          v.pipe(v.any(), v.description('The Unicode codepoint for the reaction.')),
        ]),
      }),
    ),
    v.description(
      'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
    ),
  ),
  v.metadata({ ref: 'ReactionValueFormats' }),
)

export type ReactionValueFormats = v.InferOutput<typeof ReactionValueFormatsSchema>

export const ReactionUsersListSchema = v.pipe(
  v.array(ArnSchema),
  v.metadata({ ref: 'ReactionUsersList' }),
)

export type ReactionUsersList = v.InferOutput<typeof ReactionUsersListSchema>

export const ReactionForCommentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reaction: v.intersect([
          ReactionValueFormatsSchema,
          v.pipe(v.any(), v.description('The reaction for a specified comment.')),
        ]),
        reactionUsers: v.intersect([
          ReactionUsersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Names (ARNs) of users who have provided reactions to the comment.',
            ),
          ),
        ]),
        reactionsFromDeletedUsersCount: v.intersect([
          CountSchema,
          v.pipe(
            v.any(),
            v.description(
              'A numerical count of users who reacted with the specified emoji whose identities have been subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions might still appear in total reaction counts.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Information about the reaction values provided by users on a comment.'),
  ),
  v.metadata({ ref: 'ReactionForComment' }),
)

export type ReactionForComment = v.InferOutput<typeof ReactionForCommentSchema>

export const ReactionsForCommentListSchema = v.pipe(
  v.array(ReactionForCommentSchema),
  v.metadata({ ref: 'ReactionsForCommentList' }),
)

export type ReactionsForCommentList = v.InferOutput<typeof ReactionsForCommentListSchema>

export const GetCommentReactionsOutputSchema = v.pipe(
  v.object({
    reactionsForComment: v.intersect([
      ReactionsForCommentListSchema,
      v.pipe(v.any(), v.description('An array of reactions to the specified comment.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCommentReactionsOutput' }),
)

export type GetCommentReactionsOutput = v.InferOutput<typeof GetCommentReactionsOutputSchema>

export const GetCommentReactionsInputSchema = v.pipe(
  v.object({
    commentId: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the comment for which you want to get reactions information.'),
      ),
    ]),
    reactionUserArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results. ',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCommentReactionsInput' }),
)

export type GetCommentReactionsInput = v.InferOutput<typeof GetCommentReactionsInputSchema>

export const InvalidReactionUserArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReactionUserArnException' }),
)

export type InvalidReactionUserArnException = v.InferOutput<
  typeof InvalidReactionUserArnExceptionSchema
>

export const PositionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'Position' }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const RelativeFileVersionEnumSchema = v.pipe(
  v.picklist(['BEFORE', 'AFTER']),
  v.metadata({ ref: 'RelativeFileVersionEnum' }),
)

export type RelativeFileVersionEnum = v.InferOutput<typeof RelativeFileVersionEnumSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the file being compared, including its extension and subdirectory, if any.',
            ),
          ),
        ]),
        filePosition: v.intersect([
          PositionSchema,
          v.pipe(
            v.any(),
            v.description('The position of a change in a compared file, in line number format.'),
          ),
        ]),
        relativeFileVersion: v.intersect([
          RelativeFileVersionEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'In a comparison of commits or a pull request, whether the change is in the before or after of that comparison.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
    ),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const CommentsSchema = v.pipe(v.array(CommentSchema), v.metadata({ ref: 'Comments' }))

export type Comments = v.InferOutput<typeof CommentsSchema>

export const CommentsForComparedCommitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository that contains the compared commits.'),
          ),
        ]),
        beforeCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit used to establish the before of the comparison.',
            ),
          ),
        ]),
        afterCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit used to establish the after of the comparison.',
            ),
          ),
        ]),
        beforeBlobId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full blob ID of the commit used to establish the before of the comparison.',
            ),
          ),
        ]),
        afterBlobId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full blob ID of the commit used to establish the after of the comparison.',
            ),
          ),
        ]),
        location: v.intersect([
          LocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Location information about the comment on the comparison, including the file name, line number, and whether the version of the file where the comment was made is BEFORE or AFTER.',
            ),
          ),
        ]),
        comments: v.intersect([
          CommentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of comment objects. Each comment object contains information about a comment on the comparison between commits.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about comments on the comparison between two commits.'),
  ),
  v.metadata({ ref: 'CommentsForComparedCommit' }),
)

export type CommentsForComparedCommit = v.InferOutput<typeof CommentsForComparedCommitSchema>

export const CommentsForComparedCommitDataSchema = v.pipe(
  v.array(CommentsForComparedCommitSchema),
  v.metadata({ ref: 'CommentsForComparedCommitData' }),
)

export type CommentsForComparedCommitData = v.InferOutput<
  typeof CommentsForComparedCommitDataSchema
>

export const GetCommentsForComparedCommitOutputSchema = v.pipe(
  v.partial(
    v.object({
      commentsForComparedCommitData: v.intersect([
        CommentsForComparedCommitDataSchema,
        v.pipe(v.any(), v.description('A list of comment objects on the compared commit.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCommentsForComparedCommitOutput' }),
)

export type GetCommentsForComparedCommitOutput = v.InferOutput<
  typeof GetCommentsForComparedCommitOutputSchema
>

export const GetCommentsForComparedCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to compare commits.'),
      ),
    ]),
    beforeCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'To establish the directionality of the comparison, the full commit ID of the before commit.',
          ),
        ),
      ]),
    ),
    afterCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'To establish the directionality of the comparison, the full commit ID of the after commit.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that when provided in a request, returns the next batch of the results. ',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCommentsForComparedCommitInput' }),
)

export type GetCommentsForComparedCommitInput = v.InferOutput<
  typeof GetCommentsForComparedCommitInputSchema
>

export const CommentsForPullRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pullRequestId: v.intersect([
          PullRequestIdSchema,
          v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
        ]),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository that contains the pull request.'),
          ),
        ]),
        beforeCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit that was the tip of the destination branch when the pull request was created. This commit is superceded by the after commit in the source branch when and if you merge the source branch into the destination branch.',
            ),
          ),
        ]),
        afterCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full commit ID of the commit that was the tip of the source branch at the time the comment was made. ',
            ),
          ),
        ]),
        beforeBlobId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full blob ID of the file on which you want to comment on the destination commit.',
            ),
          ),
        ]),
        afterBlobId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full blob ID of the file on which you want to comment on the source commit.',
            ),
          ),
        ]),
        location: v.intersect([
          LocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Location information about the comment on the pull request, including the file name, line number, and whether the version of the file where the comment was made is BEFORE (destination branch) or AFTER (source branch).',
            ),
          ),
        ]),
        comments: v.intersect([
          CommentsSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of comment objects. Each comment object contains information about a comment on the pull request.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about comments on a pull request.'),
  ),
  v.metadata({ ref: 'CommentsForPullRequest' }),
)

export type CommentsForPullRequest = v.InferOutput<typeof CommentsForPullRequestSchema>

export const CommentsForPullRequestDataSchema = v.pipe(
  v.array(CommentsForPullRequestSchema),
  v.metadata({ ref: 'CommentsForPullRequestData' }),
)

export type CommentsForPullRequestData = v.InferOutput<typeof CommentsForPullRequestDataSchema>

export const GetCommentsForPullRequestOutputSchema = v.pipe(
  v.partial(
    v.object({
      commentsForPullRequestData: v.intersect([
        CommentsForPullRequestDataSchema,
        v.pipe(v.any(), v.description('An array of comment objects on the pull request.')),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCommentsForPullRequestOutput' }),
)

export type GetCommentsForPullRequestOutput = v.InferOutput<
  typeof GetCommentsForPullRequestOutputSchema
>

export const GetCommentsForPullRequestInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    repositoryName: v.optional(
      v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository that contains the pull request.'),
        ),
      ]),
    ),
    beforeCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
          ),
        ),
      ]),
    ),
    afterCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCommentsForPullRequestInput' }),
)

export type GetCommentsForPullRequestInput = v.InferOutput<
  typeof GetCommentsForPullRequestInputSchema
>

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryNotAssociatedWithPullRequestException' }),
)

export type RepositoryNotAssociatedWithPullRequestException = v.InferOutput<
  typeof RepositoryNotAssociatedWithPullRequestExceptionSchema
>

export const GetCommitOutputSchema = v.pipe(
  v.pipe(
    v.object({
      commit: v.intersect([
        CommitSchema,
        v.pipe(
          v.any(),
          v.description(
            'A commit data type object that contains information about the specified commit.',
          ),
        ),
      ]),
    }),
    v.description('Represents the output of a get commit operation.'),
  ),
  v.metadata({ ref: 'GetCommitOutput' }),
)

export type GetCommitOutput = v.InferOutput<typeof GetCommitOutputSchema>

export const GetCommitInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository to which the commit was made.')),
      ]),
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The commit ID. Commit IDs are the full SHA ID of the commit.'),
        ),
      ]),
    }),
    v.description('Represents the input of a get commit operation.'),
  ),
  v.metadata({ ref: 'GetCommitInput' }),
)

export type GetCommitInput = v.InferOutput<typeof GetCommitInputSchema>

export const CommitIdDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommitIdDoesNotExistException' }),
)

export type CommitIdDoesNotExistException = v.InferOutput<
  typeof CommitIdDoesNotExistExceptionSchema
>

export const ModeSchema = v.pipe(v.string(), v.metadata({ ref: 'Mode' }))

export type Mode = v.InferOutput<typeof ModeSchema>

export const BlobMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobId: v.intersect([
          ObjectIdSchema,
          v.pipe(v.any(), v.description('The full ID of the blob.')),
        ]),
        path: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The path to the blob and associated file name, if any.')),
        ]),
        mode: v.intersect([
          ModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The file mode permissions of the blob. File mode permission codes include:</p> <ul> <li> <p> <code>100644</code> indicates read/write</p> </li> <li> <p> <code>100755</code> indicates read/write/execute</p> </li> <li> <p> <code>160000</code> indicates a submodule</p> </li> <li> <p> <code>120000</code> indicates a symlink</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a specific Git blob object.'),
  ),
  v.metadata({ ref: 'BlobMetadata' }),
)

export type BlobMetadata = v.InferOutput<typeof BlobMetadataSchema>

export const DifferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        beforeBlob: v.intersect([
          BlobMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about a <code>beforeBlob</code> data type object, including the ID, the file mode permission code, and the path.',
            ),
          ),
        ]),
        afterBlob: v.intersect([
          BlobMetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about an <code>afterBlob</code> data type object, including the ID, the file mode permission code, and the path.',
            ),
          ),
        ]),
        changeType: v.intersect([
          ChangeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether the change type of the difference is an addition (A), deletion (D), or modification (M).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a set of differences for a commit specifier.'),
  ),
  v.metadata({ ref: 'Difference' }),
)

export type Difference = v.InferOutput<typeof DifferenceSchema>

export const DifferenceListSchema = v.pipe(
  v.array(DifferenceSchema),
  v.metadata({ ref: 'DifferenceList' }),
)

export type DifferenceList = v.InferOutput<typeof DifferenceListSchema>

export const GetDifferencesOutputSchema = v.pipe(
  v.partial(
    v.object({
      differences: v.intersect([
        DifferenceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A data type object that contains information about the differences, including whether the difference is added, modified, or deleted (A, D, M).',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDifferencesOutput' }),
)

export type GetDifferencesOutput = v.InferOutput<typeof GetDifferencesOutputSchema>

export const LimitSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Limit' }))

export type Limit = v.InferOutput<typeof LimitSchema>

export const GetDifferencesInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to get differences.'),
      ),
    ]),
    beforeCommitSpecifier: v.optional(
      v.intersect([
        CommitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
          ),
        ),
      ]),
    ),
    afterCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
        ),
      ),
    ]),
    beforePath: v.optional(
      v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
          ),
        ),
      ]),
    ),
    afterPath: v.optional(
      v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        LimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDifferencesInput' }),
)

export type GetDifferencesInput = v.InferOutput<typeof GetDifferencesInputSchema>

export const PathDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PathDoesNotExistException' }),
)

export type PathDoesNotExistException = v.InferOutput<typeof PathDoesNotExistExceptionSchema>

export const ObjectSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ObjectSize' }),
)

export type ObjectSize = v.InferOutput<typeof ObjectSizeSchema>

export const GetFileOutputSchema = v.pipe(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit that contains the content returned by GetFile.',
        ),
      ),
    ]),
    blobId: v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The blob ID of the object that represents the file content.')),
    ]),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified path to the specified file. Returns the name and extension of the file.',
        ),
      ),
    ]),
    fileMode: v.intersect([
      FileModeTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The extrapolated file mode permissions of the blob. Valid values include strings such as EXECUTABLE and not numeric values.</p> <note> <p>The file mode permissions returned by this API are not the standard file mode permission values, such as 100644, but rather extrapolated values. See the supported return values.</p> </note>',
        ),
      ),
    ]),
    fileSize: v.intersect([
      ObjectSizeSchema,
      v.pipe(v.any(), v.description('The size of the contents of the file, in bytes.')),
    ]),
    fileContent: v.intersect([
      FileContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The base-64 encoded binary data object that represents the content of the file.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetFileOutput' }),
)

export type GetFileOutput = v.InferOutput<typeof GetFileOutputSchema>

export const GetFileInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository that contains the file.')),
    ]),
    commitSpecifier: v.optional(
      v.intersect([
        CommitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.',
          ),
        ),
      ]),
    ),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetFileInput' }),
)

export type GetFileInput = v.InferOutput<typeof GetFileInputSchema>

export const FolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        treeId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
            ),
          ),
        ]),
        absolutePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description('The fully qualified path of the folder in the repository.'),
          ),
        ]),
        relativePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The relative path of the specified folder from the folder where the query originated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a folder in a repository.'),
  ),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const FolderListSchema = v.pipe(v.array(FolderSchema), v.metadata({ ref: 'FolderList' }))

export type FolderList = v.InferOutput<typeof FolderListSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobId: v.intersect([
          ObjectIdSchema,
          v.pipe(v.any(), v.description('The blob ID that contains the file information.')),
        ]),
        absolutePath: v.intersect([
          PathSchema,
          v.pipe(v.any(), v.description('The fully qualified path to the file in the repository.')),
        ]),
        relativePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The relative path of the file from the folder where the query originated.',
            ),
          ),
        ]),
        fileMode: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a file in a repository.'),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileListSchema = v.pipe(v.array(FileSchema), v.metadata({ ref: 'FileList' }))

export type FileList = v.InferOutput<typeof FileListSchema>

export const SymbolicLinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blobId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description('The blob ID that contains the information about the symbolic link.'),
          ),
        ]),
        absolutePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The fully qualified path to the folder that contains the symbolic link.',
            ),
          ),
        ]),
        relativePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The relative path of the symbolic link from the folder where the query originated.',
            ),
          ),
        ]),
        fileMode: v.intersect([
          FileModeTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file mode permissions of the blob that cotains information about the symbolic link.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a symbolic link in a repository folder.'),
  ),
  v.metadata({ ref: 'SymbolicLink' }),
)

export type SymbolicLink = v.InferOutput<typeof SymbolicLinkSchema>

export const SymbolicLinkListSchema = v.pipe(
  v.array(SymbolicLinkSchema),
  v.metadata({ ref: 'SymbolicLinkList' }),
)

export type SymbolicLinkList = v.InferOutput<typeof SymbolicLinkListSchema>

export const SubModuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commitId: v.intersect([
          ObjectIdSchema,
          v.pipe(
            v.any(),
            v.description('The commit ID that contains the reference to the submodule.'),
          ),
        ]),
        absolutePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The fully qualified path to the folder that contains the reference to the submodule.',
            ),
          ),
        ]),
        relativePath: v.intersect([
          PathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The relative path of the submodule from the folder where the query originated.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a submodule reference in a repository folder.'),
  ),
  v.metadata({ ref: 'SubModule' }),
)

export type SubModule = v.InferOutput<typeof SubModuleSchema>

export const SubModuleListSchema = v.pipe(
  v.array(SubModuleSchema),
  v.metadata({ ref: 'SubModuleList' }),
)

export type SubModuleList = v.InferOutput<typeof SubModuleListSchema>

export const GetFolderOutputSchema = v.pipe(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID used as a reference for the returned version of the folder content.',
        ),
      ),
    ]),
    folderPath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description('The fully qualified path of the folder whose contents are returned.'),
      ),
    ]),
    treeId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
          ),
        ),
      ]),
    ),
    subFolders: v.optional(
      v.intersect([
        FolderListSchema,
        v.pipe(
          v.any(),
          v.description('The list of folders that exist under the specified folder, if any.'),
        ),
      ]),
    ),
    files: v.optional(
      v.intersect([
        FileListSchema,
        v.pipe(v.any(), v.description('The list of files in the specified folder, if any.')),
      ]),
    ),
    symbolicLinks: v.optional(
      v.intersect([
        SymbolicLinkListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of symbolic links to other files and folders in the specified folder, if any.',
          ),
        ),
      ]),
    ),
    subModules: v.optional(
      v.intersect([
        SubModuleListSchema,
        v.pipe(v.any(), v.description('The list of submodules in the specified folder, if any.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetFolderOutput' }),
)

export type GetFolderOutput = v.InferOutput<typeof GetFolderOutputSchema>

export const GetFolderInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(v.any(), v.description('The name of the repository.')),
    ]),
    commitSpecifier: v.optional(
      v.intersect([
        CommitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
          ),
        ),
      ]),
    ),
    folderPath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetFolderInput' }),
)

export type GetFolderInput = v.InferOutput<typeof GetFolderInputSchema>

export const FolderDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FolderDoesNotExistException' }),
)

export type FolderDoesNotExistException = v.InferOutput<typeof FolderDoesNotExistExceptionSchema>

export const GetMergeCommitOutputSchema = v.pipe(
  v.partial(
    v.object({
      sourceCommitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the source commit specifier that was used in the merge evaluation.',
          ),
        ),
      ]),
      destinationCommitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID of the destination commit specifier that was used in the merge evaluation.',
          ),
        ),
      ]),
      baseCommitId: v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The commit ID of the merge base.')),
      ]),
      mergedCommitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The commit ID for the merge commit created when the source branch was merged into the destination branch. If the fast-forward merge strategy was used, there is no merge commit.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMergeCommitOutput' }),
)

export type GetMergeCommitOutput = v.InferOutput<typeof GetMergeCommitOutputSchema>

export const GetMergeCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository that contains the merge commit about which you want to get information.',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMergeCommitInput' }),
)

export type GetMergeCommitInput = v.InferOutput<typeof GetMergeCommitInputSchema>

export const IsMergeableSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IsMergeable' }))

export type IsMergeable = v.InferOutput<typeof IsMergeableSchema>

export const ConflictMetadataListSchema = v.pipe(
  v.array(ConflictMetadataSchema),
  v.metadata({ ref: 'ConflictMetadataList' }),
)

export type ConflictMetadataList = v.InferOutput<typeof ConflictMetadataListSchema>

export const GetMergeConflictsOutputSchema = v.pipe(
  v.object({
    mergeable: v.intersect([
      IsMergeableSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether the code is mergeable by the specified merge option.',
        ),
      ),
    ]),
    destinationCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    sourceCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    baseCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(v.any(), v.description('The commit ID of the merge base.')),
      ]),
    ),
    conflictMetadataList: v.intersect([
      ConflictMetadataListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of metadata for any conflicting files. If the specified merge strategy is FAST_FORWARD_MERGE, this list is always empty.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that can be used in a request to return the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMergeConflictsOutput' }),
)

export type GetMergeConflictsOutput = v.InferOutput<typeof GetMergeConflictsOutputSchema>

export const GetMergeConflictsInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where the pull request was created.'),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    mergeOption: v.intersect([
      MergeOptionTypeEnumSchema,
      v.pipe(
        v.any(),
        v.description('The merge option or strategy you want to use to merge the code. '),
      ),
    ]),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    maxConflictFiles: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of files to include in the output.')),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMergeConflictsInput' }),
)

export type GetMergeConflictsInput = v.InferOutput<typeof GetMergeConflictsInputSchema>

export const InvalidDestinationCommitSpecifierExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDestinationCommitSpecifierException' }),
)

export type InvalidDestinationCommitSpecifierException = v.InferOutput<
  typeof InvalidDestinationCommitSpecifierExceptionSchema
>

export const InvalidSourceCommitSpecifierExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSourceCommitSpecifierException' }),
)

export type InvalidSourceCommitSpecifierException = v.InferOutput<
  typeof InvalidSourceCommitSpecifierExceptionSchema
>

export const MergeOptionsSchema = v.pipe(
  v.array(MergeOptionTypeEnumSchema),
  v.metadata({ ref: 'MergeOptions' }),
)

export type MergeOptions = v.InferOutput<typeof MergeOptionsSchema>

export const GetMergeOptionsOutputSchema = v.pipe(
  v.object({
    mergeOptions: v.intersect([
      MergeOptionsSchema,
      v.pipe(v.any(), v.description('The merge option or strategy used to merge the code.')),
    ]),
    sourceCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    destinationCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
        ),
      ),
    ]),
    baseCommitId: v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The commit ID of the merge base.')),
    ]),
  }),
  v.metadata({ ref: 'GetMergeOptionsOutput' }),
)

export type GetMergeOptionsOutput = v.InferOutput<typeof GetMergeOptionsOutputSchema>

export const GetMergeOptionsInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository that contains the commits about which you want to get merge options.',
        ),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetMergeOptionsInput' }),
)

export type GetMergeOptionsInput = v.InferOutput<typeof GetMergeOptionsInputSchema>

export const GetPullRequestOutputSchema = v.pipe(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(v.any(), v.description('Information about the specified pull request.')),
    ]),
  }),
  v.metadata({ ref: 'GetPullRequestOutput' }),
)

export type GetPullRequestOutput = v.InferOutput<typeof GetPullRequestOutputSchema>

export const GetPullRequestInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetPullRequestInput' }),
)

export type GetPullRequestInput = v.InferOutput<typeof GetPullRequestInputSchema>

export const ApprovalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        userArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the user.')),
        ]),
        approvalState: v.intersect([
          ApprovalStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The state of the approval, APPROVE or REVOKE. REVOKE states are not stored.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Returns information about a specific approval on a pull request.'),
  ),
  v.metadata({ ref: 'Approval' }),
)

export type Approval = v.InferOutput<typeof ApprovalSchema>

export const ApprovalListSchema = v.pipe(
  v.array(ApprovalSchema),
  v.metadata({ ref: 'ApprovalList' }),
)

export type ApprovalList = v.InferOutput<typeof ApprovalListSchema>

export const GetPullRequestApprovalStatesOutputSchema = v.pipe(
  v.partial(
    v.object({
      approvals: v.intersect([
        ApprovalListSchema,
        v.pipe(
          v.any(),
          v.description('Information about users who have approved the pull request.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPullRequestApprovalStatesOutput' }),
)

export type GetPullRequestApprovalStatesOutput = v.InferOutput<
  typeof GetPullRequestApprovalStatesOutputSchema
>

export const GetPullRequestApprovalStatesInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID for the pull request.')),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID for the pull request revision.')),
    ]),
  }),
  v.metadata({ ref: 'GetPullRequestApprovalStatesInput' }),
)

export type GetPullRequestApprovalStatesInput = v.InferOutput<
  typeof GetPullRequestApprovalStatesInputSchema
>

export const GetPullRequestOverrideStateOutputSchema = v.pipe(
  v.partial(
    v.object({
      overridden: v.intersect([
        OverriddenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or whether all approval rules still apply (FALSE).',
          ),
        ),
      ]),
      overrider: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPullRequestOverrideStateOutput' }),
)

export type GetPullRequestOverrideStateOutput = v.InferOutput<
  typeof GetPullRequestOverrideStateOutputSchema
>

export const GetPullRequestOverrideStateInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetPullRequestOverrideStateInput' }),
)

export type GetPullRequestOverrideStateInput = v.InferOutput<
  typeof GetPullRequestOverrideStateInputSchema
>

export const GetRepositoryOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryMetadata: v.intersect([
          RepositoryMetadataSchema,
          v.pipe(v.any(), v.description('Information about the repository.')),
        ]),
      }),
    ),
    v.description('Represents the output of a get repository operation.'),
  ),
  v.metadata({ ref: 'GetRepositoryOutput' }),
)

export type GetRepositoryOutput = v.InferOutput<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository to get information about.')),
      ]),
    }),
    v.description('Represents the input of a get repository operation.'),
  ),
  v.metadata({ ref: 'GetRepositoryInput' }),
)

export type GetRepositoryInput = v.InferOutput<typeof GetRepositoryInputSchema>

export const RepositoryTriggersConfigurationIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RepositoryTriggersConfigurationId' }),
)

export type RepositoryTriggersConfigurationId = v.InferOutput<
  typeof RepositoryTriggersConfigurationIdSchema
>

export const RepositoryTriggerNameSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RepositoryTriggerName' }),
)

export type RepositoryTriggerName = v.InferOutput<typeof RepositoryTriggerNameSchema>

export const RepositoryTriggerCustomDataSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RepositoryTriggerCustomData' }),
)

export type RepositoryTriggerCustomData = v.InferOutput<typeof RepositoryTriggerCustomDataSchema>

export const BranchNameListSchema = v.pipe(
  v.array(BranchNameSchema),
  v.metadata({ ref: 'BranchNameList' }),
)

export type BranchNameList = v.InferOutput<typeof BranchNameListSchema>

export const RepositoryTriggerEventEnumSchema = v.pipe(
  v.picklist(['all', 'updateReference', 'createReference', 'deleteReference']),
  v.metadata({ ref: 'RepositoryTriggerEventEnum' }),
)

export type RepositoryTriggerEventEnum = v.InferOutput<typeof RepositoryTriggerEventEnumSchema>

export const RepositoryTriggerEventListSchema = v.pipe(
  v.array(RepositoryTriggerEventEnumSchema),
  v.metadata({ ref: 'RepositoryTriggerEventList' }),
)

export type RepositoryTriggerEventList = v.InferOutput<typeof RepositoryTriggerEventListSchema>

export const RepositoryTriggerSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        RepositoryTriggerNameSchema,
        v.pipe(v.any(), v.description('The name of the trigger.')),
      ]),
      destinationArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in Amazon SNS).',
          ),
        ),
      ]),
      customData: v.optional(
        v.intersect([
          RepositoryTriggerCustomDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Any custom data associated with the trigger to be included in the information sent to the target of the trigger.',
            ),
          ),
        ]),
      ),
      branches: v.optional(
        v.intersect([
          BranchNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The branches to be included in the trigger configuration. If you specify an empty array, the trigger applies to all branches.</p> <note> <p>Although no content is required in the array, you must include the array itself.</p> </note>',
            ),
          ),
        ]),
      ),
      events: v.intersect([
        RepositoryTriggerEventListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The repository events that cause the trigger to run actions in another service, such as sending a notification through Amazon SNS. </p> <note> <p>The valid value "all" cannot be used with any other values.</p> </note>',
          ),
        ),
      ]),
    }),
    v.description('Information about a trigger for a repository.'),
  ),
  v.metadata({ ref: 'RepositoryTrigger' }),
)

export type RepositoryTrigger = v.InferOutput<typeof RepositoryTriggerSchema>

export const RepositoryTriggersListSchema = v.pipe(
  v.array(RepositoryTriggerSchema),
  v.metadata({ ref: 'RepositoryTriggersList' }),
)

export type RepositoryTriggersList = v.InferOutput<typeof RepositoryTriggersListSchema>

export const GetRepositoryTriggersOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configurationId: v.intersect([
          RepositoryTriggersConfigurationIdSchema,
          v.pipe(v.any(), v.description('The system-generated unique ID for the trigger.')),
        ]),
        triggers: v.intersect([
          RepositoryTriggersListSchema,
          v.pipe(
            v.any(),
            v.description('The JSON block of configuration information for each trigger.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a get repository triggers operation.'),
  ),
  v.metadata({ ref: 'GetRepositoryTriggersOutput' }),
)

export type GetRepositoryTriggersOutput = v.InferOutput<typeof GetRepositoryTriggersOutputSchema>

export const GetRepositoryTriggersInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository for which the trigger is configured.'),
        ),
      ]),
    }),
    v.description('Represents the input of a get repository triggers operation.'),
  ),
  v.metadata({ ref: 'GetRepositoryTriggersInput' }),
)

export type GetRepositoryTriggersInput = v.InferOutput<typeof GetRepositoryTriggersInputSchema>

export const ApprovalRuleTemplateNameListSchema = v.pipe(
  v.array(ApprovalRuleTemplateNameSchema),
  v.metadata({ ref: 'ApprovalRuleTemplateNameList' }),
)

export type ApprovalRuleTemplateNameList = v.InferOutput<typeof ApprovalRuleTemplateNameListSchema>

export const ListApprovalRuleTemplatesOutputSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleTemplateNames: v.intersect([
        ApprovalRuleTemplateNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The names of all the approval rule templates found in the AWS Region for your AWS account.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the next results of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApprovalRuleTemplatesOutput' }),
)

export type ListApprovalRuleTemplatesOutput = v.InferOutput<
  typeof ListApprovalRuleTemplatesOutputSchema
>

export const ListApprovalRuleTemplatesInputSchema = v.pipe(
  v.partial(
    v.object({
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApprovalRuleTemplatesInput' }),
)

export type ListApprovalRuleTemplatesInput = v.InferOutput<
  typeof ListApprovalRuleTemplatesInputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = v.pipe(
  v.partial(
    v.object({
      approvalRuleTemplateNames: v.intersect([
        ApprovalRuleTemplateNameListSchema,
        v.pipe(
          v.any(),
          v.description('The names of all approval rule templates associated with the repository.'),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the next results of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryOutput' }),
)

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput = v.InferOutput<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository for which you want to list all associated approval rule templates.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput' }),
)

export type ListAssociatedApprovalRuleTemplatesForRepositoryInput = v.InferOutput<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema
>

export const ListBranchesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        branches: v.intersect([
          BranchNameListSchema,
          v.pipe(v.any(), v.description('The list of branch names.')),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description('An enumeration token that returns the batch of the results.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a list branches operation.'),
  ),
  v.metadata({ ref: 'ListBranchesOutput' }),
)

export type ListBranchesOutput = v.InferOutput<typeof ListBranchesOutputSchema>

export const ListBranchesInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository that contains the branches.')),
      ]),
      nextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description('An enumeration token that allows the operation to batch the results.'),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of a list branches operation.'),
  ),
  v.metadata({ ref: 'ListBranchesInput' }),
)

export type ListBranchesInput = v.InferOutput<typeof ListBranchesInputSchema>

export const PullRequestIdListSchema = v.pipe(
  v.array(PullRequestIdSchema),
  v.metadata({ ref: 'PullRequestIdList' }),
)

export type PullRequestIdList = v.InferOutput<typeof PullRequestIdListSchema>

export const ListPullRequestsOutputSchema = v.pipe(
  v.object({
    pullRequestIds: v.intersect([
      PullRequestIdListSchema,
      v.pipe(v.any(), v.description('The system-generated IDs of the pull requests.')),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the next results of the operation.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPullRequestsOutput' }),
)

export type ListPullRequestsOutput = v.InferOutput<typeof ListPullRequestsOutputSchema>

export const ListPullRequestsInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository for which you want to list pull requests.'),
      ),
    ]),
    authorArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
          ),
        ),
      ]),
    ),
    pullRequestStatus: v.optional(
      v.intersect([
        PullRequestStatusEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPullRequestsInput' }),
)

export type ListPullRequestsInput = v.InferOutput<typeof ListPullRequestsInputSchema>

export const InvalidPullRequestStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPullRequestStatusException' }),
)

export type InvalidPullRequestStatusException = v.InferOutput<
  typeof InvalidPullRequestStatusExceptionSchema
>

export const InvalidAuthorArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAuthorArnException' }),
)

export type InvalidAuthorArnException = v.InferOutput<typeof InvalidAuthorArnExceptionSchema>

export const AuthorDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AuthorDoesNotExistException' }),
)

export type AuthorDoesNotExistException = v.InferOutput<typeof AuthorDoesNotExistExceptionSchema>

export const RepositoryNameIdPairSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The name associated with the repository.')),
        ]),
        repositoryId: v.intersect([
          RepositoryIdSchema,
          v.pipe(v.any(), v.description('The ID associated with the repository.')),
        ]),
      }),
    ),
    v.description('Information about a repository name and ID.'),
  ),
  v.metadata({ ref: 'RepositoryNameIdPair' }),
)

export type RepositoryNameIdPair = v.InferOutput<typeof RepositoryNameIdPairSchema>

export const RepositoryNameIdPairListSchema = v.pipe(
  v.array(RepositoryNameIdPairSchema),
  v.metadata({ ref: 'RepositoryNameIdPairList' }),
)

export type RepositoryNameIdPairList = v.InferOutput<typeof RepositoryNameIdPairListSchema>

export const ListRepositoriesOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        repositories: v.intersect([
          RepositoryNameIdPairListSchema,
          v.pipe(
            v.any(),
            v.description('Lists the repositories called by the list repositories operation.'),
          ),
        ]),
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a list repositories operation.'),
  ),
  v.metadata({ ref: 'ListRepositoriesOutput' }),
)

export type ListRepositoriesOutput = v.InferOutput<typeof ListRepositoriesOutputSchema>

export const SortByEnumSchema = v.pipe(
  v.picklist(['repositoryName', 'lastModifiedDate']),
  v.metadata({ ref: 'SortByEnum' }),
)

export type SortByEnum = v.InferOutput<typeof SortByEnumSchema>

export const OrderEnumSchema = v.pipe(
  v.picklist(['ascending', 'descending']),
  v.metadata({ ref: 'OrderEnum' }),
)

export type OrderEnum = v.InferOutput<typeof OrderEnumSchema>

export const ListRepositoriesInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
            ),
          ),
        ]),
        sortBy: v.intersect([
          SortByEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The criteria used to sort the results of a list repositories operation.',
            ),
          ),
        ]),
        order: v.intersect([
          OrderEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The order in which to sort the results of a list repositories operation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the input of a list repositories operation.'),
  ),
  v.metadata({ ref: 'ListRepositoriesInput' }),
)

export type ListRepositoriesInput = v.InferOutput<typeof ListRepositoriesInputSchema>

export const InvalidSortByExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSortByException' }),
)

export type InvalidSortByException = v.InferOutput<typeof InvalidSortByExceptionSchema>

export const InvalidOrderExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOrderException' }),
)

export type InvalidOrderException = v.InferOutput<typeof InvalidOrderExceptionSchema>

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryNames: v.intersect([
        RepositoryNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of repository names that are associated with the specified approval rule template.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the next results of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRepositoriesForApprovalRuleTemplateOutput' }),
)

export type ListRepositoriesForApprovalRuleTemplateOutput = v.InferOutput<
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema
>

export const ListRepositoriesForApprovalRuleTemplateInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the approval rule template for which you want to list repositories that are associated with that template.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A non-zero, non-negative integer used to limit the number of returned results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListRepositoriesForApprovalRuleTemplateInput' }),
)

export type ListRepositoriesForApprovalRuleTemplateInput = v.InferOutput<
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema
>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tag key and value pairs associated with the specified resource.',
          ),
        ),
      ]),
      nextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that allows the operation to batch the next results of the operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceArn' }))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enumeration token that, when provided in a request, returns the next batch of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ResourceArnRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceArnRequiredException' }),
)

export type ResourceArnRequiredException = v.InferOutput<typeof ResourceArnRequiredExceptionSchema>

export const InvalidResourceArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResourceArnException' }),
)

export type InvalidResourceArnException = v.InferOutput<typeof InvalidResourceArnExceptionSchema>

export const MergeBranchesByFastForwardOutputSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The commit ID of the merge in the destination or target branch.'),
        ),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The tree ID of the merge in the destination or target branch.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'MergeBranchesByFastForwardOutput' }),
)

export type MergeBranchesByFastForwardOutput = v.InferOutput<
  typeof MergeBranchesByFastForwardOutputSchema
>

export const MergeBranchesByFastForwardInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to merge two branches.'),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    targetBranch: v.optional(
      v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The branch where the merge is applied.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergeBranchesByFastForwardInput' }),
)

export type MergeBranchesByFastForwardInput = v.InferOutput<
  typeof MergeBranchesByFastForwardInputSchema
>

export const InvalidTargetBranchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTargetBranchException' }),
)

export type InvalidTargetBranchException = v.InferOutput<typeof InvalidTargetBranchExceptionSchema>

export const MergeBranchesBySquashOutputSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The commit ID of the merge in the destination or target branch.'),
        ),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The tree ID of the merge in the destination or target branch.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'MergeBranchesBySquashOutput' }),
)

export type MergeBranchesBySquashOutput = v.InferOutput<typeof MergeBranchesBySquashOutputSchema>

export const MergeBranchesBySquashInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to merge two branches.'),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    targetBranch: v.optional(
      v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The branch where the merge is applied. ')),
      ]),
    ),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(v.any(), v.description('The commit message for the merge.')),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    conflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergeBranchesBySquashInput' }),
)

export type MergeBranchesBySquashInput = v.InferOutput<typeof MergeBranchesBySquashInputSchema>

export const MergeBranchesByThreeWayOutputSchema = v.pipe(
  v.partial(
    v.object({
      commitId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The commit ID of the merge in the destination or target branch.'),
        ),
      ]),
      treeId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('The tree ID of the merge in the destination or target branch.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'MergeBranchesByThreeWayOutput' }),
)

export type MergeBranchesByThreeWayOutput = v.InferOutput<
  typeof MergeBranchesByThreeWayOutputSchema
>

export const MergeBranchesByThreeWayInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to merge two branches.'),
      ),
    ]),
    sourceCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    destinationCommitSpecifier: v.intersect([
      CommitNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
    ]),
    targetBranch: v.optional(
      v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The branch where the merge is applied. ')),
      ]),
    ),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('The commit message to include in the commit information for the merge.'),
        ),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    conflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergeBranchesByThreeWayInput' }),
)

export type MergeBranchesByThreeWayInput = v.InferOutput<typeof MergeBranchesByThreeWayInputSchema>

export const MergePullRequestByFastForwardOutputSchema = v.pipe(
  v.partial(
    v.object({
      pullRequest: v.intersect([
        PullRequestSchema,
        v.pipe(
          v.any(),
          v.description('Information about the specified pull request, including the merge.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'MergePullRequestByFastForwardOutput' }),
)

export type MergePullRequestByFastForwardOutput = v.InferOutput<
  typeof MergePullRequestByFastForwardOutputSchema
>

export const MergePullRequestByFastForwardInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where the pull request was created.'),
      ),
    ]),
    sourceCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergePullRequestByFastForwardInput' }),
)

export type MergePullRequestByFastForwardInput = v.InferOutput<
  typeof MergePullRequestByFastForwardInputSchema
>

export const TipOfSourceReferenceIsDifferentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TipOfSourceReferenceIsDifferentException' }),
)

export type TipOfSourceReferenceIsDifferentException = v.InferOutput<
  typeof TipOfSourceReferenceIsDifferentExceptionSchema
>

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestApprovalRulesNotSatisfiedException' }),
)

export type PullRequestApprovalRulesNotSatisfiedException = v.InferOutput<
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema
>

export const MergePullRequestBySquashOutputSchema = v.pipe(
  v.partial(v.object({ pullRequest: PullRequestSchema })),
  v.metadata({ ref: 'MergePullRequestBySquashOutput' }),
)

export type MergePullRequestBySquashOutput = v.InferOutput<
  typeof MergePullRequestBySquashOutputSchema
>

export const MergePullRequestBySquashInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where the pull request was created.'),
      ),
    ]),
    sourceCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          ),
        ),
      ]),
    ),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('The commit message to include in the commit information for the merge.'),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          ),
        ),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    conflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergePullRequestBySquashInput' }),
)

export type MergePullRequestBySquashInput = v.InferOutput<
  typeof MergePullRequestBySquashInputSchema
>

export const MergePullRequestByThreeWayOutputSchema = v.pipe(
  v.partial(v.object({ pullRequest: PullRequestSchema })),
  v.metadata({ ref: 'MergePullRequestByThreeWayOutput' }),
)

export type MergePullRequestByThreeWayOutput = v.InferOutput<
  typeof MergePullRequestByThreeWayOutputSchema
>

export const MergePullRequestByThreeWayInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where the pull request was created.'),
      ),
    ]),
    sourceCommitId: v.optional(
      v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
          ),
        ),
      ]),
    ),
    conflictDetailLevel: v.optional(
      v.intersect([
        ConflictDetailLevelTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
          ),
        ),
      ]),
    ),
    conflictResolutionStrategy: v.optional(
      v.intersect([
        ConflictResolutionStrategyTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description('The commit message to include in the commit information for the merge.'),
        ),
      ]),
    ),
    authorName: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the person merging the branches. This information is used in the commit information for the merge.',
          ),
        ),
      ]),
    ),
    keepEmptyFolders: v.optional(
      v.intersect([
        KeepEmptyFoldersSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
          ),
        ),
      ]),
    ),
    conflictResolution: v.optional(
      v.intersect([
        ConflictResolutionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'MergePullRequestByThreeWayInput' }),
)

export type MergePullRequestByThreeWayInput = v.InferOutput<
  typeof MergePullRequestByThreeWayInputSchema
>

export const OverridePullRequestApprovalRulesInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.',
        ),
      ),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.',
        ),
      ),
    ]),
    overrideStatus: v.intersect([
      OverrideStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'OverridePullRequestApprovalRulesInput' }),
)

export type OverridePullRequestApprovalRulesInput = v.InferOutput<
  typeof OverridePullRequestApprovalRulesInputSchema
>

export const InvalidOverrideStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOverrideStatusException' }),
)

export type InvalidOverrideStatusException = v.InferOutput<
  typeof InvalidOverrideStatusExceptionSchema
>

export const OverrideStatusRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OverrideStatusRequiredException' }),
)

export type OverrideStatusRequiredException = v.InferOutput<
  typeof OverrideStatusRequiredExceptionSchema
>

export const OverrideAlreadySetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OverrideAlreadySetException' }),
)

export type OverrideAlreadySetException = v.InferOutput<typeof OverrideAlreadySetExceptionSchema>

export const PostCommentForComparedCommitOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository where you posted a comment on the comparison between commits.',
          ),
        ),
      ]),
      beforeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the directionality you established, the full commit ID of the before commit.',
          ),
        ),
      ]),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the directionality you established, the full commit ID of the after commit.',
          ),
        ),
      ]),
      beforeBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('In the directionality you established, the blob ID of the before blob.'),
        ),
      ]),
      afterBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description('In the directionality you established, the blob ID of the after blob.'),
        ),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description('The location of the comment in the comparison between the two commits.'),
        ),
      ]),
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('The content of the comment you posted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PostCommentForComparedCommitOutput' }),
)

export type PostCommentForComparedCommitOutput = v.InferOutput<
  typeof PostCommentForComparedCommitOutputSchema
>

export const PostCommentForComparedCommitInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository where you want to post a comment on the comparison between commits.',
        ),
      ),
    ]),
    beforeCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.',
          ),
        ),
      ]),
    ),
    afterCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'To establish the directionality of the comparison, the full commit ID of the after commit.',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The location of the comparison where you want to comment.')),
      ]),
    ),
    content: v.intersect([
      ContentSchema,
      v.pipe(v.any(), v.description('The content of the comment you want to make.')),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PostCommentForComparedCommitInput' }),
)

export type PostCommentForComparedCommitInput = v.InferOutput<
  typeof PostCommentForComparedCommitInputSchema
>

export const CommentContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentContentRequiredException' }),
)

export type CommentContentRequiredException = v.InferOutput<
  typeof CommentContentRequiredExceptionSchema
>

export const CommentContentSizeLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentContentSizeLimitExceededException' }),
)

export type CommentContentSizeLimitExceededException = v.InferOutput<
  typeof CommentContentSizeLimitExceededExceptionSchema
>

export const InvalidFileLocationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidFileLocationException' }),
)

export type InvalidFileLocationException = v.InferOutput<typeof InvalidFileLocationExceptionSchema>

export const InvalidRelativeFileVersionEnumExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRelativeFileVersionEnumException' }),
)

export type InvalidRelativeFileVersionEnumException = v.InferOutput<
  typeof InvalidRelativeFileVersionEnumExceptionSchema
>

export const InvalidFilePositionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidFilePositionException' }),
)

export type InvalidFilePositionException = v.InferOutput<typeof InvalidFilePositionExceptionSchema>

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BeforeCommitIdAndAfterCommitIdAreSameException' }),
)

export type BeforeCommitIdAndAfterCommitIdAreSameException = v.InferOutput<
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema
>

export const PostCommentForPullRequestOutputSchema = v.pipe(
  v.partial(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where you posted a comment on a pull request.'),
        ),
      ]),
      pullRequestId: v.intersect([
        PullRequestIdSchema,
        v.pipe(v.any(), v.description('The system-generated ID of the pull request. ')),
      ]),
      beforeCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the source branch used to create the pull request, or in the case of an updated pull request, the full commit ID of the commit used to update the pull request.',
          ),
        ),
      ]),
      afterCommitId: v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full commit ID of the commit in the destination branch where the pull request is merged.',
          ),
        ),
      ]),
      beforeBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the directionality of the pull request, the blob ID of the before blob.',
          ),
        ),
      ]),
      afterBlobId: v.intersect([
        ObjectIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'In the directionality of the pull request, the blob ID of the after blob.',
          ),
        ),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(v.any(), v.description('The location of the change where you posted your comment.')),
      ]),
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('The content of the comment you posted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PostCommentForPullRequestOutput' }),
)

export type PostCommentForPullRequestOutput = v.InferOutput<
  typeof PostCommentForPullRequestOutputSchema
>

export const PostCommentForPullRequestInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the repository where you want to post a comment on a pull request.',
        ),
      ),
    ]),
    beforeCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
        ),
      ),
    ]),
    afterCommitId: v.intersect([
      CommitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.',
        ),
      ),
    ]),
    location: v.optional(
      v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.',
          ),
        ),
      ]),
    ),
    content: v.intersect([
      ContentSchema,
      v.pipe(v.any(), v.description('The content of your comment on the change.')),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PostCommentForPullRequestInput' }),
)

export type PostCommentForPullRequestInput = v.InferOutput<
  typeof PostCommentForPullRequestInputSchema
>

export const PostCommentReplyOutputSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('Information about the reply to a comment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'PostCommentReplyOutput' }),
)

export type PostCommentReplyOutput = v.InferOutput<typeof PostCommentReplyOutputSchema>

export const PostCommentReplyInputSchema = v.pipe(
  v.object({
    inReplyTo: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
          ),
        ),
      ]),
    ),
    content: v.intersect([
      ContentSchema,
      v.pipe(v.any(), v.description('The contents of your reply to a comment.')),
    ]),
  }),
  v.metadata({ ref: 'PostCommentReplyInput' }),
)

export type PostCommentReplyInput = v.InferOutput<typeof PostCommentReplyInputSchema>

export const PutCommentReactionInputSchema = v.pipe(
  v.object({
    commentId: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the comment to which you want to add or update a reaction.'),
      ),
    ]),
    reactionValue: v.intersect([
      ReactionValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table">AWS CodeCommit User Guide</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutCommentReactionInput' }),
)

export type PutCommentReactionInput = v.InferOutput<typeof PutCommentReactionInputSchema>

export const InvalidReactionValueExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidReactionValueException' }),
)

export type InvalidReactionValueException = v.InferOutput<
  typeof InvalidReactionValueExceptionSchema
>

export const ReactionValueRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReactionValueRequiredException' }),
)

export type ReactionValueRequiredException = v.InferOutput<
  typeof ReactionValueRequiredExceptionSchema
>

export const ReactionLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ReactionLimitExceededException' }),
)

export type ReactionLimitExceededException = v.InferOutput<
  typeof ReactionLimitExceededExceptionSchema
>

export const PutFileOutputSchema = v.pipe(
  v.object({
    commitId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description('The full SHA ID of the commit that contains this file change.'),
      ),
    ]),
    blobId: v.intersect([
      ObjectIdSchema,
      v.pipe(v.any(), v.description('The ID of the blob, which is its SHA-1 pointer.')),
    ]),
    treeId: v.intersect([
      ObjectIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The full SHA-1 pointer of the tree information for the commit that contains this file change.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutFileOutput' }),
)

export type PutFileOutput = v.InferOutput<typeof PutFileOutputSchema>

export const PutFileInputSchema = v.pipe(
  v.object({
    repositoryName: v.intersect([
      RepositoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the repository where you want to add or update the file.'),
      ),
    ]),
    branchName: v.intersect([
      BranchNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.',
        ),
      ),
    ]),
    fileContent: v.intersect([
      FileContentSchema,
      v.pipe(v.any(), v.description('The content of the file, in binary object format. ')),
    ]),
    filePath: v.intersect([
      PathSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>',
        ),
      ),
    ]),
    fileMode: v.optional(
      v.intersect([
        FileModeTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file mode permissions of the blob. Valid file mode permissions are listed here.',
          ),
        ),
      ]),
    ),
    parentCommitId: v.optional(
      v.intersect([
        CommitIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>',
          ),
        ),
      ]),
    ),
    commitMessage: v.optional(
      v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.',
          ),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.',
          ),
        ),
      ]),
    ),
    email: v.optional(
      v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description('An email address for the person adding or updating the file.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutFileInput' }),
)

export type PutFileInput = v.InferOutput<typeof PutFileInputSchema>

export const FileContentRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FileContentRequiredException' }),
)

export type FileContentRequiredException = v.InferOutput<typeof FileContentRequiredExceptionSchema>

export const SameFileContentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SameFileContentException' }),
)

export type SameFileContentException = v.InferOutput<typeof SameFileContentExceptionSchema>

export const PutRepositoryTriggersOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configurationId: v.intersect([
          RepositoryTriggersConfigurationIdSchema,
          v.pipe(
            v.any(),
            v.description('The system-generated unique ID for the create or update operation.'),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a put repository triggers operation.'),
  ),
  v.metadata({ ref: 'PutRepositoryTriggersOutput' }),
)

export type PutRepositoryTriggersOutput = v.InferOutput<typeof PutRepositoryTriggersOutputSchema>

export const PutRepositoryTriggersInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository where you want to create or update the trigger.',
          ),
        ),
      ]),
      triggers: v.intersect([
        RepositoryTriggersListSchema,
        v.pipe(
          v.any(),
          v.description('The JSON block of configuration information for each trigger.'),
        ),
      ]),
    }),
    v.description('Represents the input of a put repository triggers operation.'),
  ),
  v.metadata({ ref: 'PutRepositoryTriggersInput' }),
)

export type PutRepositoryTriggersInput = v.InferOutput<typeof PutRepositoryTriggersInputSchema>

export const RepositoryTriggersListRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryTriggersListRequiredException' }),
)

export type RepositoryTriggersListRequiredException = v.InferOutput<
  typeof RepositoryTriggersListRequiredExceptionSchema
>

export const MaximumRepositoryTriggersExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumRepositoryTriggersExceededException' }),
)

export type MaximumRepositoryTriggersExceededException = v.InferOutput<
  typeof MaximumRepositoryTriggersExceededExceptionSchema
>

export const InvalidRepositoryTriggerNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerNameException' }),
)

export type InvalidRepositoryTriggerNameException = v.InferOutput<
  typeof InvalidRepositoryTriggerNameExceptionSchema
>

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerDestinationArnException' }),
)

export type InvalidRepositoryTriggerDestinationArnException = v.InferOutput<
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema
>

export const InvalidRepositoryTriggerRegionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerRegionException' }),
)

export type InvalidRepositoryTriggerRegionException = v.InferOutput<
  typeof InvalidRepositoryTriggerRegionExceptionSchema
>

export const InvalidRepositoryTriggerCustomDataExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerCustomDataException' }),
)

export type InvalidRepositoryTriggerCustomDataException = v.InferOutput<
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema
>

export const MaximumBranchesExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumBranchesExceededException' }),
)

export type MaximumBranchesExceededException = v.InferOutput<
  typeof MaximumBranchesExceededExceptionSchema
>

export const InvalidRepositoryTriggerBranchNameExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerBranchNameException' }),
)

export type InvalidRepositoryTriggerBranchNameException = v.InferOutput<
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema
>

export const InvalidRepositoryTriggerEventsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRepositoryTriggerEventsException' }),
)

export type InvalidRepositoryTriggerEventsException = v.InferOutput<
  typeof InvalidRepositoryTriggerEventsExceptionSchema
>

export const RepositoryTriggerNameRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryTriggerNameRequiredException' }),
)

export type RepositoryTriggerNameRequiredException = v.InferOutput<
  typeof RepositoryTriggerNameRequiredExceptionSchema
>

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryTriggerDestinationArnRequiredException' }),
)

export type RepositoryTriggerDestinationArnRequiredException = v.InferOutput<
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema
>

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryTriggerBranchNameListRequiredException' }),
)

export type RepositoryTriggerBranchNameListRequiredException = v.InferOutput<
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema
>

export const RepositoryTriggerEventsListRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RepositoryTriggerEventsListRequiredException' }),
)

export type RepositoryTriggerEventsListRequiredException = v.InferOutput<
  typeof RepositoryTriggerEventsListRequiredExceptionSchema
>

export const TagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('The key-value pair to use when tagging this repository.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const TagsMapRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagsMapRequiredException' }),
)

export type TagsMapRequiredException = v.InferOutput<typeof TagsMapRequiredExceptionSchema>

export const RepositoryTriggerNameListSchema = v.pipe(
  v.array(RepositoryTriggerNameSchema),
  v.metadata({ ref: 'RepositoryTriggerNameList' }),
)

export type RepositoryTriggerNameList = v.InferOutput<typeof RepositoryTriggerNameListSchema>

export const RepositoryTriggerExecutionFailureMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RepositoryTriggerExecutionFailureMessage' }),
)

export type RepositoryTriggerExecutionFailureMessage = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureMessageSchema
>

export const RepositoryTriggerExecutionFailureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trigger: v.intersect([
          RepositoryTriggerNameSchema,
          v.pipe(v.any(), v.description('The name of the trigger that did not run.')),
        ]),
        failureMessage: v.intersect([
          RepositoryTriggerExecutionFailureMessageSchema,
          v.pipe(v.any(), v.description('Message information about the trigger that did not run.')),
        ]),
      }),
    ),
    v.description('A trigger failed to run.'),
  ),
  v.metadata({ ref: 'RepositoryTriggerExecutionFailure' }),
)

export type RepositoryTriggerExecutionFailure = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureSchema
>

export const RepositoryTriggerExecutionFailureListSchema = v.pipe(
  v.array(RepositoryTriggerExecutionFailureSchema),
  v.metadata({ ref: 'RepositoryTriggerExecutionFailureList' }),
)

export type RepositoryTriggerExecutionFailureList = v.InferOutput<
  typeof RepositoryTriggerExecutionFailureListSchema
>

export const TestRepositoryTriggersOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        successfulExecutions: v.intersect([
          RepositoryTriggerNameListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of triggers that were successfully tested. This list provides the names of the triggers that were successfully tested, separated by commas.',
            ),
          ),
        ]),
        failedExecutions: v.intersect([
          RepositoryTriggerExecutionFailureListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of triggers that were not tested. This list provides the names of the triggers that could not be tested, separated by commas.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Represents the output of a test repository triggers operation.'),
  ),
  v.metadata({ ref: 'TestRepositoryTriggersOutput' }),
)

export type TestRepositoryTriggersOutput = v.InferOutput<typeof TestRepositoryTriggersOutputSchema>

export const TestRepositoryTriggersInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository in which to test the triggers.')),
      ]),
      triggers: v.intersect([
        RepositoryTriggersListSchema,
        v.pipe(v.any(), v.description('The list of triggers to test.')),
      ]),
    }),
    v.description('Represents the input of a test repository triggers operation.'),
  ),
  v.metadata({ ref: 'TestRepositoryTriggersInput' }),
)

export type TestRepositoryTriggersInput = v.InferOutput<typeof TestRepositoryTriggersInputSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeysListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeysList' }))

export type TagKeysList = v.InferOutput<typeof TagKeysListSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource to which you want to remove tags.',
        ),
      ),
    ]),
    tagKeys: v.intersect([
      TagKeysListSchema,
      v.pipe(
        v.any(),
        v.description('The tag key for each tag that you want to remove from the resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const TagKeysListRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagKeysListRequiredException' }),
)

export type TagKeysListRequiredException = v.InferOutput<typeof TagKeysListRequiredExceptionSchema>

export const InvalidTagKeysListExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTagKeysListException' }),
)

export type InvalidTagKeysListException = v.InferOutput<typeof InvalidTagKeysListExceptionSchema>

export const UpdateApprovalRuleTemplateContentOutputSchema = v.pipe(
  v.object({ approvalRuleTemplate: ApprovalRuleTemplateSchema }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateContentOutput' }),
)

export type UpdateApprovalRuleTemplateContentOutput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateContentOutputSchema
>

export const UpdateApprovalRuleTemplateContentInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the approval rule template where you want to update the content of the rule. ',
        ),
      ),
    ]),
    newRuleContent: v.intersect([
      ApprovalRuleTemplateContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.',
        ),
      ),
    ]),
    existingRuleContentSha256: v.optional(
      v.intersect([
        RuleContentSha256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateContentInput' }),
)

export type UpdateApprovalRuleTemplateContentInput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateContentInputSchema
>

export const InvalidRuleContentSha256ExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRuleContentSha256Exception' }),
)

export type InvalidRuleContentSha256Exception = v.InferOutput<
  typeof InvalidRuleContentSha256ExceptionSchema
>

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = v.pipe(
  v.object({
    approvalRuleTemplate: v.intersect([
      ApprovalRuleTemplateSchema,
      v.pipe(
        v.any(),
        v.description('The structure and content of the updated approval rule template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateDescriptionOutput' }),
)

export type UpdateApprovalRuleTemplateDescriptionOutput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema
>

export const UpdateApprovalRuleTemplateDescriptionInputSchema = v.pipe(
  v.object({
    approvalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the template for which you want to update the description.'),
      ),
    ]),
    approvalRuleTemplateDescription: v.intersect([
      ApprovalRuleTemplateDescriptionSchema,
      v.pipe(v.any(), v.description('The updated description of the approval rule template.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateDescriptionInput' }),
)

export type UpdateApprovalRuleTemplateDescriptionInput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema
>

export const UpdateApprovalRuleTemplateNameOutputSchema = v.pipe(
  v.object({
    approvalRuleTemplate: v.intersect([
      ApprovalRuleTemplateSchema,
      v.pipe(
        v.any(),
        v.description('The structure and content of the updated approval rule template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateNameOutput' }),
)

export type UpdateApprovalRuleTemplateNameOutput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateNameOutputSchema
>

export const UpdateApprovalRuleTemplateNameInputSchema = v.pipe(
  v.object({
    oldApprovalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(v.any(), v.description('The current name of the approval rule template.')),
    ]),
    newApprovalRuleTemplateName: v.intersect([
      ApprovalRuleTemplateNameSchema,
      v.pipe(
        v.any(),
        v.description('The new name you want to apply to the approval rule template.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateApprovalRuleTemplateNameInput' }),
)

export type UpdateApprovalRuleTemplateNameInput = v.InferOutput<
  typeof UpdateApprovalRuleTemplateNameInputSchema
>

export const UpdateCommentOutputSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.intersect([
        CommentSchema,
        v.pipe(v.any(), v.description('Information about the updated comment.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCommentOutput' }),
)

export type UpdateCommentOutput = v.InferOutput<typeof UpdateCommentOutputSchema>

export const UpdateCommentInputSchema = v.pipe(
  v.object({
    commentId: v.intersect([
      CommentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
        ),
      ),
    ]),
    content: v.intersect([
      ContentSchema,
      v.pipe(
        v.any(),
        v.description('The updated content to replace the existing content of the comment.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateCommentInput' }),
)

export type UpdateCommentInput = v.InferOutput<typeof UpdateCommentInputSchema>

export const CommentNotCreatedByCallerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CommentNotCreatedByCallerException' }),
)

export type CommentNotCreatedByCallerException = v.InferOutput<
  typeof CommentNotCreatedByCallerExceptionSchema
>

export const UpdateDefaultBranchInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository to set or change the default branch for.'),
        ),
      ]),
      defaultBranchName: v.intersect([
        BranchNameSchema,
        v.pipe(v.any(), v.description('The name of the branch to set as the default.')),
      ]),
    }),
    v.description('Represents the input of an update default branch operation.'),
  ),
  v.metadata({ ref: 'UpdateDefaultBranchInput' }),
)

export type UpdateDefaultBranchInput = v.InferOutput<typeof UpdateDefaultBranchInputSchema>

export const UpdatePullRequestApprovalRuleContentOutputSchema = v.pipe(
  v.object({
    approvalRule: v.intersect([
      ApprovalRuleSchema,
      v.pipe(v.any(), v.description('Information about the updated approval rule.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestApprovalRuleContentOutput' }),
)

export type UpdatePullRequestApprovalRuleContentOutput = v.InferOutput<
  typeof UpdatePullRequestApprovalRuleContentOutputSchema
>

export const UpdatePullRequestApprovalRuleContentInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
    ]),
    approvalRuleName: v.intersect([
      ApprovalRuleNameSchema,
      v.pipe(v.any(), v.description('The name of the approval rule you want to update.')),
    ]),
    existingRuleContentSha256: v.optional(
      v.intersect([
        RuleContentSha256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
          ),
        ),
      ]),
    ),
    newRuleContent: v.intersect([
      ApprovalRuleContentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestApprovalRuleContentInput' }),
)

export type UpdatePullRequestApprovalRuleContentInput = v.InferOutput<
  typeof UpdatePullRequestApprovalRuleContentInputSchema
>

export const ApprovalRuleDoesNotExistExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalRuleDoesNotExistException' }),
)

export type ApprovalRuleDoesNotExistException = v.InferOutput<
  typeof ApprovalRuleDoesNotExistExceptionSchema
>

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CannotModifyApprovalRuleFromTemplateException' }),
)

export type CannotModifyApprovalRuleFromTemplateException = v.InferOutput<
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema
>

export const UpdatePullRequestApprovalStateInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID of the pull request.')),
    ]),
    revisionId: v.intersect([
      RevisionIdSchema,
      v.pipe(v.any(), v.description('The system-generated ID of the revision.')),
    ]),
    approvalState: v.intersect([
      ApprovalStateSchema,
      v.pipe(
        v.any(),
        v.description('The approval state to associate with the user on the pull request.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestApprovalStateInput' }),
)

export type UpdatePullRequestApprovalStateInput = v.InferOutput<
  typeof UpdatePullRequestApprovalStateInputSchema
>

export const InvalidApprovalStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApprovalStateException' }),
)

export type InvalidApprovalStateException = v.InferOutput<
  typeof InvalidApprovalStateExceptionSchema
>

export const ApprovalStateRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ApprovalStateRequiredException' }),
)

export type ApprovalStateRequiredException = v.InferOutput<
  typeof ApprovalStateRequiredExceptionSchema
>

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestCannotBeApprovedByAuthorException' }),
)

export type PullRequestCannotBeApprovedByAuthorException = v.InferOutput<
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema
>

export const MaximumNumberOfApprovalsExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaximumNumberOfApprovalsExceededException' }),
)

export type MaximumNumberOfApprovalsExceededException = v.InferOutput<
  typeof MaximumNumberOfApprovalsExceededExceptionSchema
>

export const UpdatePullRequestDescriptionOutputSchema = v.pipe(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(v.any(), v.description('Information about the updated pull request.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestDescriptionOutput' }),
)

export type UpdatePullRequestDescriptionOutput = v.InferOutput<
  typeof UpdatePullRequestDescriptionOutputSchema
>

export const UpdatePullRequestDescriptionInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    description: v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated content of the description for the pull request. This content replaces the existing description.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestDescriptionInput' }),
)

export type UpdatePullRequestDescriptionInput = v.InferOutput<
  typeof UpdatePullRequestDescriptionInputSchema
>

export const UpdatePullRequestStatusOutputSchema = v.pipe(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(v.any(), v.description('Information about the pull request.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestStatusOutput' }),
)

export type UpdatePullRequestStatusOutput = v.InferOutput<
  typeof UpdatePullRequestStatusOutputSchema
>

export const UpdatePullRequestStatusInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    pullRequestStatus: v.intersect([
      PullRequestStatusEnumSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestStatusInput' }),
)

export type UpdatePullRequestStatusInput = v.InferOutput<typeof UpdatePullRequestStatusInputSchema>

export const InvalidPullRequestStatusUpdateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPullRequestStatusUpdateException' }),
)

export type InvalidPullRequestStatusUpdateException = v.InferOutput<
  typeof InvalidPullRequestStatusUpdateExceptionSchema
>

export const PullRequestStatusRequiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PullRequestStatusRequiredException' }),
)

export type PullRequestStatusRequiredException = v.InferOutput<
  typeof PullRequestStatusRequiredExceptionSchema
>

export const UpdatePullRequestTitleOutputSchema = v.pipe(
  v.object({
    pullRequest: v.intersect([
      PullRequestSchema,
      v.pipe(v.any(), v.description('Information about the updated pull request.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestTitleOutput' }),
)

export type UpdatePullRequestTitleOutput = v.InferOutput<typeof UpdatePullRequestTitleOutputSchema>

export const UpdatePullRequestTitleInputSchema = v.pipe(
  v.object({
    pullRequestId: v.intersect([
      PullRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
        ),
      ),
    ]),
    title: v.intersect([
      TitleSchema,
      v.pipe(
        v.any(),
        v.description('The updated title of the pull request. This replaces the existing title.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdatePullRequestTitleInput' }),
)

export type UpdatePullRequestTitleInput = v.InferOutput<typeof UpdatePullRequestTitleInputSchema>

export const UpdateRepositoryDescriptionInputSchema = v.pipe(
  v.pipe(
    v.object({
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository to set or change the comment or description for.',
          ),
        ),
      ]),
      repositoryDescription: v.optional(
        v.intersect([
          RepositoryDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Represents the input of an update repository description operation.'),
  ),
  v.metadata({ ref: 'UpdateRepositoryDescriptionInput' }),
)

export type UpdateRepositoryDescriptionInput = v.InferOutput<
  typeof UpdateRepositoryDescriptionInputSchema
>

export const UpdateRepositoryNameInputSchema = v.pipe(
  v.pipe(
    v.object({
      oldName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The current name of the repository.')),
      ]),
      newName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The new name for the repository.')),
      ]),
    }),
    v.description('Represents the input of an update repository description operation.'),
  ),
  v.metadata({ ref: 'UpdateRepositoryNameInput' }),
)

export type UpdateRepositoryNameInput = v.InferOutput<typeof UpdateRepositoryNameInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
