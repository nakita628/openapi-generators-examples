import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApprovalRuleTemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ApprovalRuleTemplateName' })

export type ApprovalRuleTemplateName = typeof ApprovalRuleTemplateNameSchema.infer

export const RepositoryNameSchema = type('string')
  .and(/[\w\.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'RepositoryName' })

export type RepositoryName = typeof RepositoryNameSchema.infer

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The name for the approval rule template. '),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that you want to associate with the template.',
    ),
  ),
}).configure({ ref: 'AssociateApprovalRuleTemplateWithRepositoryInput' })

export type AssociateApprovalRuleTemplateWithRepositoryInput =
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema.infer

export const ApprovalRuleTemplateNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleTemplateNameRequiredException',
})

export type ApprovalRuleTemplateNameRequiredException =
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema.infer

export const InvalidApprovalRuleTemplateNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalRuleTemplateNameException',
})

export type InvalidApprovalRuleTemplateNameException =
  typeof InvalidApprovalRuleTemplateNameExceptionSchema.infer

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleTemplateDoesNotExistException',
})

export type ApprovalRuleTemplateDoesNotExistException =
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema.infer

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = type(
  'unknown',
).configure({ ref: 'MaximumRuleTemplatesAssociatedWithRepositoryException' })

export type MaximumRuleTemplatesAssociatedWithRepositoryException =
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema.infer

export const RepositoryNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNameRequiredException',
})

export type RepositoryNameRequiredException = typeof RepositoryNameRequiredExceptionSchema.infer

export const InvalidRepositoryNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryNameException',
})

export type InvalidRepositoryNameException = typeof InvalidRepositoryNameExceptionSchema.infer

export const RepositoryDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'RepositoryDoesNotExistException',
})

export type RepositoryDoesNotExistException = typeof RepositoryDoesNotExistExceptionSchema.infer

export const EncryptionIntegrityChecksFailedExceptionSchema = type('unknown').configure({
  ref: 'EncryptionIntegrityChecksFailedException',
})

export type EncryptionIntegrityChecksFailedException =
  typeof EncryptionIntegrityChecksFailedExceptionSchema.infer

export const EncryptionKeyAccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'EncryptionKeyAccessDeniedException',
})

export type EncryptionKeyAccessDeniedException =
  typeof EncryptionKeyAccessDeniedExceptionSchema.infer

export const EncryptionKeyDisabledExceptionSchema = type('unknown').configure({
  ref: 'EncryptionKeyDisabledException',
})

export type EncryptionKeyDisabledException = typeof EncryptionKeyDisabledExceptionSchema.infer

export const EncryptionKeyNotFoundExceptionSchema = type('unknown').configure({
  ref: 'EncryptionKeyNotFoundException',
})

export type EncryptionKeyNotFoundException = typeof EncryptionKeyNotFoundExceptionSchema.infer

export const EncryptionKeyUnavailableExceptionSchema = type('unknown').configure({
  ref: 'EncryptionKeyUnavailableException',
})

export type EncryptionKeyUnavailableException = typeof EncryptionKeyUnavailableExceptionSchema.infer

export const RepositoryNameListSchema = type(RepositoryNameSchema)
  .array()
  .configure({ ref: 'RepositoryNameList' })

export type RepositoryNameList = typeof RepositoryNameListSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the association was not made.'),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'An error code that specifies whether the repository name was not valid or not found.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'An error message that provides details about why the repository name was not found or not valid.',
    ),
  ),
})
  .describe(
    'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  )
  .configure({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesError' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema.infer

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = type(
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
)
  .array()
  .configure({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema.infer

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = type({
  associatedRepositoryNames: type(RepositoryNameListSchema).and(
    type('unknown').describe(
      'A list of names of the repositories that have been associated with the template.',
    ),
  ),
  errors: type(BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema).and(
    type('unknown').describe(
      'A list of any errors that might have occurred while attempting to create the association between the template and the repositories.',
    ),
  ),
}).configure({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesOutput' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema.infer

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template you want to associate with one or more repositories.',
    ),
  ),
  repositoryNames: type(RepositoryNameListSchema).and(
    type('unknown').describe(
      '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
    ),
  ),
}).configure({ ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput' })

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput =
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema.infer

export const RepositoryNamesRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNamesRequiredException',
})

export type RepositoryNamesRequiredException = typeof RepositoryNamesRequiredExceptionSchema.infer

export const MaximumRepositoryNamesExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumRepositoryNamesExceededException',
})

export type MaximumRepositoryNamesExceededException =
  typeof MaximumRepositoryNamesExceededExceptionSchema.infer

export const PathSchema = type('string').configure({ ref: 'Path' })

export type Path = typeof PathSchema.infer

export const FileSizeSchema = type('number.integer').configure({ ref: 'FileSize' })

export type FileSize = typeof FileSizeSchema.infer

export const FileSizesSchema = type({
  'source?': type(FileSizeSchema).and(
    type('unknown').describe('The size of a file in the source of a merge or pull request.'),
  ),
  'destination?': type(FileSizeSchema).and(
    type('unknown').describe('The size of a file in the destination of a merge or pull request.'),
  ),
  'base?': type(FileSizeSchema).and(
    type('unknown').describe('The size of a file in the base of a merge or pull request.'),
  ),
})
  .describe('Information about the size of files in a merge or pull request.')
  .configure({ ref: 'FileSizes' })

export type FileSizes = typeof FileSizesSchema.infer

export const FileModeTypeEnumSchema = type("'EXECUTABLE' | 'NORMAL' | 'SYMLINK'").configure({
  ref: 'FileModeTypeEnum',
})

export type FileModeTypeEnum = typeof FileModeTypeEnumSchema.infer

export const FileModesSchema = type({
  'source?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe('The file mode of a file in the source of a merge or pull request.'),
  ),
  'destination?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The file mode of a file in the destination of a merge or pull request.',
    ),
  ),
  'base?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe('The file mode of a file in the base of a merge or pull request.'),
  ),
})
  .describe('Information about file modes in a merge or pull request.')
  .configure({ ref: 'FileModes' })

export type FileModes = typeof FileModesSchema.infer

export const ObjectTypeEnumSchema = type(
  "'FILE' | 'DIRECTORY' | 'GIT_LINK' | 'SYMBOLIC_LINK'",
).configure({ ref: 'ObjectTypeEnum' })

export type ObjectTypeEnum = typeof ObjectTypeEnumSchema.infer

export const ObjectTypesSchema = type({
  'source?': type(ObjectTypeEnumSchema).and(
    type('unknown').describe('The type of the object in the source branch.'),
  ),
  'destination?': type(ObjectTypeEnumSchema).and(
    type('unknown').describe('The type of the object in the destination branch.'),
  ),
  'base?': type(ObjectTypeEnumSchema).and(
    type('unknown').describe('The type of the object in the base commit of the merge.'),
  ),
})
  .describe('Information about the type of an object in a merge operation.')
  .configure({ ref: 'ObjectTypes' })

export type ObjectTypes = typeof ObjectTypesSchema.infer

export const NumberOfConflictsSchema = type('number.integer').configure({
  ref: 'NumberOfConflicts',
})

export type NumberOfConflicts = typeof NumberOfConflictsSchema.infer

export const CapitalBooleanSchema = type('boolean').configure({ ref: 'CapitalBoolean' })

export type CapitalBoolean = typeof CapitalBooleanSchema.infer

export const IsBinaryFileSchema = type({
  'source?': type(CapitalBooleanSchema).and(
    type('unknown').describe(
      'The binary or non-binary status of file in the source of a merge or pull request.',
    ),
  ),
  'destination?': type(CapitalBooleanSchema).and(
    type('unknown').describe(
      'The binary or non-binary status of a file in the destination of a merge or pull request.',
    ),
  ),
  'base?': type(CapitalBooleanSchema).and(
    type('unknown').describe(
      'The binary or non-binary status of a file in the base of a merge or pull request.',
    ),
  ),
})
  .describe(
    'Information about whether a file is binary or textual in a merge or pull request operation.',
  )
  .configure({ ref: 'IsBinaryFile' })

export type IsBinaryFile = typeof IsBinaryFileSchema.infer

export const IsContentConflictSchema = type('boolean').configure({ ref: 'IsContentConflict' })

export type IsContentConflict = typeof IsContentConflictSchema.infer

export const IsFileModeConflictSchema = type('boolean').configure({ ref: 'IsFileModeConflict' })

export type IsFileModeConflict = typeof IsFileModeConflictSchema.infer

export const IsObjectTypeConflictSchema = type('boolean').configure({ ref: 'IsObjectTypeConflict' })

export type IsObjectTypeConflict = typeof IsObjectTypeConflictSchema.infer

export const ChangeTypeEnumSchema = type("'A' | 'M' | 'D'").configure({ ref: 'ChangeTypeEnum' })

export type ChangeTypeEnum = typeof ChangeTypeEnumSchema.infer

export const MergeOperationsSchema = type({
  'source?': type(ChangeTypeEnumSchema).and(
    type('unknown').describe(
      'The operation (add, modify, or delete) on a file in the source of a merge or pull request.',
    ),
  ),
  'destination?': type(ChangeTypeEnumSchema).and(
    type('unknown').describe(
      'The operation on a file in the destination of a merge or pull request.',
    ),
  ),
})
  .describe('Information about the file operation conflicts in a merge operation.')
  .configure({ ref: 'MergeOperations' })

export type MergeOperations = typeof MergeOperationsSchema.infer

export const ConflictMetadataSchema = type({
  'filePath?': type(PathSchema).and(
    type('unknown').describe('The path of the file that contains conflicts.'),
  ),
  'fileSizes?': type(FileSizesSchema).and(
    type('unknown').describe(
      'The file sizes of the file in the source, destination, and base of the merge.',
    ),
  ),
  'fileModes?': type(FileModesSchema).and(
    type('unknown').describe(
      'The file modes of the file in the source, destination, and base of the merge.',
    ),
  ),
  'objectTypes?': type(ObjectTypesSchema).and(
    type('unknown').describe('Information about any object type conflicts in a merge operation.'),
  ),
  'numberOfConflicts?': type(NumberOfConflictsSchema).and(
    type('unknown').describe(
      'The number of conflicts, including both hunk conflicts and metadata conflicts.',
    ),
  ),
  'isBinaryFile?': type(IsBinaryFileSchema).and(
    type('unknown').describe(
      'A boolean value (true or false) indicating whether the file is binary or textual in the source, destination, and base of the merge.',
    ),
  ),
  'contentConflict?': type(IsContentConflictSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether there are conflicts in the content of a file.',
    ),
  ),
  'fileModeConflict?': type(IsFileModeConflictSchema).and(
    type('unknown').describe(
      'A boolean value indicating whether there are conflicts in the file mode of a file.',
    ),
  ),
  'objectTypeConflict?': type(IsObjectTypeConflictSchema).and(
    type('unknown').describe(
      'A boolean value (true or false) indicating whether there are conflicts between the branches in the object type of a file, folder, or submodule.',
    ),
  ),
  'mergeOperations?': type(MergeOperationsSchema).and(
    type('unknown').describe(
      'Whether an add, modify, or delete operation caused the conflict between the source and destination of the merge.',
    ),
  ),
})
  .describe('Information about the metadata for a conflict in a merge operation.')
  .configure({ ref: 'ConflictMetadata' })

export type ConflictMetadata = typeof ConflictMetadataSchema.infer

export const IsHunkConflictSchema = type('boolean').configure({ ref: 'IsHunkConflict' })

export type IsHunkConflict = typeof IsHunkConflictSchema.infer

export const LineNumberSchema = type('number.integer').configure({ ref: 'LineNumber' })

export type LineNumber = typeof LineNumberSchema.infer

export const HunkContentSchema = type('string').configure({ ref: 'HunkContent' })

export type HunkContent = typeof HunkContentSchema.infer

export const MergeHunkDetailSchema = type({
  'startLine?': type(LineNumberSchema).and(
    type('unknown').describe('The start position of the hunk in the merge result.'),
  ),
  'endLine?': type(LineNumberSchema).and(
    type('unknown').describe('The end position of the hunk in the merge result.'),
  ),
  'hunkContent?': type(HunkContentSchema).and(
    type('unknown').describe(
      'The base-64 encoded content of the hunk merged region that might contain a conflict.',
    ),
  ),
})
  .describe(
    'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
  )
  .configure({ ref: 'MergeHunkDetail' })

export type MergeHunkDetail = typeof MergeHunkDetailSchema.infer

export const MergeHunkSchema = type({
  'isConflict?': type(IsHunkConflictSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur when the same file or the same lines in a file were modified in both the source and destination of a merge or pull request. Valid values include true, false, and null. True when the hunk represents a conflict and one or more files contains a line conflict. File mode conflicts in a merge do not set this to true.',
    ),
  ),
  'source?': type(MergeHunkDetailSchema).and(
    type('unknown').describe(
      'Information about the merge hunk in the source of a merge or pull request.',
    ),
  ),
  'destination?': type(MergeHunkDetailSchema).and(
    type('unknown').describe(
      'Information about the merge hunk in the destination of a merge or pull request.',
    ),
  ),
  'base?': type(MergeHunkDetailSchema).and(
    type('unknown').describe(
      'Information about the merge hunk in the base of a merge or pull request.',
    ),
  ),
})
  .describe('Information about merge hunks in a merge or pull request operation.')
  .configure({ ref: 'MergeHunk' })

export type MergeHunk = typeof MergeHunkSchema.infer

export const MergeHunksSchema = type(MergeHunkSchema).array().configure({ ref: 'MergeHunks' })

export type MergeHunks = typeof MergeHunksSchema.infer

export const ConflictSchema = type({
  'conflictMetadata?': type(ConflictMetadataSchema).and(
    type('unknown').describe('Metadata about a conflict in a merge operation.'),
  ),
  'mergeHunks?': type(MergeHunksSchema).and(
    type('unknown').describe(
      'A list of hunks that contain the differences between files or lines causing the conflict.',
    ),
  ),
})
  .describe('Information about conflicts in a merge operation.')
  .configure({ ref: 'Conflict' })

export type Conflict = typeof ConflictSchema.infer

export const ConflictsSchema = type(ConflictSchema).array().configure({ ref: 'Conflicts' })

export type Conflicts = typeof ConflictsSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ExceptionNameSchema = type('string').configure({ ref: 'ExceptionName' })

export type ExceptionName = typeof ExceptionNameSchema.infer

export const MessageSchema = type('string').configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const BatchDescribeMergeConflictsErrorSchema = type({
  filePath: type(PathSchema).and(type('unknown').describe('The path to the file.')),
  exceptionName: type(ExceptionNameSchema).and(
    type('unknown').describe('The name of the exception.'),
  ),
  message: type(MessageSchema).and(
    type('unknown').describe('The message provided by the exception.'),
  ),
})
  .describe('Returns information about errors in a BatchDescribeMergeConflicts operation.')
  .configure({ ref: 'BatchDescribeMergeConflictsError' })

export type BatchDescribeMergeConflictsError = typeof BatchDescribeMergeConflictsErrorSchema.infer

export const BatchDescribeMergeConflictsErrorsSchema = type(BatchDescribeMergeConflictsErrorSchema)
  .array()
  .configure({ ref: 'BatchDescribeMergeConflictsErrors' })

export type BatchDescribeMergeConflictsErrors = typeof BatchDescribeMergeConflictsErrorsSchema.infer

export const ObjectIdSchema = type('string').configure({ ref: 'ObjectId' })

export type ObjectId = typeof ObjectIdSchema.infer

export const BatchDescribeMergeConflictsOutputSchema = type({
  conflicts: type(ConflictsSchema).and(
    type('unknown').describe(
      'A list of conflicts for each file, including the conflict metadata and the hunks of the differences between the files.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
  'errors?': type(BatchDescribeMergeConflictsErrorsSchema).and(
    type('unknown').describe(
      'A list of any errors returned while describing the merge conflicts for each file.',
    ),
  ),
  destinationCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    ),
  ),
  sourceCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the source commit specifier that was used in the merge evaluation.',
    ),
  ),
  'baseCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge base.'),
  ),
}).configure({ ref: 'BatchDescribeMergeConflictsOutput' })

export type BatchDescribeMergeConflictsOutput = typeof BatchDescribeMergeConflictsOutputSchema.infer

export const CommitNameSchema = type('string').configure({ ref: 'CommitName' })

export type CommitName = typeof CommitNameSchema.infer

export const MergeOptionTypeEnumSchema = type(
  "'FAST_FORWARD_MERGE' | 'SQUASH_MERGE' | 'THREE_WAY_MERGE'",
).configure({ ref: 'MergeOptionTypeEnum' })

export type MergeOptionTypeEnum = typeof MergeOptionTypeEnumSchema.infer

export const MaxResultsSchema = type('number.integer').configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const FilePathsSchema = type(PathSchema).array().configure({ ref: 'FilePaths' })

export type FilePaths = typeof FilePathsSchema.infer

export const ConflictDetailLevelTypeEnumSchema = type("'FILE_LEVEL' | 'LINE_LEVEL'").configure({
  ref: 'ConflictDetailLevelTypeEnum',
})

export type ConflictDetailLevelTypeEnum = typeof ConflictDetailLevelTypeEnumSchema.infer

export const ConflictResolutionStrategyTypeEnumSchema = type(
  "'NONE' | 'ACCEPT_SOURCE' | 'ACCEPT_DESTINATION' | 'AUTOMERGE'",
).configure({ ref: 'ConflictResolutionStrategyTypeEnum' })

export type ConflictResolutionStrategyTypeEnum =
  typeof ConflictResolutionStrategyTypeEnumSchema.infer

export const BatchDescribeMergeConflictsInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the merge conflicts you want to review.',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  mergeOption: type(MergeOptionTypeEnumSchema).and(
    type('unknown').describe('The merge option or strategy you want to use to merge the code.'),
  ),
  'maxMergeHunks?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of merge hunks to include in the output.'),
  ),
  'maxConflictFiles?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of files to include in the output.'),
  ),
  'filePaths?': type(FilePathsSchema).and(
    type('unknown').describe(
      'The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.',
    ),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
}).configure({ ref: 'BatchDescribeMergeConflictsInput' })

export type BatchDescribeMergeConflictsInput = typeof BatchDescribeMergeConflictsInputSchema.infer

export const MergeOptionRequiredExceptionSchema = type('unknown').configure({
  ref: 'MergeOptionRequiredException',
})

export type MergeOptionRequiredException = typeof MergeOptionRequiredExceptionSchema.infer

export const InvalidMergeOptionExceptionSchema = type('unknown').configure({
  ref: 'InvalidMergeOptionException',
})

export type InvalidMergeOptionException = typeof InvalidMergeOptionExceptionSchema.infer

export const InvalidContinuationTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidContinuationTokenException',
})

export type InvalidContinuationTokenException = typeof InvalidContinuationTokenExceptionSchema.infer

export const CommitRequiredExceptionSchema = type('unknown').configure({
  ref: 'CommitRequiredException',
})

export type CommitRequiredException = typeof CommitRequiredExceptionSchema.infer

export const CommitDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'CommitDoesNotExistException',
})

export type CommitDoesNotExistException = typeof CommitDoesNotExistExceptionSchema.infer

export const InvalidCommitExceptionSchema = type('unknown').configure({
  ref: 'InvalidCommitException',
})

export type InvalidCommitException = typeof InvalidCommitExceptionSchema.infer

export const TipsDivergenceExceededExceptionSchema = type('unknown').configure({
  ref: 'TipsDivergenceExceededException',
})

export type TipsDivergenceExceededException = typeof TipsDivergenceExceededExceptionSchema.infer

export const InvalidMaxConflictFilesExceptionSchema = type('unknown').configure({
  ref: 'InvalidMaxConflictFilesException',
})

export type InvalidMaxConflictFilesException = typeof InvalidMaxConflictFilesExceptionSchema.infer

export const InvalidMaxMergeHunksExceptionSchema = type('unknown').configure({
  ref: 'InvalidMaxMergeHunksException',
})

export type InvalidMaxMergeHunksException = typeof InvalidMaxMergeHunksExceptionSchema.infer

export const InvalidConflictDetailLevelExceptionSchema = type('unknown').configure({
  ref: 'InvalidConflictDetailLevelException',
})

export type InvalidConflictDetailLevelException =
  typeof InvalidConflictDetailLevelExceptionSchema.infer

export const InvalidConflictResolutionStrategyExceptionSchema = type('unknown').configure({
  ref: 'InvalidConflictResolutionStrategyException',
})

export type InvalidConflictResolutionStrategyException =
  typeof InvalidConflictResolutionStrategyExceptionSchema.infer

export const MaximumFileContentToLoadExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumFileContentToLoadExceededException',
})

export type MaximumFileContentToLoadExceededException =
  typeof MaximumFileContentToLoadExceededExceptionSchema.infer

export const MaximumItemsToCompareExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumItemsToCompareExceededException',
})

export type MaximumItemsToCompareExceededException =
  typeof MaximumItemsToCompareExceededExceptionSchema.infer

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where the association with the template was not able to be removed.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'An error code that specifies whether the repository name was not valid or not found.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'An error message that provides details about why the repository name was either not found or not valid.',
    ),
  ),
})
  .describe(
    'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  )
  .configure({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesError' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema.infer

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = type(
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
)
  .array()
  .configure({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema.infer

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = type({
  disassociatedRepositoryNames: type(RepositoryNameListSchema).and(
    type('unknown').describe(
      'A list of repository names that have had their association with the template removed.',
    ),
  ),
  errors: type(BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema).and(
    type('unknown').describe(
      'A list of any errors that might have occurred while attempting to remove the association between the template and the repositories.',
    ),
  ),
}).configure({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema.infer

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template that you want to disassociate from one or more repositories.',
    ),
  ),
  repositoryNames: type(RepositoryNameListSchema).and(
    type('unknown').describe(
      '<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
    ),
  ),
}).configure({ ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput' })

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput =
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema.infer

export const ParentListSchema = type(ObjectIdSchema).array().configure({ ref: 'ParentList' })

export type ParentList = typeof ParentListSchema.infer

export const NameSchema = type('string').configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const EmailSchema = type('string').configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const DateSchema = type('string').configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const UserInfoSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe('The name of the user who made the specified commit.'),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address associated with the user who made the commit, if any.',
    ),
  ),
  'date?': type(DateSchema).and(
    type('unknown').describe(
      'The date when the specified commit was commited, in timestamp format with GMT offset.',
    ),
  ),
})
  .describe('Information about the user who made a specified commit.')
  .configure({ ref: 'UserInfo' })

export type UserInfo = typeof UserInfoSchema.infer

export const AdditionalDataSchema = type('string').configure({ ref: 'AdditionalData' })

export type AdditionalData = typeof AdditionalDataSchema.infer

export const CommitSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The full SHA ID of the specified commit. '),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe('Tree information for the specified commit.'),
  ),
  'parents?': type(ParentListSchema).and(
    type('unknown').describe(
      'A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.',
    ),
  ),
  'message?': type(MessageSchema).and(
    type('unknown').describe('The commit message associated with the specified commit.'),
  ),
  'author?': type(UserInfoSchema).and(
    type('unknown').describe(
      'Information about the author of the specified commit. Information includes the date in timestamp format with GMT offset, the name of the author, and the email address for the author, as configured in Git.',
    ),
  ),
  'committer?': type(UserInfoSchema).and(
    type('unknown').describe(
      '<p>Information about the person who committed the specified commit, also known as the committer. Information includes the date in timestamp format with GMT offset, the name of the committer, and the email address for the committer, as configured in Git.</p> <p>For more information about the difference between an author and a committer in Git, see <a href="http://git-scm.com/book/ch2-3.html">Viewing the Commit History</a> in Pro Git by Scott Chacon and Ben Straub.</p>',
    ),
  ),
  'additionalData?': type(AdditionalDataSchema).and(
    type('unknown').describe('Any other data associated with the specified commit.'),
  ),
})
  .describe('Returns information about a specific commit.')
  .configure({ ref: 'Commit' })

export type Commit = typeof CommitSchema.infer

export const CommitObjectsListSchema = type(CommitSchema)
  .array()
  .configure({ ref: 'CommitObjectsList' })

export type CommitObjectsList = typeof CommitObjectsListSchema.infer

export const BatchGetCommitsErrorSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'A commit ID that either could not be found or was not in a valid format.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'An error code that specifies whether the commit ID was not valid or not found.',
    ),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'An error message that provides detail about why the commit ID either was not found or was not valid.',
    ),
  ),
})
  .describe('Returns information about errors in a BatchGetCommits operation.')
  .configure({ ref: 'BatchGetCommitsError' })

export type BatchGetCommitsError = typeof BatchGetCommitsErrorSchema.infer

export const BatchGetCommitsErrorsListSchema = type(BatchGetCommitsErrorSchema)
  .array()
  .configure({ ref: 'BatchGetCommitsErrorsList' })

export type BatchGetCommitsErrorsList = typeof BatchGetCommitsErrorsListSchema.infer

export const BatchGetCommitsOutputSchema = type({
  'commits?': type(CommitObjectsListSchema).and(
    type('unknown').describe(
      'An array of commit data type objects, each of which contains information about a specified commit.',
    ),
  ),
  'errors?': type(BatchGetCommitsErrorsListSchema).and(
    type('unknown').describe(
      'Returns any commit IDs for which information could not be found. For example, if one of the commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the ID returns an error object with more information.',
    ),
  ),
}).configure({ ref: 'BatchGetCommitsOutput' })

export type BatchGetCommitsOutput = typeof BatchGetCommitsOutputSchema.infer

export const CommitIdsInputListSchema = type(ObjectIdSchema)
  .array()
  .configure({ ref: 'CommitIdsInputList' })

export type CommitIdsInputList = typeof CommitIdsInputListSchema.infer

export const BatchGetCommitsInputSchema = type({
  commitIds: type(CommitIdsInputListSchema).and(
    type('unknown').describe(
      '<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the commits.'),
  ),
}).configure({ ref: 'BatchGetCommitsInput' })

export type BatchGetCommitsInput = typeof BatchGetCommitsInputSchema.infer

export const CommitIdsListRequiredExceptionSchema = type('unknown').configure({
  ref: 'CommitIdsListRequiredException',
})

export type CommitIdsListRequiredException = typeof CommitIdsListRequiredExceptionSchema.infer

export const CommitIdsLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'CommitIdsLimitExceededException',
})

export type CommitIdsLimitExceededException = typeof CommitIdsLimitExceededExceptionSchema.infer

export const AccountIdSchema = type('string').configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const RepositoryIdSchema = type('string').configure({ ref: 'RepositoryId' })

export type RepositoryId = typeof RepositoryIdSchema.infer

export const RepositoryDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'RepositoryDescription' })

export type RepositoryDescription = typeof RepositoryDescriptionSchema.infer

export const BranchNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'BranchName' })

export type BranchName = typeof BranchNameSchema.infer

export const LastModifiedDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'LastModifiedDate' })

export type LastModifiedDate = typeof LastModifiedDateSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'CreationDate' })

export type CreationDate = typeof CreationDateSchema.infer

export const CloneUrlHttpSchema = type('string').configure({ ref: 'CloneUrlHttp' })

export type CloneUrlHttp = typeof CloneUrlHttpSchema.infer

export const CloneUrlSshSchema = type('string').configure({ ref: 'CloneUrlSsh' })

export type CloneUrlSsh = typeof CloneUrlSshSchema.infer

export const ArnSchema = type('string').configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const RepositoryMetadataSchema = type({
  'accountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the AWS account associated with the repository.'),
  ),
  'repositoryId?': type(RepositoryIdSchema).and(
    type('unknown').describe('The ID of the repository.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe("The repository's name."),
  ),
  'repositoryDescription?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe('A comment or description about the repository.'),
  ),
  'defaultBranch?': type(BranchNameSchema).and(
    type('unknown').describe("The repository's default branch name."),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe(
      'The date and time the repository was last modified, in timestamp format.',
    ),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date and time the repository was created, in timestamp format.'),
  ),
  'cloneUrlHttp?': type(CloneUrlHttpSchema).and(
    type('unknown').describe('The URL to use for cloning the repository over HTTPS.'),
  ),
  'cloneUrlSsh?': type(CloneUrlSshSchema).and(
    type('unknown').describe('The URL to use for cloning the repository over SSH.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the repository.'),
  ),
})
  .describe('Information about a repository.')
  .configure({ ref: 'RepositoryMetadata' })

export type RepositoryMetadata = typeof RepositoryMetadataSchema.infer

export const RepositoryMetadataListSchema = type(RepositoryMetadataSchema)
  .array()
  .configure({ ref: 'RepositoryMetadataList' })

export type RepositoryMetadataList = typeof RepositoryMetadataListSchema.infer

export const RepositoryNotFoundListSchema = type(RepositoryNameSchema)
  .array()
  .configure({ ref: 'RepositoryNotFoundList' })

export type RepositoryNotFoundList = typeof RepositoryNotFoundListSchema.infer

export const BatchGetRepositoriesOutputSchema = type({
  'repositories?': type(RepositoryMetadataListSchema).and(
    type('unknown').describe(
      'A list of repositories returned by the batch get repositories operation.',
    ),
  ),
  'repositoriesNotFound?': type(RepositoryNotFoundListSchema).and(
    type('unknown').describe(
      'Returns a list of repository names for which information could not be found.',
    ),
  ),
})
  .describe('Represents the output of a batch get repositories operation.')
  .configure({ ref: 'BatchGetRepositoriesOutput' })

export type BatchGetRepositoriesOutput = typeof BatchGetRepositoriesOutputSchema.infer

export const BatchGetRepositoriesInputSchema = type({
  repositoryNames: type(RepositoryNameListSchema).and(
    type('unknown').describe(
      '<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
    ),
  ),
})
  .describe('Represents the input of a batch get repositories operation.')
  .configure({ ref: 'BatchGetRepositoriesInput' })

export type BatchGetRepositoriesInput = typeof BatchGetRepositoriesInputSchema.infer

export const ApprovalRuleTemplateIdSchema = type('string').configure({
  ref: 'ApprovalRuleTemplateId',
})

export type ApprovalRuleTemplateId = typeof ApprovalRuleTemplateIdSchema.infer

export const ApprovalRuleTemplateDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
  .configure({ ref: 'ApprovalRuleTemplateDescription' })

export type ApprovalRuleTemplateDescription = typeof ApprovalRuleTemplateDescriptionSchema.infer

export const ApprovalRuleTemplateContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
  .configure({ ref: 'ApprovalRuleTemplateContent' })

export type ApprovalRuleTemplateContent = typeof ApprovalRuleTemplateContentSchema.infer

export const RuleContentSha256Schema = type('string').configure({ ref: 'RuleContentSha256' })

export type RuleContentSha256 = typeof RuleContentSha256Schema.infer

export const ApprovalRuleTemplateSchema = type({
  'approvalRuleTemplateId?': type(ApprovalRuleTemplateIdSchema).and(
    type('unknown').describe('The system-generated ID of the approval rule template.'),
  ),
  'approvalRuleTemplateName?': type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The name of the approval rule template.'),
  ),
  'approvalRuleTemplateDescription?': type(ApprovalRuleTemplateDescriptionSchema).and(
    type('unknown').describe('The description of the approval rule template.'),
  ),
  'approvalRuleTemplateContent?': type(ApprovalRuleTemplateContentSchema).and(
    type('unknown').describe('The content of the approval rule template.'),
  ),
  'ruleContentSha256?': type(RuleContentSha256Schema).and(
    type('unknown').describe(
      'The SHA-256 hash signature for the content of the approval rule template.',
    ),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe(
      'The date the approval rule template was most recently changed, in timestamp format.',
    ),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe(
      'The date the approval rule template was created, in timestamp format.',
    ),
  ),
  'lastModifiedUser?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule template.',
    ),
  ),
})
  .describe('Returns information about an approval rule template.')
  .configure({ ref: 'ApprovalRuleTemplate' })

export type ApprovalRuleTemplate = typeof ApprovalRuleTemplateSchema.infer

export const CreateApprovalRuleTemplateOutputSchema = type({
  approvalRuleTemplate: type(ApprovalRuleTemplateSchema).and(
    type('unknown').describe('The content and structure of the created approval rule template.'),
  ),
}).configure({ ref: 'CreateApprovalRuleTemplateOutput' })

export type CreateApprovalRuleTemplateOutput = typeof CreateApprovalRuleTemplateOutputSchema.infer

export const CreateApprovalRuleTemplateInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.',
    ),
  ),
  approvalRuleTemplateContent: type(ApprovalRuleTemplateContentSchema).and(
    type('unknown').describe(
      '<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    ),
  ),
  'approvalRuleTemplateDescription?': type(ApprovalRuleTemplateDescriptionSchema).and(
    type('unknown').describe(
      'The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.',
    ),
  ),
}).configure({ ref: 'CreateApprovalRuleTemplateInput' })

export type CreateApprovalRuleTemplateInput = typeof CreateApprovalRuleTemplateInputSchema.infer

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleTemplateNameAlreadyExistsException',
})

export type ApprovalRuleTemplateNameAlreadyExistsException =
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema.infer

export const ApprovalRuleTemplateContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleTemplateContentRequiredException',
})

export type ApprovalRuleTemplateContentRequiredException =
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema.infer

export const InvalidApprovalRuleTemplateContentExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalRuleTemplateContentException',
})

export type InvalidApprovalRuleTemplateContentException =
  typeof InvalidApprovalRuleTemplateContentExceptionSchema.infer

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalRuleTemplateDescriptionException',
})

export type InvalidApprovalRuleTemplateDescriptionException =
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema.infer

export const NumberOfRuleTemplatesExceededExceptionSchema = type('unknown').configure({
  ref: 'NumberOfRuleTemplatesExceededException',
})

export type NumberOfRuleTemplatesExceededException =
  typeof NumberOfRuleTemplatesExceededExceptionSchema.infer

export const CommitIdSchema = type('string').configure({ ref: 'CommitId' })

export type CommitId = typeof CommitIdSchema.infer

export const CreateBranchInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository in which you want to create the new branch.',
    ),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe('The name of the new branch to create.'),
  ),
  commitId: type(CommitIdSchema).and(
    type('unknown').describe('The ID of the commit to point the new branch to.'),
  ),
})
  .describe('Represents the input of a create branch operation.')
  .configure({ ref: 'CreateBranchInput' })

export type CreateBranchInput = typeof CreateBranchInputSchema.infer

export const BranchNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'BranchNameRequiredException',
})

export type BranchNameRequiredException = typeof BranchNameRequiredExceptionSchema.infer

export const BranchNameExistsExceptionSchema = type('unknown').configure({
  ref: 'BranchNameExistsException',
})

export type BranchNameExistsException = typeof BranchNameExistsExceptionSchema.infer

export const InvalidBranchNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidBranchNameException',
})

export type InvalidBranchNameException = typeof InvalidBranchNameExceptionSchema.infer

export const CommitIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'CommitIdRequiredException',
})

export type CommitIdRequiredException = typeof CommitIdRequiredExceptionSchema.infer

export const InvalidCommitIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidCommitIdException',
})

export type InvalidCommitIdException = typeof InvalidCommitIdExceptionSchema.infer

export const FileMetadataSchema = type({
  'absolutePath?': type(PathSchema).and(
    type('unknown').describe(
      'The full path to the file to be added or updated, including the name of the file.',
    ),
  ),
  'blobId?': type(ObjectIdSchema).and(
    type('unknown').describe('The blob ID that contains the file information.'),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
    ),
  ),
})
  .describe('A file to be added, updated, or deleted as part of a commit.')
  .configure({ ref: 'FileMetadata' })

export type FileMetadata = typeof FileMetadataSchema.infer

export const FilesMetadataSchema = type(FileMetadataSchema)
  .array()
  .configure({ ref: 'FilesMetadata' })

export type FilesMetadata = typeof FilesMetadataSchema.infer

export const CreateCommitOutputSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit that contains your committed file changes.',
    ),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains the commited file changes.',
    ),
  ),
  'filesAdded?': type(FilesMetadataSchema).and(
    type('unknown').describe('The files added as part of the committed file changes.'),
  ),
  'filesUpdated?': type(FilesMetadataSchema).and(
    type('unknown').describe('The files updated as part of the commited file changes.'),
  ),
  'filesDeleted?': type(FilesMetadataSchema).and(
    type('unknown').describe('The files deleted as part of the committed file changes.'),
  ),
}).configure({ ref: 'CreateCommitOutput' })

export type CreateCommitOutput = typeof CreateCommitOutputSchema.infer

export const KeepEmptyFoldersSchema = type('boolean').configure({ ref: 'KeepEmptyFolders' })

export type KeepEmptyFolders = typeof KeepEmptyFoldersSchema.infer

export const FileContentSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 6291456 || ctx.mustBe('at most 6291456 characters'))
  .configure({ ref: 'FileContent' })

export type FileContent = typeof FileContentSchema.infer

export const IsMoveSchema = type('boolean').configure({ ref: 'IsMove' })

export type IsMove = typeof IsMoveSchema.infer

export const SourceFileSpecifierSchema = type({
  filePath: type(PathSchema).and(
    type('unknown').describe('The full path to the file, including the name of the file.'),
  ),
  'isMove?': type(IsMoveSchema).and(
    type('unknown').describe('Whether to remove the source file from the parent commit.'),
  ),
})
  .describe('Information about a source file that is part of changes made in a commit.')
  .configure({ ref: 'SourceFileSpecifier' })

export type SourceFileSpecifier = typeof SourceFileSpecifierSchema.infer

export const PutFileEntrySchema = type({
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The full path to the file in the repository, including the name of the file.',
    ),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
    ),
  ),
  'fileContent?': type(FileContentSchema).and(
    type('unknown').describe('The content of the file, if a source file is not specified.'),
  ),
  'sourceFile?': type(SourceFileSpecifierSchema).and(
    type('unknown').describe(
      'The name and full path of the file that contains the changes you want to make as part of the commit, if you are not providing the file content directly.',
    ),
  ),
})
  .describe('Information about a file added or updated as part of a commit.')
  .configure({ ref: 'PutFileEntry' })

export type PutFileEntry = typeof PutFileEntrySchema.infer

export const PutFileEntriesSchema = type(PutFileEntrySchema)
  .array()
  .configure({ ref: 'PutFileEntries' })

export type PutFileEntries = typeof PutFileEntriesSchema.infer

export const DeleteFileEntrySchema = type({
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The full path of the file to be deleted, including the name of the file.',
    ),
  ),
})
  .describe('A file that is deleted as part of a commit.')
  .configure({ ref: 'DeleteFileEntry' })

export type DeleteFileEntry = typeof DeleteFileEntrySchema.infer

export const DeleteFileEntriesSchema = type(DeleteFileEntrySchema)
  .array()
  .configure({ ref: 'DeleteFileEntries' })

export type DeleteFileEntries = typeof DeleteFileEntriesSchema.infer

export const SetFileModeEntrySchema = type({
  filePath: type(PathSchema).and(
    type('unknown').describe('The full path to the file, including the name of the file.'),
  ),
  fileMode: type(FileModeTypeEnumSchema).and(
    type('unknown').describe('The file mode for the file.'),
  ),
})
  .describe('Information about the file mode changes.')
  .configure({ ref: 'SetFileModeEntry' })

export type SetFileModeEntry = typeof SetFileModeEntrySchema.infer

export const SetFileModeEntriesSchema = type(SetFileModeEntrySchema)
  .array()
  .configure({ ref: 'SetFileModeEntries' })

export type SetFileModeEntries = typeof SetFileModeEntriesSchema.infer

export const CreateCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you create the commit.'),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe('The name of the branch where you create the commit.'),
  ),
  'parentCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe('The email address of the person who created the commit.'),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
    ),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'putFiles?': type(PutFileEntriesSchema).and(
    type('unknown').describe('The files to add or update in this commit.'),
  ),
  'deleteFiles?': type(DeleteFileEntriesSchema).and(
    type('unknown').describe(
      'The files to delete in this commit. These files still exist in earlier commits.',
    ),
  ),
  'setFileModes?': type(SetFileModeEntriesSchema).and(
    type('unknown').describe('The file modes to update for files in this commit.'),
  ),
}).configure({ ref: 'CreateCommitInput' })

export type CreateCommitInput = typeof CreateCommitInputSchema.infer

export const ParentCommitIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'ParentCommitIdRequiredException',
})

export type ParentCommitIdRequiredException = typeof ParentCommitIdRequiredExceptionSchema.infer

export const InvalidParentCommitIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidParentCommitIdException',
})

export type InvalidParentCommitIdException = typeof InvalidParentCommitIdExceptionSchema.infer

export const ParentCommitDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'ParentCommitDoesNotExistException',
})

export type ParentCommitDoesNotExistException = typeof ParentCommitDoesNotExistExceptionSchema.infer

export const ParentCommitIdOutdatedExceptionSchema = type('unknown').configure({
  ref: 'ParentCommitIdOutdatedException',
})

export type ParentCommitIdOutdatedException = typeof ParentCommitIdOutdatedExceptionSchema.infer

export const BranchDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'BranchDoesNotExistException',
})

export type BranchDoesNotExistException = typeof BranchDoesNotExistExceptionSchema.infer

export const BranchNameIsTagNameExceptionSchema = type('unknown').configure({
  ref: 'BranchNameIsTagNameException',
})

export type BranchNameIsTagNameException = typeof BranchNameIsTagNameExceptionSchema.infer

export const FileEntryRequiredExceptionSchema = type('unknown').configure({
  ref: 'FileEntryRequiredException',
})

export type FileEntryRequiredException = typeof FileEntryRequiredExceptionSchema.infer

export const MaximumFileEntriesExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumFileEntriesExceededException',
})

export type MaximumFileEntriesExceededException =
  typeof MaximumFileEntriesExceededExceptionSchema.infer

export const PutFileEntryConflictExceptionSchema = type('unknown').configure({
  ref: 'PutFileEntryConflictException',
})

export type PutFileEntryConflictException = typeof PutFileEntryConflictExceptionSchema.infer

export const SourceFileOrContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'SourceFileOrContentRequiredException',
})

export type SourceFileOrContentRequiredException =
  typeof SourceFileOrContentRequiredExceptionSchema.infer

export const FileContentAndSourceFileSpecifiedExceptionSchema = type('unknown').configure({
  ref: 'FileContentAndSourceFileSpecifiedException',
})

export type FileContentAndSourceFileSpecifiedException =
  typeof FileContentAndSourceFileSpecifiedExceptionSchema.infer

export const PathRequiredExceptionSchema = type('unknown').configure({
  ref: 'PathRequiredException',
})

export type PathRequiredException = typeof PathRequiredExceptionSchema.infer

export const InvalidPathExceptionSchema = type('unknown').configure({ ref: 'InvalidPathException' })

export type InvalidPathException = typeof InvalidPathExceptionSchema.infer

export const SamePathRequestExceptionSchema = type('unknown').configure({
  ref: 'SamePathRequestException',
})

export type SamePathRequestException = typeof SamePathRequestExceptionSchema.infer

export const FileDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'FileDoesNotExistException',
})

export type FileDoesNotExistException = typeof FileDoesNotExistExceptionSchema.infer

export const FileContentSizeLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'FileContentSizeLimitExceededException',
})

export type FileContentSizeLimitExceededException =
  typeof FileContentSizeLimitExceededExceptionSchema.infer

export const FolderContentSizeLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'FolderContentSizeLimitExceededException',
})

export type FolderContentSizeLimitExceededException =
  typeof FolderContentSizeLimitExceededExceptionSchema.infer

export const InvalidDeletionParameterExceptionSchema = type('unknown').configure({
  ref: 'InvalidDeletionParameterException',
})

export type InvalidDeletionParameterException = typeof InvalidDeletionParameterExceptionSchema.infer

export const RestrictedSourceFileExceptionSchema = type('unknown').configure({
  ref: 'RestrictedSourceFileException',
})

export type RestrictedSourceFileException = typeof RestrictedSourceFileExceptionSchema.infer

export const FileModeRequiredExceptionSchema = type('unknown').configure({
  ref: 'FileModeRequiredException',
})

export type FileModeRequiredException = typeof FileModeRequiredExceptionSchema.infer

export const InvalidFileModeExceptionSchema = type('unknown').configure({
  ref: 'InvalidFileModeException',
})

export type InvalidFileModeException = typeof InvalidFileModeExceptionSchema.infer

export const NameLengthExceededExceptionSchema = type('unknown').configure({
  ref: 'NameLengthExceededException',
})

export type NameLengthExceededException = typeof NameLengthExceededExceptionSchema.infer

export const InvalidEmailExceptionSchema = type('unknown').configure({
  ref: 'InvalidEmailException',
})

export type InvalidEmailException = typeof InvalidEmailExceptionSchema.infer

export const CommitMessageLengthExceededExceptionSchema = type('unknown').configure({
  ref: 'CommitMessageLengthExceededException',
})

export type CommitMessageLengthExceededException =
  typeof CommitMessageLengthExceededExceptionSchema.infer

export const NoChangeExceptionSchema = type('unknown').configure({ ref: 'NoChangeException' })

export type NoChangeException = typeof NoChangeExceptionSchema.infer

export const FileNameConflictsWithDirectoryNameExceptionSchema = type('unknown').configure({
  ref: 'FileNameConflictsWithDirectoryNameException',
})

export type FileNameConflictsWithDirectoryNameException =
  typeof FileNameConflictsWithDirectoryNameExceptionSchema.infer

export const DirectoryNameConflictsWithFileNameExceptionSchema = type('unknown').configure({
  ref: 'DirectoryNameConflictsWithFileNameException',
})

export type DirectoryNameConflictsWithFileNameException =
  typeof DirectoryNameConflictsWithFileNameExceptionSchema.infer

export const FilePathConflictsWithSubmodulePathExceptionSchema = type('unknown').configure({
  ref: 'FilePathConflictsWithSubmodulePathException',
})

export type FilePathConflictsWithSubmodulePathException =
  typeof FilePathConflictsWithSubmodulePathExceptionSchema.infer

export const PullRequestIdSchema = type('string').configure({ ref: 'PullRequestId' })

export type PullRequestId = typeof PullRequestIdSchema.infer

export const TitleSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'Title' })

export type Title = typeof TitleSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'))
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const PullRequestStatusEnumSchema = type("'OPEN' | 'CLOSED'").configure({
  ref: 'PullRequestStatusEnum',
})

export type PullRequestStatusEnum = typeof PullRequestStatusEnumSchema.infer

export const ReferenceNameSchema = type('string').configure({ ref: 'ReferenceName' })

export type ReferenceName = typeof ReferenceNameSchema.infer

export const IsMergedSchema = type('boolean').configure({ ref: 'IsMerged' })

export type IsMerged = typeof IsMergedSchema.infer

export const MergeMetadataSchema = type({
  'isMerged?': type(IsMergedSchema).and(
    type('unknown').describe('A Boolean value indicating whether the merge has been made.'),
  ),
  'mergedBy?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who merged the branches.'),
  ),
  'mergeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe('The commit ID for the merge commit, if any.'),
  ),
  'mergeOption?': type(MergeOptionTypeEnumSchema).and(
    type('unknown').describe('The merge strategy used in the merge.'),
  ),
})
  .describe(
    'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
  )
  .configure({ ref: 'MergeMetadata' })

export type MergeMetadata = typeof MergeMetadataSchema.infer

export const PullRequestTargetSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the pull request source and destination branches.',
    ),
  ),
  'sourceReference?': type(ReferenceNameSchema).and(
    type('unknown').describe(
      'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
    ),
  ),
  'destinationReference?': type(ReferenceNameSchema).and(
    type('unknown').describe(
      'The branch of the repository where the pull request changes are merged. Also known as the destination branch. ',
    ),
  ),
  'destinationCommit?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID that is the tip of the destination branch. This is the commit where the pull request was or will be merged.',
    ),
  ),
  'sourceCommit?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the tip of the source branch used to create the pull request. If the pull request branch is updated by a push while the pull request is open, the commit ID changes to reflect the new tip of the branch.',
    ),
  ),
  'mergeBase?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
    ),
  ),
  'mergeMetadata?': type(MergeMetadataSchema).and(
    type('unknown').describe(
      'Returns metadata about the state of the merge, including whether the merge has been made.',
    ),
  ),
})
  .describe('Returns information about a pull request target.')
  .configure({ ref: 'PullRequestTarget' })

export type PullRequestTarget = typeof PullRequestTargetSchema.infer

export const PullRequestTargetListSchema = type(PullRequestTargetSchema)
  .array()
  .configure({ ref: 'PullRequestTargetList' })

export type PullRequestTargetList = typeof PullRequestTargetListSchema.infer

export const ClientRequestTokenSchema = type('string').configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const RevisionIdSchema = type('string').configure({ ref: 'RevisionId' })

export type RevisionId = typeof RevisionIdSchema.infer

export const ApprovalRuleIdSchema = type('string').configure({ ref: 'ApprovalRuleId' })

export type ApprovalRuleId = typeof ApprovalRuleIdSchema.infer

export const ApprovalRuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ApprovalRuleName' })

export type ApprovalRuleName = typeof ApprovalRuleNameSchema.infer

export const ApprovalRuleContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
  .configure({ ref: 'ApprovalRuleContent' })

export type ApprovalRuleContent = typeof ApprovalRuleContentSchema.infer

export const OriginApprovalRuleTemplateSchema = type({
  'approvalRuleTemplateId?': type(ApprovalRuleTemplateIdSchema).and(
    type('unknown').describe('The ID of the template that created the approval rule.'),
  ),
  'approvalRuleTemplateName?': type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The name of the template that created the approval rule.'),
  ),
})
  .describe(
    'Returns information about the template that created the approval rule for a pull request.',
  )
  .configure({ ref: 'OriginApprovalRuleTemplate' })

export type OriginApprovalRuleTemplate = typeof OriginApprovalRuleTemplateSchema.infer

export const ApprovalRuleSchema = type({
  'approvalRuleId?': type(ApprovalRuleIdSchema).and(
    type('unknown').describe('The system-generated ID of the approval rule.'),
  ),
  'approvalRuleName?': type(ApprovalRuleNameSchema).and(
    type('unknown').describe('The name of the approval rule.'),
  ),
  'approvalRuleContent?': type(ApprovalRuleContentSchema).and(
    type('unknown').describe('The content of the approval rule.'),
  ),
  'ruleContentSha256?': type(RuleContentSha256Schema).and(
    type('unknown').describe('The SHA-256 hash signature for the content of the approval rule.'),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe(
      'The date the approval rule was most recently changed, in timestamp format.',
    ),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date the approval rule was created, in timestamp format.'),
  ),
  'lastModifiedUser?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule.',
    ),
  ),
  'originApprovalRuleTemplate?': type(OriginApprovalRuleTemplateSchema).and(
    type('unknown').describe('The approval rule template used to create the rule.'),
  ),
})
  .describe('Returns information about an approval rule.')
  .configure({ ref: 'ApprovalRule' })

export type ApprovalRule = typeof ApprovalRuleSchema.infer

export const ApprovalRulesListSchema = type(ApprovalRuleSchema)
  .array()
  .configure({ ref: 'ApprovalRulesList' })

export type ApprovalRulesList = typeof ApprovalRulesListSchema.infer

export const PullRequestSchema = type({
  'pullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request. '),
  ),
  'title?': type(TitleSchema).and(
    type('unknown').describe(
      'The user-defined title of the pull request. This title is displayed in the list of pull requests to other repository users.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The user-defined description of the pull request. This description can be used to clarify what should be reviewed and other details of the request.',
    ),
  ),
  'lastActivityDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe(
      'The day and time of the last user or system activity on the pull request, in timestamp format.',
    ),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe(
      'The date and time the pull request was originally created, in timestamp format.',
    ),
  ),
  'pullRequestStatus?': type(PullRequestStatusEnumSchema).and(
    type('unknown').describe(
      'The status of the pull request. Pull request status can only change from <code>OPEN</code> to <code>CLOSED</code>.',
    ),
  ),
  'authorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who created the pull request.',
    ),
  ),
  'pullRequestTargets?': type(PullRequestTargetListSchema).and(
    type('unknown').describe(
      'The targets of the pull request, including the source branch and destination branch for the pull request.',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe('The system-generated revision ID for the pull request.'),
  ),
  'approvalRules?': type(ApprovalRulesListSchema).and(
    type('unknown').describe('The approval rules applied to the pull request.'),
  ),
})
  .describe('Returns information about a pull request.')
  .configure({ ref: 'PullRequest' })

export type PullRequest = typeof PullRequestSchema.infer

export const CreatePullRequestOutputSchema = type({
  pullRequest: type(PullRequestSchema).and(
    type('unknown').describe('Information about the newly created pull request.'),
  ),
}).configure({ ref: 'CreatePullRequestOutput' })

export type CreatePullRequestOutput = typeof CreatePullRequestOutputSchema.infer

export const TargetSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the pull request.'),
  ),
  sourceReference: type(ReferenceNameSchema).and(
    type('unknown').describe(
      'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
    ),
  ),
  'destinationReference?': type(ReferenceNameSchema).and(
    type('unknown').describe(
      'The branch of the repository where the pull request changes are merged. Also known as the destination branch.',
    ),
  ),
})
  .describe('Returns information about a target for a pull request.')
  .configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const TargetListSchema = type(TargetSchema).array().configure({ ref: 'TargetList' })

export type TargetList = typeof TargetListSchema.infer

export const CreatePullRequestInputSchema = type({
  title: type(TitleSchema).and(
    type('unknown').describe(
      'The title of the pull request. This title is used to identify the pull request to other users in the repository.',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the pull request.'),
  ),
  targets: type(TargetListSchema).and(
    type('unknown').describe(
      'The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>',
    ),
  ),
}).configure({ ref: 'CreatePullRequestInput' })

export type CreatePullRequestInput = typeof CreatePullRequestInputSchema.infer

export const ClientRequestTokenRequiredExceptionSchema = type('unknown').configure({
  ref: 'ClientRequestTokenRequiredException',
})

export type ClientRequestTokenRequiredException =
  typeof ClientRequestTokenRequiredExceptionSchema.infer

export const InvalidClientRequestTokenExceptionSchema = type('unknown').configure({
  ref: 'InvalidClientRequestTokenException',
})

export type InvalidClientRequestTokenException =
  typeof InvalidClientRequestTokenExceptionSchema.infer

export const IdempotencyParameterMismatchExceptionSchema = type('unknown').configure({
  ref: 'IdempotencyParameterMismatchException',
})

export type IdempotencyParameterMismatchException =
  typeof IdempotencyParameterMismatchExceptionSchema.infer

export const ReferenceNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'ReferenceNameRequiredException',
})

export type ReferenceNameRequiredException = typeof ReferenceNameRequiredExceptionSchema.infer

export const InvalidReferenceNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidReferenceNameException',
})

export type InvalidReferenceNameException = typeof InvalidReferenceNameExceptionSchema.infer

export const ReferenceDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'ReferenceDoesNotExistException',
})

export type ReferenceDoesNotExistException = typeof ReferenceDoesNotExistExceptionSchema.infer

export const ReferenceTypeNotSupportedExceptionSchema = type('unknown').configure({
  ref: 'ReferenceTypeNotSupportedException',
})

export type ReferenceTypeNotSupportedException =
  typeof ReferenceTypeNotSupportedExceptionSchema.infer

export const TitleRequiredExceptionSchema = type('unknown').configure({
  ref: 'TitleRequiredException',
})

export type TitleRequiredException = typeof TitleRequiredExceptionSchema.infer

export const InvalidTitleExceptionSchema = type('unknown').configure({
  ref: 'InvalidTitleException',
})

export type InvalidTitleException = typeof InvalidTitleExceptionSchema.infer

export const InvalidDescriptionExceptionSchema = type('unknown').configure({
  ref: 'InvalidDescriptionException',
})

export type InvalidDescriptionException = typeof InvalidDescriptionExceptionSchema.infer

export const TargetsRequiredExceptionSchema = type('unknown').configure({
  ref: 'TargetsRequiredException',
})

export type TargetsRequiredException = typeof TargetsRequiredExceptionSchema.infer

export const InvalidTargetsExceptionSchema = type('unknown').configure({
  ref: 'InvalidTargetsException',
})

export type InvalidTargetsException = typeof InvalidTargetsExceptionSchema.infer

export const TargetRequiredExceptionSchema = type('unknown').configure({
  ref: 'TargetRequiredException',
})

export type TargetRequiredException = typeof TargetRequiredExceptionSchema.infer

export const InvalidTargetExceptionSchema = type('unknown').configure({
  ref: 'InvalidTargetException',
})

export type InvalidTargetException = typeof InvalidTargetExceptionSchema.infer

export const MultipleRepositoriesInPullRequestExceptionSchema = type('unknown').configure({
  ref: 'MultipleRepositoriesInPullRequestException',
})

export type MultipleRepositoriesInPullRequestException =
  typeof MultipleRepositoriesInPullRequestExceptionSchema.infer

export const MaximumOpenPullRequestsExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumOpenPullRequestsExceededException',
})

export type MaximumOpenPullRequestsExceededException =
  typeof MaximumOpenPullRequestsExceededExceptionSchema.infer

export const SourceAndDestinationAreSameExceptionSchema = type('unknown').configure({
  ref: 'SourceAndDestinationAreSameException',
})

export type SourceAndDestinationAreSameException =
  typeof SourceAndDestinationAreSameExceptionSchema.infer

export const CreatePullRequestApprovalRuleOutputSchema = type({
  approvalRule: type(ApprovalRuleSchema).and(
    type('unknown').describe('Information about the created approval rule.'),
  ),
}).configure({ ref: 'CreatePullRequestApprovalRuleOutput' })

export type CreatePullRequestApprovalRuleOutput =
  typeof CreatePullRequestApprovalRuleOutputSchema.infer

export const CreatePullRequestApprovalRuleInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request for which you want to create the approval rule.',
    ),
  ),
  approvalRuleName: type(ApprovalRuleNameSchema).and(
    type('unknown').describe('The name for the approval rule.'),
  ),
  approvalRuleContent: type(ApprovalRuleContentSchema).and(
    type('unknown').describe(
      '<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    ),
  ),
}).configure({ ref: 'CreatePullRequestApprovalRuleInput' })

export type CreatePullRequestApprovalRuleInput =
  typeof CreatePullRequestApprovalRuleInputSchema.infer

export const ApprovalRuleNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleNameRequiredException',
})

export type ApprovalRuleNameRequiredException = typeof ApprovalRuleNameRequiredExceptionSchema.infer

export const InvalidApprovalRuleNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalRuleNameException',
})

export type InvalidApprovalRuleNameException = typeof InvalidApprovalRuleNameExceptionSchema.infer

export const ApprovalRuleNameAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleNameAlreadyExistsException',
})

export type ApprovalRuleNameAlreadyExistsException =
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema.infer

export const ApprovalRuleContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleContentRequiredException',
})

export type ApprovalRuleContentRequiredException =
  typeof ApprovalRuleContentRequiredExceptionSchema.infer

export const InvalidApprovalRuleContentExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalRuleContentException',
})

export type InvalidApprovalRuleContentException =
  typeof InvalidApprovalRuleContentExceptionSchema.infer

export const NumberOfRulesExceededExceptionSchema = type('unknown').configure({
  ref: 'NumberOfRulesExceededException',
})

export type NumberOfRulesExceededException = typeof NumberOfRulesExceededExceptionSchema.infer

export const PullRequestDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'PullRequestDoesNotExistException',
})

export type PullRequestDoesNotExistException = typeof PullRequestDoesNotExistExceptionSchema.infer

export const InvalidPullRequestIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidPullRequestIdException',
})

export type InvalidPullRequestIdException = typeof InvalidPullRequestIdExceptionSchema.infer

export const PullRequestIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'PullRequestIdRequiredException',
})

export type PullRequestIdRequiredException = typeof PullRequestIdRequiredExceptionSchema.infer

export const PullRequestAlreadyClosedExceptionSchema = type('unknown').configure({
  ref: 'PullRequestAlreadyClosedException',
})

export type PullRequestAlreadyClosedException = typeof PullRequestAlreadyClosedExceptionSchema.infer

export const CreateRepositoryOutputSchema = type({
  'repositoryMetadata?': type(RepositoryMetadataSchema).and(
    type('unknown').describe('Information about the newly created repository.'),
  ),
})
  .describe('Represents the output of a create repository operation.')
  .configure({ ref: 'CreateRepositoryOutput' })

export type CreateRepositoryOutput = typeof CreateRepositoryOutputSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagsMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagsMap' })

export type TagsMap = typeof TagsMapSchema.infer

export const CreateRepositoryInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      '<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>',
    ),
  ),
  'repositoryDescription?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      '<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
    ),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'One or more tag key-value pairs to use when tagging this repository.',
    ),
  ),
})
  .describe('Represents the input of a create repository operation.')
  .configure({ ref: 'CreateRepositoryInput' })

export type CreateRepositoryInput = typeof CreateRepositoryInputSchema.infer

export const RepositoryNameExistsExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNameExistsException',
})

export type RepositoryNameExistsException = typeof RepositoryNameExistsExceptionSchema.infer

export const InvalidRepositoryDescriptionExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryDescriptionException',
})

export type InvalidRepositoryDescriptionException =
  typeof InvalidRepositoryDescriptionExceptionSchema.infer

export const RepositoryLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'RepositoryLimitExceededException',
})

export type RepositoryLimitExceededException = typeof RepositoryLimitExceededExceptionSchema.infer

export const InvalidTagsMapExceptionSchema = type('unknown').configure({
  ref: 'InvalidTagsMapException',
})

export type InvalidTagsMapException = typeof InvalidTagsMapExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown').configure({ ref: 'TooManyTagsException' })

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const InvalidSystemTagUsageExceptionSchema = type('unknown').configure({
  ref: 'InvalidSystemTagUsageException',
})

export type InvalidSystemTagUsageException = typeof InvalidSystemTagUsageExceptionSchema.infer

export const TagPolicyExceptionSchema = type('unknown').configure({ ref: 'TagPolicyException' })

export type TagPolicyException = typeof TagPolicyExceptionSchema.infer

export const CreateUnreferencedMergeCommitOutputSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The full commit ID of the commit that contains your merge results.'),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains the merge results.',
    ),
  ),
}).configure({ ref: 'CreateUnreferencedMergeCommitOutput' })

export type CreateUnreferencedMergeCommitOutput =
  typeof CreateUnreferencedMergeCommitOutputSchema.infer

export const ReplacementTypeEnumSchema = type(
  "'KEEP_BASE' | 'KEEP_SOURCE' | 'KEEP_DESTINATION' | 'USE_NEW_CONTENT'",
).configure({ ref: 'ReplacementTypeEnum' })

export type ReplacementTypeEnum = typeof ReplacementTypeEnumSchema.infer

export const ReplaceContentEntrySchema = type({
  filePath: type(PathSchema).and(type('unknown').describe('The path of the conflicting file.')),
  replacementType: type(ReplacementTypeEnumSchema).and(
    type('unknown').describe(
      'The replacement type to use when determining how to resolve the conflict.',
    ),
  ),
  'content?': type(FileContentSchema).and(
    type('unknown').describe(
      'The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT.',
    ),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe('The file mode to apply during conflict resoltion.'),
  ),
})
  .describe(
    'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  )
  .configure({ ref: 'ReplaceContentEntry' })

export type ReplaceContentEntry = typeof ReplaceContentEntrySchema.infer

export const ReplaceContentEntriesSchema = type(ReplaceContentEntrySchema)
  .array()
  .configure({ ref: 'ReplaceContentEntries' })

export type ReplaceContentEntries = typeof ReplaceContentEntriesSchema.infer

export const ConflictResolutionSchema = type({
  'replaceContents?': type(ReplaceContentEntriesSchema).and(
    type('unknown').describe(
      'Files to have content replaced as part of the merge conflict resolution.',
    ),
  ),
  'deleteFiles?': type(DeleteFileEntriesSchema).and(
    type('unknown').describe('Files to be deleted as part of the merge conflict resolution.'),
  ),
  'setFileModes?': type(SetFileModeEntriesSchema).and(
    type('unknown').describe('File modes that are set as part of the merge conflict resolution.'),
  ),
})
  .describe(
    'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  )
  .configure({ ref: 'ConflictResolution' })

export type ConflictResolution = typeof ConflictResolutionSchema.infer

export const CreateUnreferencedMergeCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to create the unreferenced merge commit.',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  mergeOption: type(MergeOptionTypeEnumSchema).and(
    type('unknown').describe('The merge option or strategy you want to use to merge the code.'),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address for the person who created the unreferenced commit.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe('The commit message for the unreferenced commit.'),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'conflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
}).configure({ ref: 'CreateUnreferencedMergeCommitInput' })

export type CreateUnreferencedMergeCommitInput =
  typeof CreateUnreferencedMergeCommitInputSchema.infer

export const InvalidConflictResolutionExceptionSchema = type('unknown').configure({
  ref: 'InvalidConflictResolutionException',
})

export type InvalidConflictResolutionException =
  typeof InvalidConflictResolutionExceptionSchema.infer

export const ManualMergeRequiredExceptionSchema = type('unknown').configure({
  ref: 'ManualMergeRequiredException',
})

export type ManualMergeRequiredException = typeof ManualMergeRequiredExceptionSchema.infer

export const MaximumConflictResolutionEntriesExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumConflictResolutionEntriesExceededException',
})

export type MaximumConflictResolutionEntriesExceededException =
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema.infer

export const MultipleConflictResolutionEntriesExceptionSchema = type('unknown').configure({
  ref: 'MultipleConflictResolutionEntriesException',
})

export type MultipleConflictResolutionEntriesException =
  typeof MultipleConflictResolutionEntriesExceptionSchema.infer

export const ReplacementTypeRequiredExceptionSchema = type('unknown').configure({
  ref: 'ReplacementTypeRequiredException',
})

export type ReplacementTypeRequiredException = typeof ReplacementTypeRequiredExceptionSchema.infer

export const InvalidReplacementTypeExceptionSchema = type('unknown').configure({
  ref: 'InvalidReplacementTypeException',
})

export type InvalidReplacementTypeException = typeof InvalidReplacementTypeExceptionSchema.infer

export const ReplacementContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'ReplacementContentRequiredException',
})

export type ReplacementContentRequiredException =
  typeof ReplacementContentRequiredExceptionSchema.infer

export const InvalidReplacementContentExceptionSchema = type('unknown').configure({
  ref: 'InvalidReplacementContentException',
})

export type InvalidReplacementContentException =
  typeof InvalidReplacementContentExceptionSchema.infer

export const ConcurrentReferenceUpdateExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentReferenceUpdateException',
})

export type ConcurrentReferenceUpdateException =
  typeof ConcurrentReferenceUpdateExceptionSchema.infer

export const DeleteApprovalRuleTemplateOutputSchema = type({
  approvalRuleTemplateId: type(ApprovalRuleTemplateIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
    ),
  ),
}).configure({ ref: 'DeleteApprovalRuleTemplateOutput' })

export type DeleteApprovalRuleTemplateOutput = typeof DeleteApprovalRuleTemplateOutputSchema.infer

export const DeleteApprovalRuleTemplateInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The name of the approval rule template to delete.'),
  ),
}).configure({ ref: 'DeleteApprovalRuleTemplateInput' })

export type DeleteApprovalRuleTemplateInput = typeof DeleteApprovalRuleTemplateInputSchema.infer

export const ApprovalRuleTemplateInUseExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleTemplateInUseException',
})

export type ApprovalRuleTemplateInUseException =
  typeof ApprovalRuleTemplateInUseExceptionSchema.infer

export const BranchInfoSchema = type({
  'branchName?': type(BranchNameSchema).and(type('unknown').describe('The name of the branch.')),
  'commitId?': type(CommitIdSchema).and(
    type('unknown').describe('The ID of the last commit made to the branch.'),
  ),
})
  .describe('Returns information about a branch.')
  .configure({ ref: 'BranchInfo' })

export type BranchInfo = typeof BranchInfoSchema.infer

export const DeleteBranchOutputSchema = type({
  'deletedBranch?': type(BranchInfoSchema).and(
    type('unknown').describe(
      'Information about the branch deleted by the operation, including the branch name and the commit ID that was the tip of the branch.',
    ),
  ),
})
  .describe('Represents the output of a delete branch operation.')
  .configure({ ref: 'DeleteBranchOutput' })

export type DeleteBranchOutput = typeof DeleteBranchOutputSchema.infer

export const DeleteBranchInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the branch to be deleted.'),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe('The name of the branch to delete.'),
  ),
})
  .describe('Represents the input of a delete branch operation.')
  .configure({ ref: 'DeleteBranchInput' })

export type DeleteBranchInput = typeof DeleteBranchInputSchema.infer

export const DefaultBranchCannotBeDeletedExceptionSchema = type('unknown').configure({
  ref: 'DefaultBranchCannotBeDeletedException',
})

export type DefaultBranchCannotBeDeletedException =
  typeof DefaultBranchCannotBeDeletedExceptionSchema.infer

export const CommentIdSchema = type('string').configure({ ref: 'CommentId' })

export type CommentId = typeof CommentIdSchema.infer

export const ContentSchema = type('string').configure({ ref: 'Content' })

export type Content = typeof ContentSchema.infer

export const IsCommentDeletedSchema = type('boolean').configure({ ref: 'IsCommentDeleted' })

export type IsCommentDeleted = typeof IsCommentDeletedSchema.infer

export const ReactionValueSchema = type('string').configure({ ref: 'ReactionValue' })

export type ReactionValue = typeof ReactionValueSchema.infer

export const CallerReactionsSchema = type(ReactionValueSchema)
  .array()
  .configure({ ref: 'CallerReactions' })

export type CallerReactions = typeof CallerReactionsSchema.infer

export const CountSchema = type('number.integer').configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const ReactionCountsMapSchema = type({ '[string]': CountSchema }).configure({
  ref: 'ReactionCountsMap',
})

export type ReactionCountsMap = typeof ReactionCountsMapSchema.infer

export const CommentSchema = type({
  'commentId?': type(CommentIdSchema).and(
    type('unknown').describe('The system-generated comment ID.'),
  ),
  'content?': type(ContentSchema).and(type('unknown').describe('The content of the comment.')),
  'inReplyTo?': type(CommentIdSchema).and(
    type('unknown').describe('The ID of the comment for which this comment is a reply, if any.'),
  ),
  'creationDate?': type(CreationDateSchema).and(
    type('unknown').describe('The date and time the comment was created, in timestamp format.'),
  ),
  'lastModifiedDate?': type(LastModifiedDateSchema).and(
    type('unknown').describe(
      'The date and time the comment was most recently modified, in timestamp format.',
    ),
  ),
  'authorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the person who posted the comment.',
    ),
  ),
  'deleted?': type(IsCommentDeletedSchema).and(
    type('unknown').describe('A Boolean value indicating whether the comment has been deleted.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
    ),
  ),
  'callerReactions?': type(CallerReactionsSchema).and(
    type('unknown').describe(
      'The emoji reactions to a comment, if any, submitted by the user whose credentials are associated with the call to the API.',
    ),
  ),
  'reactionCounts?': type(ReactionCountsMapSchema).and(
    type('unknown').describe(
      'A string to integer map that represents the number of individual users who have responded to a comment with the specified reactions.',
    ),
  ),
})
  .describe('Returns information about a specific comment.')
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const DeleteCommentContentOutputSchema = type({
  'comment?': type(CommentSchema).and(
    type('unknown').describe('Information about the comment you just deleted.'),
  ),
}).configure({ ref: 'DeleteCommentContentOutput' })

export type DeleteCommentContentOutput = typeof DeleteCommentContentOutputSchema.infer

export const DeleteCommentContentInputSchema = type({
  commentId: type(CommentIdSchema).and(
    type('unknown').describe(
      'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    ),
  ),
}).configure({ ref: 'DeleteCommentContentInput' })

export type DeleteCommentContentInput = typeof DeleteCommentContentInputSchema.infer

export const CommentDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'CommentDoesNotExistException',
})

export type CommentDoesNotExistException = typeof CommentDoesNotExistExceptionSchema.infer

export const CommentIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'CommentIdRequiredException',
})

export type CommentIdRequiredException = typeof CommentIdRequiredExceptionSchema.infer

export const InvalidCommentIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidCommentIdException',
})

export type InvalidCommentIdException = typeof InvalidCommentIdExceptionSchema.infer

export const CommentDeletedExceptionSchema = type('unknown').configure({
  ref: 'CommentDeletedException',
})

export type CommentDeletedException = typeof CommentDeletedExceptionSchema.infer

export const DeleteFileOutputSchema = type({
  commitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit that contains the change that deletes the file.',
    ),
  ),
  blobId: type(ObjectIdSchema).and(
    type('unknown').describe('The blob ID removed from the tree as part of deleting the file.'),
  ),
  treeId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains the delete file change.',
    ),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the file to be deleted, including the full name and extension of that file.',
    ),
  ),
}).configure({ ref: 'DeleteFileOutput' })

export type DeleteFileOutput = typeof DeleteFileOutputSchema.infer

export const DeleteFileInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the file to delete.'),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(
      'The name of the branch where the commit that deletes the file is made.',
    ),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.',
    ),
  ),
  parentCommitId: type(CommitIdSchema).and(
    type('unknown').describe(
      'The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.',
    ),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.',
    ),
  ),
}).configure({ ref: 'DeleteFileInput' })

export type DeleteFileInput = typeof DeleteFileInputSchema.infer

export const DeletePullRequestApprovalRuleOutputSchema = type({
  approvalRuleId: type(ApprovalRuleIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
    ),
  ),
}).configure({ ref: 'DeletePullRequestApprovalRuleOutput' })

export type DeletePullRequestApprovalRuleOutput =
  typeof DeletePullRequestApprovalRuleOutputSchema.infer

export const DeletePullRequestApprovalRuleInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request that contains the approval rule you want to delete.',
    ),
  ),
  approvalRuleName: type(ApprovalRuleNameSchema).and(
    type('unknown').describe('The name of the approval rule you want to delete.'),
  ),
}).configure({ ref: 'DeletePullRequestApprovalRuleInput' })

export type DeletePullRequestApprovalRuleInput =
  typeof DeletePullRequestApprovalRuleInputSchema.infer

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = type('unknown').configure({
  ref: 'CannotDeleteApprovalRuleFromTemplateException',
})

export type CannotDeleteApprovalRuleFromTemplateException =
  typeof CannotDeleteApprovalRuleFromTemplateExceptionSchema.infer

export const DeleteRepositoryOutputSchema = type({
  'repositoryId?': type(RepositoryIdSchema).and(
    type('unknown').describe('The ID of the repository that was deleted.'),
  ),
})
  .describe('Represents the output of a delete repository operation.')
  .configure({ ref: 'DeleteRepositoryOutput' })

export type DeleteRepositoryOutput = typeof DeleteRepositoryOutputSchema.infer

export const DeleteRepositoryInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to delete.'),
  ),
})
  .describe('Represents the input of a delete repository operation.')
  .configure({ ref: 'DeleteRepositoryInput' })

export type DeleteRepositoryInput = typeof DeleteRepositoryInputSchema.infer

export const DescribeMergeConflictsOutputSchema = type({
  conflictMetadata: type(ConflictMetadataSchema).and(
    type('unknown').describe('Contains metadata about the conflicts found in the merge.'),
  ),
  mergeHunks: type(MergeHunksSchema).and(
    type('unknown').describe(
      'A list of merge hunks of the differences between the files or lines.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
  destinationCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    ),
  ),
  sourceCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the source commit specifier that was used in the merge evaluation.',
    ),
  ),
  'baseCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge base.'),
  ),
}).configure({ ref: 'DescribeMergeConflictsOutput' })

export type DescribeMergeConflictsOutput = typeof DescribeMergeConflictsOutputSchema.infer

export const DescribeMergeConflictsInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to get information about a merge conflict.',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  mergeOption: type(MergeOptionTypeEnumSchema).and(
    type('unknown').describe('The merge option or strategy you want to use to merge the code.'),
  ),
  'maxMergeHunks?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of merge hunks to include in the output.'),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe('The path of the target files used to describe the conflicts. '),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
}).configure({ ref: 'DescribeMergeConflictsInput' })

export type DescribeMergeConflictsInput = typeof DescribeMergeConflictsInputSchema.infer

export const EventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'EventDate' })

export type EventDate = typeof EventDateSchema.infer

export const PullRequestEventTypeSchema = type(
  "'PULL_REQUEST_CREATED' | 'PULL_REQUEST_STATUS_CHANGED' | 'PULL_REQUEST_SOURCE_REFERENCE_UPDATED' | 'PULL_REQUEST_MERGE_STATE_CHANGED' | 'PULL_REQUEST_APPROVAL_RULE_CREATED' | 'PULL_REQUEST_APPROVAL_RULE_UPDATED' | 'PULL_REQUEST_APPROVAL_RULE_DELETED' | 'PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN' | 'PULL_REQUEST_APPROVAL_STATE_CHANGED'",
).configure({ ref: 'PullRequestEventType' })

export type PullRequestEventType = typeof PullRequestEventTypeSchema.infer

export const PullRequestCreatedEventMetadataSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  'sourceCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The commit ID on the source branch used when the pull request was created.',
    ),
  ),
  'destinationCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The commit ID of the tip of the branch specified as the destination branch when the pull request was created.',
    ),
  ),
  'mergeBase?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
    ),
  ),
})
  .describe(
    'Metadata about the pull request that is used when comparing the pull request source with its destination.',
  )
  .configure({ ref: 'PullRequestCreatedEventMetadata' })

export type PullRequestCreatedEventMetadata = typeof PullRequestCreatedEventMetadataSchema.infer

export const PullRequestStatusChangedEventMetadataSchema = type({
  'pullRequestStatus?': type(PullRequestStatusEnumSchema).and(
    type('unknown').describe('The changed status of the pull request.'),
  ),
})
  .describe('Information about a change to the status of a pull request.')
  .configure({ ref: 'PullRequestStatusChangedEventMetadata' })

export type PullRequestStatusChangedEventMetadata =
  typeof PullRequestStatusChangedEventMetadataSchema.infer

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was updated.'),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was updated.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the source branch that was the tip of the branch at the time the pull request was updated.',
    ),
  ),
  'mergeBase?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
    ),
  ),
})
  .describe('Information about an update to the source branch of a pull request.')
  .configure({ ref: 'PullRequestSourceReferenceUpdatedEventMetadata' })

export type PullRequestSourceReferenceUpdatedEventMetadata =
  typeof PullRequestSourceReferenceUpdatedEventMetadataSchema.infer

export const PullRequestMergedStateChangedEventMetadataSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  'destinationReference?': type(ReferenceNameSchema).and(
    type('unknown').describe('The name of the branch that the pull request is merged into.'),
  ),
  'mergeMetadata?': type(MergeMetadataSchema).and(
    type('unknown').describe('Information about the merge state change event.'),
  ),
})
  .describe('Returns information about the change in the merge state for a pull request event. ')
  .configure({ ref: 'PullRequestMergedStateChangedEventMetadata' })

export type PullRequestMergedStateChangedEventMetadata =
  typeof PullRequestMergedStateChangedEventMetadataSchema.infer

export const ApprovalRuleEventMetadataSchema = type({
  'approvalRuleName?': type(ApprovalRuleNameSchema).and(
    type('unknown').describe('The name of the approval rule.'),
  ),
  'approvalRuleId?': type(ApprovalRuleIdSchema).and(
    type('unknown').describe('The system-generated ID of the approval rule.'),
  ),
  'approvalRuleContent?': type(ApprovalRuleContentSchema).and(
    type('unknown').describe('The content of the approval rule.'),
  ),
})
  .describe('Returns information about an event for an approval rule.')
  .configure({ ref: 'ApprovalRuleEventMetadata' })

export type ApprovalRuleEventMetadata = typeof ApprovalRuleEventMetadataSchema.infer

export const ApprovalStateSchema = type("'APPROVE' | 'REVOKE'").configure({ ref: 'ApprovalState' })

export type ApprovalState = typeof ApprovalStateSchema.infer

export const ApprovalStateChangedEventMetadataSchema = type({
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The revision ID of the pull request when the approval state changed.',
    ),
  ),
  'approvalStatus?': type(ApprovalStateSchema).and(
    type('unknown').describe('The approval status for the pull request.'),
  ),
})
  .describe('Returns information about a change in the approval state for a pull request.')
  .configure({ ref: 'ApprovalStateChangedEventMetadata' })

export type ApprovalStateChangedEventMetadata = typeof ApprovalStateChangedEventMetadataSchema.infer

export const OverrideStatusSchema = type("'OVERRIDE' | 'REVOKE'").configure({
  ref: 'OverrideStatus',
})

export type OverrideStatus = typeof OverrideStatusSchema.infer

export const ApprovalRuleOverriddenEventMetadataSchema = type({
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      'The revision ID of the pull request when the override event occurred.',
    ),
  ),
  'overrideStatus?': type(OverrideStatusSchema).and(
    type('unknown').describe('The status of the override event.'),
  ),
})
  .describe('Returns information about an override event for approval rules for a pull request.')
  .configure({ ref: 'ApprovalRuleOverriddenEventMetadata' })

export type ApprovalRuleOverriddenEventMetadata =
  typeof ApprovalRuleOverriddenEventMetadataSchema.infer

export const PullRequestEventSchema = type({
  'pullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request.'),
  ),
  'eventDate?': type(EventDateSchema).and(
    type('unknown').describe('The day and time of the pull request event, in timestamp format.'),
  ),
  'pullRequestEventType?': type(PullRequestEventTypeSchema).and(
    type('unknown').describe(
      'The type of the pull request event (for example, a status change event (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).',
    ),
  ),
  'actorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
    ),
  ),
  'pullRequestCreatedEventMetadata?': type(PullRequestCreatedEventMetadataSchema).and(
    type('unknown').describe(
      'Information about the source and destination branches for the pull request.',
    ),
  ),
  'pullRequestStatusChangedEventMetadata?': type(PullRequestStatusChangedEventMetadataSchema).and(
    type('unknown').describe('Information about the change in status for the pull request event.'),
  ),
  'pullRequestSourceReferenceUpdatedEventMetadata?': type(
    PullRequestSourceReferenceUpdatedEventMetadataSchema,
  ).and(
    type('unknown').describe(
      'Information about the updated source branch for the pull request event. ',
    ),
  ),
  'pullRequestMergedStateChangedEventMetadata?': type(
    PullRequestMergedStateChangedEventMetadataSchema,
  ).and(
    type('unknown').describe(
      'Information about the change in mergability state for the pull request event.',
    ),
  ),
  'approvalRuleEventMetadata?': type(ApprovalRuleEventMetadataSchema).and(
    type('unknown').describe('Information about a pull request event.'),
  ),
  'approvalStateChangedEventMetadata?': type(ApprovalStateChangedEventMetadataSchema).and(
    type('unknown').describe('Information about an approval state change for a pull request.'),
  ),
  'approvalRuleOverriddenEventMetadata?': type(ApprovalRuleOverriddenEventMetadataSchema).and(
    type('unknown').describe(
      'Information about an approval rule override event for a pull request.',
    ),
  ),
})
  .describe('Returns information about a pull request event.')
  .configure({ ref: 'PullRequestEvent' })

export type PullRequestEvent = typeof PullRequestEventSchema.infer

export const PullRequestEventListSchema = type(PullRequestEventSchema)
  .array()
  .configure({ ref: 'PullRequestEventList' })

export type PullRequestEventList = typeof PullRequestEventListSchema.infer

export const DescribePullRequestEventsOutputSchema = type({
  pullRequestEvents: type(PullRequestEventListSchema).and(
    type('unknown').describe('Information about the pull request events.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'DescribePullRequestEventsOutput' })

export type DescribePullRequestEventsOutput = typeof DescribePullRequestEventsOutputSchema.infer

export const DescribePullRequestEventsInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  'pullRequestEventType?': type(PullRequestEventTypeSchema).and(
    type('unknown').describe(
      'Optional. The pull request event type about which you want to return information.',
    ),
  ),
  'actorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.',
    ),
  ),
}).configure({ ref: 'DescribePullRequestEventsInput' })

export type DescribePullRequestEventsInput = typeof DescribePullRequestEventsInputSchema.infer

export const InvalidPullRequestEventTypeExceptionSchema = type('unknown').configure({
  ref: 'InvalidPullRequestEventTypeException',
})

export type InvalidPullRequestEventTypeException =
  typeof InvalidPullRequestEventTypeExceptionSchema.infer

export const InvalidActorArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidActorArnException',
})

export type InvalidActorArnException = typeof InvalidActorArnExceptionSchema.infer

export const ActorDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'ActorDoesNotExistException',
})

export type ActorDoesNotExistException = typeof ActorDoesNotExistExceptionSchema.infer

export const InvalidMaxResultsExceptionSchema = type('unknown').configure({
  ref: 'InvalidMaxResultsException',
})

export type InvalidMaxResultsException = typeof InvalidMaxResultsExceptionSchema.infer

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the approval rule template to disassociate from a specified repository.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository you want to disassociate from the template.',
    ),
  ),
}).configure({ ref: 'DisassociateApprovalRuleTemplateFromRepositoryInput' })

export type DisassociateApprovalRuleTemplateFromRepositoryInput =
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema.infer

export const ApprovedSchema = type('boolean').configure({ ref: 'Approved' })

export type Approved = typeof ApprovedSchema.infer

export const OverriddenSchema = type('boolean').configure({ ref: 'Overridden' })

export type Overridden = typeof OverriddenSchema.infer

export const ApprovalRulesSatisfiedListSchema = type(ApprovalRuleNameSchema)
  .array()
  .configure({ ref: 'ApprovalRulesSatisfiedList' })

export type ApprovalRulesSatisfiedList = typeof ApprovalRulesSatisfiedListSchema.infer

export const ApprovalRulesNotSatisfiedListSchema = type(ApprovalRuleNameSchema)
  .array()
  .configure({ ref: 'ApprovalRulesNotSatisfiedList' })

export type ApprovalRulesNotSatisfiedList = typeof ApprovalRulesNotSatisfiedListSchema.infer

export const EvaluationSchema = type({
  'approved?': type(ApprovedSchema).and(
    type('unknown').describe('Whether the state of the pull request is approved.'),
  ),
  'overridden?': type(OverriddenSchema).and(
    type('unknown').describe(
      'Whether the approval rule requirements for the pull request have been overridden and no longer need to be met.',
    ),
  ),
  'approvalRulesSatisfied?': type(ApprovalRulesSatisfiedListSchema).and(
    type('unknown').describe('The names of the approval rules that have had their conditions met.'),
  ),
  'approvalRulesNotSatisfied?': type(ApprovalRulesNotSatisfiedListSchema).and(
    type('unknown').describe(
      'The names of the approval rules that have not had their conditions met.',
    ),
  ),
})
  .describe(
    'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  )
  .configure({ ref: 'Evaluation' })

export type Evaluation = typeof EvaluationSchema.infer

export const EvaluatePullRequestApprovalRulesOutputSchema = type({
  evaluation: type(EvaluationSchema).and(
    type('unknown').describe(
      'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
    ),
  ),
}).configure({ ref: 'EvaluatePullRequestApprovalRulesOutput' })

export type EvaluatePullRequestApprovalRulesOutput =
  typeof EvaluatePullRequestApprovalRulesOutputSchema.infer

export const EvaluatePullRequestApprovalRulesInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request you want to evaluate.'),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
    ),
  ),
}).configure({ ref: 'EvaluatePullRequestApprovalRulesInput' })

export type EvaluatePullRequestApprovalRulesInput =
  typeof EvaluatePullRequestApprovalRulesInputSchema.infer

export const InvalidRevisionIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidRevisionIdException',
})

export type InvalidRevisionIdException = typeof InvalidRevisionIdExceptionSchema.infer

export const RevisionIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'RevisionIdRequiredException',
})

export type RevisionIdRequiredException = typeof RevisionIdRequiredExceptionSchema.infer

export const RevisionNotCurrentExceptionSchema = type('unknown').configure({
  ref: 'RevisionNotCurrentException',
})

export type RevisionNotCurrentException = typeof RevisionNotCurrentExceptionSchema.infer

export const GetApprovalRuleTemplateOutputSchema = type({
  approvalRuleTemplate: type(ApprovalRuleTemplateSchema).and(
    type('unknown').describe('The content and structure of the approval rule template.'),
  ),
}).configure({ ref: 'GetApprovalRuleTemplateOutput' })

export type GetApprovalRuleTemplateOutput = typeof GetApprovalRuleTemplateOutputSchema.infer

export const GetApprovalRuleTemplateInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the approval rule template for which you want to get information.',
    ),
  ),
}).configure({ ref: 'GetApprovalRuleTemplateInput' })

export type GetApprovalRuleTemplateInput = typeof GetApprovalRuleTemplateInputSchema.infer

export const BlobSchema = type('string').configure({ ref: 'blob' })

export type Blob = typeof BlobSchema.infer

export const GetBlobOutputSchema = type({
  content: type(BlobSchema).and(
    type('unknown').describe('The content of the blob, usually a file.'),
  ),
})
  .describe('Represents the output of a get blob operation.')
  .configure({ ref: 'GetBlobOutput' })

export type GetBlobOutput = typeof GetBlobOutputSchema.infer

export const GetBlobInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the blob.'),
  ),
  blobId: type(ObjectIdSchema).and(
    type('unknown').describe('The ID of the blob, which is its SHA-1 pointer.'),
  ),
})
  .describe('Represents the input of a get blob operation.')
  .configure({ ref: 'GetBlobInput' })

export type GetBlobInput = typeof GetBlobInputSchema.infer

export const BlobIdRequiredExceptionSchema = type('unknown').configure({
  ref: 'BlobIdRequiredException',
})

export type BlobIdRequiredException = typeof BlobIdRequiredExceptionSchema.infer

export const InvalidBlobIdExceptionSchema = type('unknown').configure({
  ref: 'InvalidBlobIdException',
})

export type InvalidBlobIdException = typeof InvalidBlobIdExceptionSchema.infer

export const BlobIdDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'BlobIdDoesNotExistException',
})

export type BlobIdDoesNotExistException = typeof BlobIdDoesNotExistExceptionSchema.infer

export const FileTooLargeExceptionSchema = type('unknown').configure({
  ref: 'FileTooLargeException',
})

export type FileTooLargeException = typeof FileTooLargeExceptionSchema.infer

export const GetBranchOutputSchema = type({
  'branch?': type(BranchInfoSchema).and(type('unknown').describe('The name of the branch.')),
})
  .describe('Represents the output of a get branch operation.')
  .configure({ ref: 'GetBranchOutput' })

export type GetBranchOutput = typeof GetBranchOutputSchema.infer

export const GetBranchInputSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the branch for which you want to retrieve information.',
    ),
  ),
  'branchName?': type(BranchNameSchema).and(
    type('unknown').describe('The name of the branch for which you want to retrieve information.'),
  ),
})
  .describe('Represents the input of a get branch operation.')
  .configure({ ref: 'GetBranchInput' })

export type GetBranchInput = typeof GetBranchInputSchema.infer

export const GetCommentOutputSchema = type({
  'comment?': type(CommentSchema).and(type('unknown').describe('The contents of the comment.')),
}).configure({ ref: 'GetCommentOutput' })

export type GetCommentOutput = typeof GetCommentOutputSchema.infer

export const GetCommentInputSchema = type({
  commentId: type(CommentIdSchema).and(
    type('unknown').describe(
      'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    ),
  ),
}).configure({ ref: 'GetCommentInput' })

export type GetCommentInput = typeof GetCommentInputSchema.infer

export const ReactionEmojiSchema = type('string').configure({ ref: 'ReactionEmoji' })

export type ReactionEmoji = typeof ReactionEmojiSchema.infer

export const ReactionShortCodeSchema = type('string').configure({ ref: 'ReactionShortCode' })

export type ReactionShortCode = typeof ReactionShortCodeSchema.infer

export const ReactionUnicodeSchema = type('string').configure({ ref: 'ReactionUnicode' })

export type ReactionUnicode = typeof ReactionUnicodeSchema.infer

export const ReactionValueFormatsSchema = type({
  'emoji?': type(ReactionEmojiSchema).and(
    type('unknown').describe(
      'The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly differently on different operating systems.',
    ),
  ),
  'shortCode?': type(ReactionShortCodeSchema).and(
    type('unknown').describe(
      'The emoji short code for the reaction. Short codes are interpreted slightly differently on different operating systems. ',
    ),
  ),
  'unicode?': type(ReactionUnicodeSchema).and(
    type('unknown').describe('The Unicode codepoint for the reaction.'),
  ),
})
  .describe(
    'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  )
  .configure({ ref: 'ReactionValueFormats' })

export type ReactionValueFormats = typeof ReactionValueFormatsSchema.infer

export const ReactionUsersListSchema = type(ArnSchema)
  .array()
  .configure({ ref: 'ReactionUsersList' })

export type ReactionUsersList = typeof ReactionUsersListSchema.infer

export const ReactionForCommentSchema = type({
  'reaction?': type(ReactionValueFormatsSchema).and(
    type('unknown').describe('The reaction for a specified comment.'),
  ),
  'reactionUsers?': type(ReactionUsersListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of users who have provided reactions to the comment.',
    ),
  ),
  'reactionsFromDeletedUsersCount?': type(CountSchema).and(
    type('unknown').describe(
      'A numerical count of users who reacted with the specified emoji whose identities have been subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions might still appear in total reaction counts.',
    ),
  ),
})
  .describe('Information about the reaction values provided by users on a comment.')
  .configure({ ref: 'ReactionForComment' })

export type ReactionForComment = typeof ReactionForCommentSchema.infer

export const ReactionsForCommentListSchema = type(ReactionForCommentSchema)
  .array()
  .configure({ ref: 'ReactionsForCommentList' })

export type ReactionsForCommentList = typeof ReactionsForCommentListSchema.infer

export const GetCommentReactionsOutputSchema = type({
  reactionsForComment: type(ReactionsForCommentListSchema).and(
    type('unknown').describe('An array of reactions to the specified comment.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetCommentReactionsOutput' })

export type GetCommentReactionsOutput = typeof GetCommentReactionsOutputSchema.infer

export const GetCommentReactionsInputSchema = type({
  commentId: type(CommentIdSchema).and(
    type('unknown').describe(
      'The ID of the comment for which you want to get reactions information.',
    ),
  ),
  'reactionUserArn?': type(ArnSchema).and(
    type('unknown').describe(
      'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.',
    ),
  ),
}).configure({ ref: 'GetCommentReactionsInput' })

export type GetCommentReactionsInput = typeof GetCommentReactionsInputSchema.infer

export const InvalidReactionUserArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidReactionUserArnException',
})

export type InvalidReactionUserArnException = typeof InvalidReactionUserArnExceptionSchema.infer

export const PositionSchema = type('number.integer').configure({ ref: 'Position' })

export type Position = typeof PositionSchema.infer

export const RelativeFileVersionEnumSchema = type("'BEFORE' | 'AFTER'").configure({
  ref: 'RelativeFileVersionEnum',
})

export type RelativeFileVersionEnum = typeof RelativeFileVersionEnumSchema.infer

export const LocationSchema = type({
  'filePath?': type(PathSchema).and(
    type('unknown').describe(
      'The name of the file being compared, including its extension and subdirectory, if any.',
    ),
  ),
  'filePosition?': type(PositionSchema).and(
    type('unknown').describe('The position of a change in a compared file, in line number format.'),
  ),
  'relativeFileVersion?': type(RelativeFileVersionEnumSchema).and(
    type('unknown').describe(
      'In a comparison of commits or a pull request, whether the change is in the before or after of that comparison.',
    ),
  ),
})
  .describe(
    'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  )
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const CommentsSchema = type(CommentSchema).array().configure({ ref: 'Comments' })

export type Comments = typeof CommentsSchema.infer

export const CommentsForComparedCommitSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the compared commits.'),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit used to establish the before of the comparison.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit used to establish the after of the comparison.',
    ),
  ),
  'beforeBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full blob ID of the commit used to establish the before of the comparison.',
    ),
  ),
  'afterBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full blob ID of the commit used to establish the after of the comparison.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe(
      'Location information about the comment on the comparison, including the file name, line number, and whether the version of the file where the comment was made is BEFORE or AFTER.',
    ),
  ),
  'comments?': type(CommentsSchema).and(
    type('unknown').describe(
      'An array of comment objects. Each comment object contains information about a comment on the comparison between commits.',
    ),
  ),
})
  .describe('Returns information about comments on the comparison between two commits.')
  .configure({ ref: 'CommentsForComparedCommit' })

export type CommentsForComparedCommit = typeof CommentsForComparedCommitSchema.infer

export const CommentsForComparedCommitDataSchema = type(CommentsForComparedCommitSchema)
  .array()
  .configure({ ref: 'CommentsForComparedCommitData' })

export type CommentsForComparedCommitData = typeof CommentsForComparedCommitDataSchema.infer

export const GetCommentsForComparedCommitOutputSchema = type({
  'commentsForComparedCommitData?': type(CommentsForComparedCommitDataSchema).and(
    type('unknown').describe('A list of comment objects on the compared commit.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetCommentsForComparedCommitOutput' })

export type GetCommentsForComparedCommitOutput =
  typeof GetCommentsForComparedCommitOutputSchema.infer

export const GetCommentsForComparedCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you want to compare commits.'),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'To establish the directionality of the comparison, the full commit ID of the before commit.',
    ),
  ),
  afterCommitId: type(CommitIdSchema).and(
    type('unknown').describe(
      'To establish the directionality of the comparison, the full commit ID of the after commit.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that when provided in a request, returns the next batch of the results. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.',
    ),
  ),
}).configure({ ref: 'GetCommentsForComparedCommitInput' })

export type GetCommentsForComparedCommitInput = typeof GetCommentsForComparedCommitInputSchema.infer

export const CommentsForPullRequestSchema = type({
  'pullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request.'),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the pull request.'),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit that was the tip of the destination branch when the pull request was created. This commit is superceded by the after commit in the source branch when and if you merge the source branch into the destination branch.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit that was the tip of the source branch at the time the comment was made. ',
    ),
  ),
  'beforeBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full blob ID of the file on which you want to comment on the destination commit.',
    ),
  ),
  'afterBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full blob ID of the file on which you want to comment on the source commit.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe(
      'Location information about the comment on the pull request, including the file name, line number, and whether the version of the file where the comment was made is BEFORE (destination branch) or AFTER (source branch).',
    ),
  ),
  'comments?': type(CommentsSchema).and(
    type('unknown').describe(
      'An array of comment objects. Each comment object contains information about a comment on the pull request.',
    ),
  ),
})
  .describe('Returns information about comments on a pull request.')
  .configure({ ref: 'CommentsForPullRequest' })

export type CommentsForPullRequest = typeof CommentsForPullRequestSchema.infer

export const CommentsForPullRequestDataSchema = type(CommentsForPullRequestSchema)
  .array()
  .configure({ ref: 'CommentsForPullRequestData' })

export type CommentsForPullRequestData = typeof CommentsForPullRequestDataSchema.infer

export const GetCommentsForPullRequestOutputSchema = type({
  'commentsForPullRequestData?': type(CommentsForPullRequestDataSchema).and(
    type('unknown').describe('An array of comment objects on the pull request.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetCommentsForPullRequestOutput' })

export type GetCommentsForPullRequestOutput = typeof GetCommentsForPullRequestOutputSchema.infer

export const GetCommentsForPullRequestInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the pull request.'),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.',
    ),
  ),
}).configure({ ref: 'GetCommentsForPullRequestInput' })

export type GetCommentsForPullRequestInput = typeof GetCommentsForPullRequestInputSchema.infer

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = type('unknown').configure({
  ref: 'RepositoryNotAssociatedWithPullRequestException',
})

export type RepositoryNotAssociatedWithPullRequestException =
  typeof RepositoryNotAssociatedWithPullRequestExceptionSchema.infer

export const GetCommitOutputSchema = type({
  commit: type(CommitSchema).and(
    type('unknown').describe(
      'A commit data type object that contains information about the specified commit.',
    ),
  ),
})
  .describe('Represents the output of a get commit operation.')
  .configure({ ref: 'GetCommitOutput' })

export type GetCommitOutput = typeof GetCommitOutputSchema.infer

export const GetCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to which the commit was made.'),
  ),
  commitId: type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID. Commit IDs are the full SHA ID of the commit.'),
  ),
})
  .describe('Represents the input of a get commit operation.')
  .configure({ ref: 'GetCommitInput' })

export type GetCommitInput = typeof GetCommitInputSchema.infer

export const CommitIdDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'CommitIdDoesNotExistException',
})

export type CommitIdDoesNotExistException = typeof CommitIdDoesNotExistExceptionSchema.infer

export const ModeSchema = type('string').configure({ ref: 'Mode' })

export type Mode = typeof ModeSchema.infer

export const BlobMetadataSchema = type({
  'blobId?': type(ObjectIdSchema).and(type('unknown').describe('The full ID of the blob.')),
  'path?': type(PathSchema).and(
    type('unknown').describe('The path to the blob and associated file name, if any.'),
  ),
  'mode?': type(ModeSchema).and(
    type('unknown').describe(
      '<p>The file mode permissions of the blob. File mode permission codes include:</p> <ul> <li> <p> <code>100644</code> indicates read/write</p> </li> <li> <p> <code>100755</code> indicates read/write/execute</p> </li> <li> <p> <code>160000</code> indicates a submodule</p> </li> <li> <p> <code>120000</code> indicates a symlink</p> </li> </ul>',
    ),
  ),
})
  .describe('Returns information about a specific Git blob object.')
  .configure({ ref: 'BlobMetadata' })

export type BlobMetadata = typeof BlobMetadataSchema.infer

export const DifferenceSchema = type({
  'beforeBlob?': type(BlobMetadataSchema).and(
    type('unknown').describe(
      'Information about a <code>beforeBlob</code> data type object, including the ID, the file mode permission code, and the path.',
    ),
  ),
  'afterBlob?': type(BlobMetadataSchema).and(
    type('unknown').describe(
      'Information about an <code>afterBlob</code> data type object, including the ID, the file mode permission code, and the path.',
    ),
  ),
  'changeType?': type(ChangeTypeEnumSchema).and(
    type('unknown').describe(
      'Whether the change type of the difference is an addition (A), deletion (D), or modification (M).',
    ),
  ),
})
  .describe('Returns information about a set of differences for a commit specifier.')
  .configure({ ref: 'Difference' })

export type Difference = typeof DifferenceSchema.infer

export const DifferenceListSchema = type(DifferenceSchema)
  .array()
  .configure({ ref: 'DifferenceList' })

export type DifferenceList = typeof DifferenceListSchema.infer

export const GetDifferencesOutputSchema = type({
  'differences?': type(DifferenceListSchema).and(
    type('unknown').describe(
      'A data type object that contains information about the differences, including whether the difference is added, modified, or deleted (A, D, M).',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetDifferencesOutput' })

export type GetDifferencesOutput = typeof GetDifferencesOutputSchema.infer

export const LimitSchema = type('number.integer').configure({ ref: 'Limit' })

export type Limit = typeof LimitSchema.infer

export const GetDifferencesInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you want to get differences.'),
  ),
  'beforeCommitSpecifier?': type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
    ),
  ),
  afterCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
    ),
  ),
  'beforePath?': type(PathSchema).and(
    type('unknown').describe(
      'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
    ),
  ),
  'afterPath?': type(PathSchema).and(
    type('unknown').describe(
      'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
    ),
  ),
  'MaxResults?': type(LimitSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetDifferencesInput' })

export type GetDifferencesInput = typeof GetDifferencesInputSchema.infer

export const PathDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'PathDoesNotExistException',
})

export type PathDoesNotExistException = typeof PathDoesNotExistExceptionSchema.infer

export const ObjectSizeSchema = type('number.integer').configure({ ref: 'ObjectSize' })

export type ObjectSize = typeof ObjectSizeSchema.infer

export const GetFileOutputSchema = type({
  commitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit that contains the content returned by GetFile.',
    ),
  ),
  blobId: type(ObjectIdSchema).and(
    type('unknown').describe('The blob ID of the object that represents the file content.'),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the specified file. Returns the name and extension of the file.',
    ),
  ),
  fileMode: type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      '<p>The extrapolated file mode permissions of the blob. Valid values include strings such as EXECUTABLE and not numeric values.</p> <note> <p>The file mode permissions returned by this API are not the standard file mode permission values, such as 100644, but rather extrapolated values. See the supported return values.</p> </note>',
    ),
  ),
  fileSize: type(ObjectSizeSchema).and(
    type('unknown').describe('The size of the contents of the file, in bytes.'),
  ),
  fileContent: type(FileContentSchema).and(
    type('unknown').describe(
      'The base-64 encoded binary data object that represents the content of the file.',
    ),
  ),
}).configure({ ref: 'GetFileOutput' })

export type GetFileOutput = typeof GetFileOutputSchema.infer

export const GetFileInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the file.'),
  ),
  'commitSpecifier?': type(CommitNameSchema).and(
    type('unknown').describe(
      'The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.',
    ),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.',
    ),
  ),
}).configure({ ref: 'GetFileInput' })

export type GetFileInput = typeof GetFileInputSchema.infer

export const FolderSchema = type({
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
    ),
  ),
  'absolutePath?': type(PathSchema).and(
    type('unknown').describe('The fully qualified path of the folder in the repository.'),
  ),
  'relativePath?': type(PathSchema).and(
    type('unknown').describe(
      'The relative path of the specified folder from the folder where the query originated.',
    ),
  ),
})
  .describe('Returns information about a folder in a repository.')
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const FolderListSchema = type(FolderSchema).array().configure({ ref: 'FolderList' })

export type FolderList = typeof FolderListSchema.infer

export const FileSchema = type({
  'blobId?': type(ObjectIdSchema).and(
    type('unknown').describe('The blob ID that contains the file information.'),
  ),
  'absolutePath?': type(PathSchema).and(
    type('unknown').describe('The fully qualified path to the file in the repository.'),
  ),
  'relativePath?': type(PathSchema).and(
    type('unknown').describe(
      'The relative path of the file from the folder where the query originated.',
    ),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
    ),
  ),
})
  .describe('Returns information about a file in a repository.')
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const FileListSchema = type(FileSchema).array().configure({ ref: 'FileList' })

export type FileList = typeof FileListSchema.infer

export const SymbolicLinkSchema = type({
  'blobId?': type(ObjectIdSchema).and(
    type('unknown').describe('The blob ID that contains the information about the symbolic link.'),
  ),
  'absolutePath?': type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the folder that contains the symbolic link.',
    ),
  ),
  'relativePath?': type(PathSchema).and(
    type('unknown').describe(
      'The relative path of the symbolic link from the folder where the query originated.',
    ),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The file mode permissions of the blob that cotains information about the symbolic link.',
    ),
  ),
})
  .describe('Returns information about a symbolic link in a repository folder.')
  .configure({ ref: 'SymbolicLink' })

export type SymbolicLink = typeof SymbolicLinkSchema.infer

export const SymbolicLinkListSchema = type(SymbolicLinkSchema)
  .array()
  .configure({ ref: 'SymbolicLinkList' })

export type SymbolicLinkList = typeof SymbolicLinkListSchema.infer

export const SubModuleSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID that contains the reference to the submodule.'),
  ),
  'absolutePath?': type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the folder that contains the reference to the submodule.',
    ),
  ),
  'relativePath?': type(PathSchema).and(
    type('unknown').describe(
      'The relative path of the submodule from the folder where the query originated.',
    ),
  ),
})
  .describe('Returns information about a submodule reference in a repository folder.')
  .configure({ ref: 'SubModule' })

export type SubModule = typeof SubModuleSchema.infer

export const SubModuleListSchema = type(SubModuleSchema).array().configure({ ref: 'SubModuleList' })

export type SubModuleList = typeof SubModuleListSchema.infer

export const GetFolderOutputSchema = type({
  commitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID used as a reference for the returned version of the folder content.',
    ),
  ),
  folderPath: type(PathSchema).and(
    type('unknown').describe('The fully qualified path of the folder whose contents are returned.'),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
    ),
  ),
  'subFolders?': type(FolderListSchema).and(
    type('unknown').describe('The list of folders that exist under the specified folder, if any.'),
  ),
  'files?': type(FileListSchema).and(
    type('unknown').describe('The list of files in the specified folder, if any.'),
  ),
  'symbolicLinks?': type(SymbolicLinkListSchema).and(
    type('unknown').describe(
      'The list of symbolic links to other files and folders in the specified folder, if any.',
    ),
  ),
  'subModules?': type(SubModuleListSchema).and(
    type('unknown').describe('The list of submodules in the specified folder, if any.'),
  ),
}).configure({ ref: 'GetFolderOutput' })

export type GetFolderOutput = typeof GetFolderOutputSchema.infer

export const GetFolderInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository.'),
  ),
  'commitSpecifier?': type(CommitNameSchema).and(
    type('unknown').describe(
      "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
    ),
  ),
  folderPath: type(PathSchema).and(
    type('unknown').describe(
      'The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ',
    ),
  ),
}).configure({ ref: 'GetFolderInput' })

export type GetFolderInput = typeof GetFolderInputSchema.infer

export const FolderDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'FolderDoesNotExistException',
})

export type FolderDoesNotExistException = typeof FolderDoesNotExistExceptionSchema.infer

export const GetMergeCommitOutputSchema = type({
  'sourceCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the source commit specifier that was used in the merge evaluation.',
    ),
  ),
  'destinationCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    ),
  ),
  'baseCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge base.'),
  ),
  'mergedCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID for the merge commit created when the source branch was merged into the destination branch. If the fast-forward merge strategy was used, there is no merge commit.',
    ),
  ),
}).configure({ ref: 'GetMergeCommitOutput' })

export type GetMergeCommitOutput = typeof GetMergeCommitOutputSchema.infer

export const GetMergeCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the merge commit about which you want to get information.',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
}).configure({ ref: 'GetMergeCommitInput' })

export type GetMergeCommitInput = typeof GetMergeCommitInputSchema.infer

export const IsMergeableSchema = type('boolean').configure({ ref: 'IsMergeable' })

export type IsMergeable = typeof IsMergeableSchema.infer

export const ConflictMetadataListSchema = type(ConflictMetadataSchema)
  .array()
  .configure({ ref: 'ConflictMetadataList' })

export type ConflictMetadataList = typeof ConflictMetadataListSchema.infer

export const GetMergeConflictsOutputSchema = type({
  mergeable: type(IsMergeableSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether the code is mergeable by the specified merge option.',
    ),
  ),
  destinationCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    ),
  ),
  sourceCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the source commit specifier that was used in the merge evaluation.',
    ),
  ),
  'baseCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge base.'),
  ),
  conflictMetadataList: type(ConflictMetadataListSchema).and(
    type('unknown').describe(
      'A list of metadata for any conflicting files. If the specified merge strategy is FAST_FORWARD_MERGE, this list is always empty.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that can be used in a request to return the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetMergeConflictsOutput' })

export type GetMergeConflictsOutput = typeof GetMergeConflictsOutputSchema.infer

export const GetMergeConflictsInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  mergeOption: type(MergeOptionTypeEnumSchema).and(
    type('unknown').describe('The merge option or strategy you want to use to merge the code. '),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'maxConflictFiles?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of files to include in the output.'),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
}).configure({ ref: 'GetMergeConflictsInput' })

export type GetMergeConflictsInput = typeof GetMergeConflictsInputSchema.infer

export const InvalidDestinationCommitSpecifierExceptionSchema = type('unknown').configure({
  ref: 'InvalidDestinationCommitSpecifierException',
})

export type InvalidDestinationCommitSpecifierException =
  typeof InvalidDestinationCommitSpecifierExceptionSchema.infer

export const InvalidSourceCommitSpecifierExceptionSchema = type('unknown').configure({
  ref: 'InvalidSourceCommitSpecifierException',
})

export type InvalidSourceCommitSpecifierException =
  typeof InvalidSourceCommitSpecifierExceptionSchema.infer

export const MergeOptionsSchema = type(MergeOptionTypeEnumSchema)
  .array()
  .configure({ ref: 'MergeOptions' })

export type MergeOptions = typeof MergeOptionsSchema.infer

export const GetMergeOptionsOutputSchema = type({
  mergeOptions: type(MergeOptionsSchema).and(
    type('unknown').describe('The merge option or strategy used to merge the code.'),
  ),
  sourceCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the source commit specifier that was used in the merge evaluation.',
    ),
  ),
  destinationCommitId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    ),
  ),
  baseCommitId: type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge base.'),
  ),
}).configure({ ref: 'GetMergeOptionsOutput' })

export type GetMergeOptionsOutput = typeof GetMergeOptionsOutputSchema.infer

export const GetMergeOptionsInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository that contains the commits about which you want to get merge options.',
    ),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
}).configure({ ref: 'GetMergeOptionsInput' })

export type GetMergeOptionsInput = typeof GetMergeOptionsInputSchema.infer

export const GetPullRequestOutputSchema = type({
  pullRequest: type(PullRequestSchema).and(
    type('unknown').describe('Information about the specified pull request.'),
  ),
}).configure({ ref: 'GetPullRequestOutput' })

export type GetPullRequestOutput = typeof GetPullRequestOutputSchema.infer

export const GetPullRequestInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
}).configure({ ref: 'GetPullRequestInput' })

export type GetPullRequestInput = typeof GetPullRequestInputSchema.infer

export const ApprovalSchema = type({
  'userArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user.'),
  ),
  'approvalState?': type(ApprovalStateSchema).and(
    type('unknown').describe(
      'The state of the approval, APPROVE or REVOKE. REVOKE states are not stored.',
    ),
  ),
})
  .describe('Returns information about a specific approval on a pull request.')
  .configure({ ref: 'Approval' })

export type Approval = typeof ApprovalSchema.infer

export const ApprovalListSchema = type(ApprovalSchema).array().configure({ ref: 'ApprovalList' })

export type ApprovalList = typeof ApprovalListSchema.infer

export const GetPullRequestApprovalStatesOutputSchema = type({
  'approvals?': type(ApprovalListSchema).and(
    type('unknown').describe('Information about users who have approved the pull request.'),
  ),
}).configure({ ref: 'GetPullRequestApprovalStatesOutput' })

export type GetPullRequestApprovalStatesOutput =
  typeof GetPullRequestApprovalStatesOutputSchema.infer

export const GetPullRequestApprovalStatesInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID for the pull request.'),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe('The system-generated ID for the pull request revision.'),
  ),
}).configure({ ref: 'GetPullRequestApprovalStatesInput' })

export type GetPullRequestApprovalStatesInput = typeof GetPullRequestApprovalStatesInputSchema.infer

export const GetPullRequestOverrideStateOutputSchema = type({
  'overridden?': type(OverriddenSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or whether all approval rules still apply (FALSE).',
    ),
  ),
  'overrider?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
    ),
  ),
}).configure({ ref: 'GetPullRequestOverrideStateOutput' })

export type GetPullRequestOverrideStateOutput = typeof GetPullRequestOverrideStateOutputSchema.infer

export const GetPullRequestOverrideStateInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).',
    ),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.',
    ),
  ),
}).configure({ ref: 'GetPullRequestOverrideStateInput' })

export type GetPullRequestOverrideStateInput = typeof GetPullRequestOverrideStateInputSchema.infer

export const GetRepositoryOutputSchema = type({
  'repositoryMetadata?': type(RepositoryMetadataSchema).and(
    type('unknown').describe('Information about the repository.'),
  ),
})
  .describe('Represents the output of a get repository operation.')
  .configure({ ref: 'GetRepositoryOutput' })

export type GetRepositoryOutput = typeof GetRepositoryOutputSchema.infer

export const GetRepositoryInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to get information about.'),
  ),
})
  .describe('Represents the input of a get repository operation.')
  .configure({ ref: 'GetRepositoryInput' })

export type GetRepositoryInput = typeof GetRepositoryInputSchema.infer

export const RepositoryTriggersConfigurationIdSchema = type('string').configure({
  ref: 'RepositoryTriggersConfigurationId',
})

export type RepositoryTriggersConfigurationId = typeof RepositoryTriggersConfigurationIdSchema.infer

export const RepositoryTriggerNameSchema = type('string').configure({
  ref: 'RepositoryTriggerName',
})

export type RepositoryTriggerName = typeof RepositoryTriggerNameSchema.infer

export const RepositoryTriggerCustomDataSchema = type('string').configure({
  ref: 'RepositoryTriggerCustomData',
})

export type RepositoryTriggerCustomData = typeof RepositoryTriggerCustomDataSchema.infer

export const BranchNameListSchema = type(BranchNameSchema)
  .array()
  .configure({ ref: 'BranchNameList' })

export type BranchNameList = typeof BranchNameListSchema.infer

export const RepositoryTriggerEventEnumSchema = type(
  "'all' | 'updateReference' | 'createReference' | 'deleteReference'",
).configure({ ref: 'RepositoryTriggerEventEnum' })

export type RepositoryTriggerEventEnum = typeof RepositoryTriggerEventEnumSchema.infer

export const RepositoryTriggerEventListSchema = type(RepositoryTriggerEventEnumSchema)
  .array()
  .configure({ ref: 'RepositoryTriggerEventList' })

export type RepositoryTriggerEventList = typeof RepositoryTriggerEventListSchema.infer

export const RepositoryTriggerSchema = type({
  name: type(RepositoryTriggerNameSchema).and(type('unknown').describe('The name of the trigger.')),
  destinationArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in Amazon SNS).',
    ),
  ),
  'customData?': type(RepositoryTriggerCustomDataSchema).and(
    type('unknown').describe(
      'Any custom data associated with the trigger to be included in the information sent to the target of the trigger.',
    ),
  ),
  'branches?': type(BranchNameListSchema).and(
    type('unknown').describe(
      '<p>The branches to be included in the trigger configuration. If you specify an empty array, the trigger applies to all branches.</p> <note> <p>Although no content is required in the array, you must include the array itself.</p> </note>',
    ),
  ),
  events: type(RepositoryTriggerEventListSchema).and(
    type('unknown').describe(
      '<p>The repository events that cause the trigger to run actions in another service, such as sending a notification through Amazon SNS. </p> <note> <p>The valid value "all" cannot be used with any other values.</p> </note>',
    ),
  ),
})
  .describe('Information about a trigger for a repository.')
  .configure({ ref: 'RepositoryTrigger' })

export type RepositoryTrigger = typeof RepositoryTriggerSchema.infer

export const RepositoryTriggersListSchema = type(RepositoryTriggerSchema)
  .array()
  .configure({ ref: 'RepositoryTriggersList' })

export type RepositoryTriggersList = typeof RepositoryTriggersListSchema.infer

export const GetRepositoryTriggersOutputSchema = type({
  'configurationId?': type(RepositoryTriggersConfigurationIdSchema).and(
    type('unknown').describe('The system-generated unique ID for the trigger.'),
  ),
  'triggers?': type(RepositoryTriggersListSchema).and(
    type('unknown').describe('The JSON block of configuration information for each trigger.'),
  ),
})
  .describe('Represents the output of a get repository triggers operation.')
  .configure({ ref: 'GetRepositoryTriggersOutput' })

export type GetRepositoryTriggersOutput = typeof GetRepositoryTriggersOutputSchema.infer

export const GetRepositoryTriggersInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository for which the trigger is configured.'),
  ),
})
  .describe('Represents the input of a get repository triggers operation.')
  .configure({ ref: 'GetRepositoryTriggersInput' })

export type GetRepositoryTriggersInput = typeof GetRepositoryTriggersInputSchema.infer

export const ApprovalRuleTemplateNameListSchema = type(ApprovalRuleTemplateNameSchema)
  .array()
  .configure({ ref: 'ApprovalRuleTemplateNameList' })

export type ApprovalRuleTemplateNameList = typeof ApprovalRuleTemplateNameListSchema.infer

export const ListApprovalRuleTemplatesOutputSchema = type({
  'approvalRuleTemplateNames?': type(ApprovalRuleTemplateNameListSchema).and(
    type('unknown').describe(
      'The names of all the approval rule templates found in the AWS Region for your AWS account.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the next results of the operation.',
    ),
  ),
}).configure({ ref: 'ListApprovalRuleTemplatesOutput' })

export type ListApprovalRuleTemplatesOutput = typeof ListApprovalRuleTemplatesOutputSchema.infer

export const ListApprovalRuleTemplatesInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results.',
    ),
  ),
}).configure({ ref: 'ListApprovalRuleTemplatesInput' })

export type ListApprovalRuleTemplatesInput = typeof ListApprovalRuleTemplatesInputSchema.infer

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = type({
  'approvalRuleTemplateNames?': type(ApprovalRuleTemplateNameListSchema).and(
    type('unknown').describe(
      'The names of all approval rule templates associated with the repository.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the next results of the operation.',
    ),
  ),
}).configure({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryOutput' })

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput =
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema.infer

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository for which you want to list all associated approval rule templates.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results.',
    ),
  ),
}).configure({ ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput' })

export type ListAssociatedApprovalRuleTemplatesForRepositoryInput =
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema.infer

export const ListBranchesOutputSchema = type({
  'branches?': type(BranchNameListSchema).and(
    type('unknown').describe('The list of branch names.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('An enumeration token that returns the batch of the results.'),
  ),
})
  .describe('Represents the output of a list branches operation.')
  .configure({ ref: 'ListBranchesOutput' })

export type ListBranchesOutput = typeof ListBranchesOutputSchema.infer

export const ListBranchesInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository that contains the branches.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the results.',
    ),
  ),
})
  .describe('Represents the input of a list branches operation.')
  .configure({ ref: 'ListBranchesInput' })

export type ListBranchesInput = typeof ListBranchesInputSchema.infer

export const PullRequestIdListSchema = type(PullRequestIdSchema)
  .array()
  .configure({ ref: 'PullRequestIdList' })

export type PullRequestIdList = typeof PullRequestIdListSchema.infer

export const ListPullRequestsOutputSchema = type({
  pullRequestIds: type(PullRequestIdListSchema).and(
    type('unknown').describe('The system-generated IDs of the pull requests.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the next results of the operation.',
    ),
  ),
}).configure({ ref: 'ListPullRequestsOutput' })

export type ListPullRequestsOutput = typeof ListPullRequestsOutputSchema.infer

export const ListPullRequestsInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository for which you want to list pull requests.',
    ),
  ),
  'authorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
    ),
  ),
  'pullRequestStatus?': type(PullRequestStatusEnumSchema).and(
    type('unknown').describe(
      'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results.',
    ),
  ),
}).configure({ ref: 'ListPullRequestsInput' })

export type ListPullRequestsInput = typeof ListPullRequestsInputSchema.infer

export const InvalidPullRequestStatusExceptionSchema = type('unknown').configure({
  ref: 'InvalidPullRequestStatusException',
})

export type InvalidPullRequestStatusException = typeof InvalidPullRequestStatusExceptionSchema.infer

export const InvalidAuthorArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidAuthorArnException',
})

export type InvalidAuthorArnException = typeof InvalidAuthorArnExceptionSchema.infer

export const AuthorDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'AuthorDoesNotExistException',
})

export type AuthorDoesNotExistException = typeof AuthorDoesNotExistExceptionSchema.infer

export const RepositoryNameIdPairSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe('The name associated with the repository.'),
  ),
  'repositoryId?': type(RepositoryIdSchema).and(
    type('unknown').describe('The ID associated with the repository.'),
  ),
})
  .describe('Information about a repository name and ID.')
  .configure({ ref: 'RepositoryNameIdPair' })

export type RepositoryNameIdPair = typeof RepositoryNameIdPairSchema.infer

export const RepositoryNameIdPairListSchema = type(RepositoryNameIdPairSchema)
  .array()
  .configure({ ref: 'RepositoryNameIdPairList' })

export type RepositoryNameIdPairList = typeof RepositoryNameIdPairListSchema.infer

export const ListRepositoriesOutputSchema = type({
  'repositories?': type(RepositoryNameIdPairListSchema).and(
    type('unknown').describe('Lists the repositories called by the list repositories operation.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
    ),
  ),
})
  .describe('Represents the output of a list repositories operation.')
  .configure({ ref: 'ListRepositoriesOutput' })

export type ListRepositoriesOutput = typeof ListRepositoriesOutputSchema.infer

export const SortByEnumSchema = type("'repositoryName' | 'lastModifiedDate'").configure({
  ref: 'SortByEnum',
})

export type SortByEnum = typeof SortByEnumSchema.infer

export const OrderEnumSchema = type("'ascending' | 'descending'").configure({ ref: 'OrderEnum' })

export type OrderEnum = typeof OrderEnumSchema.infer

export const ListRepositoriesInputSchema = type({
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
    ),
  ),
  'sortBy?': type(SortByEnumSchema).and(
    type('unknown').describe(
      'The criteria used to sort the results of a list repositories operation.',
    ),
  ),
  'order?': type(OrderEnumSchema).and(
    type('unknown').describe(
      'The order in which to sort the results of a list repositories operation.',
    ),
  ),
})
  .describe('Represents the input of a list repositories operation.')
  .configure({ ref: 'ListRepositoriesInput' })

export type ListRepositoriesInput = typeof ListRepositoriesInputSchema.infer

export const InvalidSortByExceptionSchema = type('unknown').configure({
  ref: 'InvalidSortByException',
})

export type InvalidSortByException = typeof InvalidSortByExceptionSchema.infer

export const InvalidOrderExceptionSchema = type('unknown').configure({
  ref: 'InvalidOrderException',
})

export type InvalidOrderException = typeof InvalidOrderExceptionSchema.infer

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = type({
  'repositoryNames?': type(RepositoryNameListSchema).and(
    type('unknown').describe(
      'A list of repository names that are associated with the specified approval rule template.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the next results of the operation.',
    ),
  ),
}).configure({ ref: 'ListRepositoriesForApprovalRuleTemplateOutput' })

export type ListRepositoriesForApprovalRuleTemplateOutput =
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema.infer

export const ListRepositoriesForApprovalRuleTemplateInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the approval rule template for which you want to list repositories that are associated with that template.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'A non-zero, non-negative integer used to limit the number of returned results.',
    ),
  ),
}).configure({ ref: 'ListRepositoriesForApprovalRuleTemplateInput' })

export type ListRepositoriesForApprovalRuleTemplateInput =
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'A list of tag key and value pairs associated with the specified resource.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that allows the operation to batch the next results of the operation.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ResourceArnSchema = type('string').configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An enumeration token that, when provided in a request, returns the next batch of the results.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ResourceArnRequiredExceptionSchema = type('unknown').configure({
  ref: 'ResourceArnRequiredException',
})

export type ResourceArnRequiredException = typeof ResourceArnRequiredExceptionSchema.infer

export const InvalidResourceArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidResourceArnException',
})

export type InvalidResourceArnException = typeof InvalidResourceArnExceptionSchema.infer

export const MergeBranchesByFastForwardOutputSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge in the destination or target branch.'),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe('The tree ID of the merge in the destination or target branch.'),
  ),
}).configure({ ref: 'MergeBranchesByFastForwardOutput' })

export type MergeBranchesByFastForwardOutput = typeof MergeBranchesByFastForwardOutputSchema.infer

export const MergeBranchesByFastForwardInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you want to merge two branches.'),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  'targetBranch?': type(BranchNameSchema).and(
    type('unknown').describe('The branch where the merge is applied.'),
  ),
}).configure({ ref: 'MergeBranchesByFastForwardInput' })

export type MergeBranchesByFastForwardInput = typeof MergeBranchesByFastForwardInputSchema.infer

export const InvalidTargetBranchExceptionSchema = type('unknown').configure({
  ref: 'InvalidTargetBranchException',
})

export type InvalidTargetBranchException = typeof InvalidTargetBranchExceptionSchema.infer

export const MergeBranchesBySquashOutputSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge in the destination or target branch.'),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe('The tree ID of the merge in the destination or target branch.'),
  ),
}).configure({ ref: 'MergeBranchesBySquashOutput' })

export type MergeBranchesBySquashOutput = typeof MergeBranchesBySquashOutputSchema.infer

export const MergeBranchesBySquashInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you want to merge two branches.'),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  'targetBranch?': type(BranchNameSchema).and(
    type('unknown').describe('The branch where the merge is applied. '),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address of the person merging the branches. This information is used in the commit information for the merge.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe('The commit message for the merge.'),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'conflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
}).configure({ ref: 'MergeBranchesBySquashInput' })

export type MergeBranchesBySquashInput = typeof MergeBranchesBySquashInputSchema.infer

export const MergeBranchesByThreeWayOutputSchema = type({
  'commitId?': type(ObjectIdSchema).and(
    type('unknown').describe('The commit ID of the merge in the destination or target branch.'),
  ),
  'treeId?': type(ObjectIdSchema).and(
    type('unknown').describe('The tree ID of the merge in the destination or target branch.'),
  ),
}).configure({ ref: 'MergeBranchesByThreeWayOutput' })

export type MergeBranchesByThreeWayOutput = typeof MergeBranchesByThreeWayOutputSchema.infer

export const MergeBranchesByThreeWayInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where you want to merge two branches.'),
  ),
  sourceCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  destinationCommitSpecifier: type(CommitNameSchema).and(
    type('unknown').describe(
      'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    ),
  ),
  'targetBranch?': type(BranchNameSchema).and(
    type('unknown').describe('The branch where the merge is applied. '),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address of the person merging the branches. This information is used in the commit information for the merge.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The commit message to include in the commit information for the merge.',
    ),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'conflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
}).configure({ ref: 'MergeBranchesByThreeWayInput' })

export type MergeBranchesByThreeWayInput = typeof MergeBranchesByThreeWayInputSchema.infer

export const MergePullRequestByFastForwardOutputSchema = type({
  'pullRequest?': type(PullRequestSchema).and(
    type('unknown').describe('Information about the specified pull request, including the merge.'),
  ),
}).configure({ ref: 'MergePullRequestByFastForwardOutput' })

export type MergePullRequestByFastForwardOutput =
  typeof MergePullRequestByFastForwardOutputSchema.infer

export const MergePullRequestByFastForwardInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  'sourceCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
    ),
  ),
}).configure({ ref: 'MergePullRequestByFastForwardInput' })

export type MergePullRequestByFastForwardInput =
  typeof MergePullRequestByFastForwardInputSchema.infer

export const TipOfSourceReferenceIsDifferentExceptionSchema = type('unknown').configure({
  ref: 'TipOfSourceReferenceIsDifferentException',
})

export type TipOfSourceReferenceIsDifferentException =
  typeof TipOfSourceReferenceIsDifferentExceptionSchema.infer

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = type('unknown').configure({
  ref: 'PullRequestApprovalRulesNotSatisfiedException',
})

export type PullRequestApprovalRulesNotSatisfiedException =
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema.infer

export const MergePullRequestBySquashOutputSchema = type({
  'pullRequest?': PullRequestSchema,
}).configure({ ref: 'MergePullRequestBySquashOutput' })

export type MergePullRequestBySquashOutput = typeof MergePullRequestBySquashOutputSchema.infer

export const MergePullRequestBySquashInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  'sourceCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
    ),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The commit message to include in the commit information for the merge.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address of the person merging the branches. This information is used in the commit information for the merge.',
    ),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'conflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
}).configure({ ref: 'MergePullRequestBySquashInput' })

export type MergePullRequestBySquashInput = typeof MergePullRequestBySquashInputSchema.infer

export const MergePullRequestByThreeWayOutputSchema = type({
  'pullRequest?': PullRequestSchema,
}).configure({ ref: 'MergePullRequestByThreeWayOutput' })

export type MergePullRequestByThreeWayOutput = typeof MergePullRequestByThreeWayOutputSchema.infer

export const MergePullRequestByThreeWayInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository where the pull request was created.'),
  ),
  'sourceCommitId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
    ),
  ),
  'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
    type('unknown').describe(
      'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
    ),
  ),
  'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
    type('unknown').describe(
      'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'The commit message to include in the commit information for the merge.',
    ),
  ),
  'authorName?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address of the person merging the branches. This information is used in the commit information for the merge.',
    ),
  ),
  'keepEmptyFolders?': type(KeepEmptyFoldersSchema).and(
    type('unknown').describe(
      'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
    ),
  ),
  'conflictResolution?': type(ConflictResolutionSchema).and(
    type('unknown').describe(
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
    ),
  ),
}).configure({ ref: 'MergePullRequestByThreeWayInput' })

export type MergePullRequestByThreeWayInput = typeof MergePullRequestByThreeWayInputSchema.infer

export const OverridePullRequestApprovalRulesInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.',
    ),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.',
    ),
  ),
  overrideStatus: type(OverrideStatusSchema).and(
    type('unknown').describe(
      'Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.',
    ),
  ),
}).configure({ ref: 'OverridePullRequestApprovalRulesInput' })

export type OverridePullRequestApprovalRulesInput =
  typeof OverridePullRequestApprovalRulesInputSchema.infer

export const InvalidOverrideStatusExceptionSchema = type('unknown').configure({
  ref: 'InvalidOverrideStatusException',
})

export type InvalidOverrideStatusException = typeof InvalidOverrideStatusExceptionSchema.infer

export const OverrideStatusRequiredExceptionSchema = type('unknown').configure({
  ref: 'OverrideStatusRequiredException',
})

export type OverrideStatusRequiredException = typeof OverrideStatusRequiredExceptionSchema.infer

export const OverrideAlreadySetExceptionSchema = type('unknown').configure({
  ref: 'OverrideAlreadySetException',
})

export type OverrideAlreadySetException = typeof OverrideAlreadySetExceptionSchema.infer

export const PostCommentForComparedCommitOutputSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you posted a comment on the comparison between commits.',
    ),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'In the directionality you established, the full commit ID of the before commit.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'In the directionality you established, the full commit ID of the after commit.',
    ),
  ),
  'beforeBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'In the directionality you established, the blob ID of the before blob.',
    ),
  ),
  'afterBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'In the directionality you established, the blob ID of the after blob.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe(
      'The location of the comment in the comparison between the two commits.',
    ),
  ),
  'comment?': type(CommentSchema).and(
    type('unknown').describe('The content of the comment you posted.'),
  ),
}).configure({ ref: 'PostCommentForComparedCommitOutput' })

export type PostCommentForComparedCommitOutput =
  typeof PostCommentForComparedCommitOutputSchema.infer

export const PostCommentForComparedCommitInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to post a comment on the comparison between commits.',
    ),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.',
    ),
  ),
  afterCommitId: type(CommitIdSchema).and(
    type('unknown').describe(
      'To establish the directionality of the comparison, the full commit ID of the after commit.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe('The location of the comparison where you want to comment.'),
  ),
  content: type(ContentSchema).and(
    type('unknown').describe('The content of the comment you want to make.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
    ),
  ),
}).configure({ ref: 'PostCommentForComparedCommitInput' })

export type PostCommentForComparedCommitInput = typeof PostCommentForComparedCommitInputSchema.infer

export const CommentContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'CommentContentRequiredException',
})

export type CommentContentRequiredException = typeof CommentContentRequiredExceptionSchema.infer

export const CommentContentSizeLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'CommentContentSizeLimitExceededException',
})

export type CommentContentSizeLimitExceededException =
  typeof CommentContentSizeLimitExceededExceptionSchema.infer

export const InvalidFileLocationExceptionSchema = type('unknown').configure({
  ref: 'InvalidFileLocationException',
})

export type InvalidFileLocationException = typeof InvalidFileLocationExceptionSchema.infer

export const InvalidRelativeFileVersionEnumExceptionSchema = type('unknown').configure({
  ref: 'InvalidRelativeFileVersionEnumException',
})

export type InvalidRelativeFileVersionEnumException =
  typeof InvalidRelativeFileVersionEnumExceptionSchema.infer

export const InvalidFilePositionExceptionSchema = type('unknown').configure({
  ref: 'InvalidFilePositionException',
})

export type InvalidFilePositionException = typeof InvalidFilePositionExceptionSchema.infer

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = type('unknown').configure({
  ref: 'BeforeCommitIdAndAfterCommitIdAreSameException',
})

export type BeforeCommitIdAndAfterCommitIdAreSameException =
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema.infer

export const PostCommentForPullRequestOutputSchema = type({
  'repositoryName?': type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you posted a comment on a pull request.',
    ),
  ),
  'pullRequestId?': type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request. '),
  ),
  'beforeCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the source branch used to create the pull request, or in the case of an updated pull request, the full commit ID of the commit used to update the pull request.',
    ),
  ),
  'afterCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the destination branch where the pull request is merged.',
    ),
  ),
  'beforeBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'In the directionality of the pull request, the blob ID of the before blob.',
    ),
  ),
  'afterBlobId?': type(ObjectIdSchema).and(
    type('unknown').describe(
      'In the directionality of the pull request, the blob ID of the after blob.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe('The location of the change where you posted your comment.'),
  ),
  'comment?': type(CommentSchema).and(
    type('unknown').describe('The content of the comment you posted.'),
  ),
}).configure({ ref: 'PostCommentForPullRequestOutput' })

export type PostCommentForPullRequestOutput = typeof PostCommentForPullRequestOutputSchema.infer

export const PostCommentForPullRequestInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to post a comment on a pull request.',
    ),
  ),
  beforeCommitId: type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
    ),
  ),
  afterCommitId: type(CommitIdSchema).and(
    type('unknown').describe(
      'The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.',
    ),
  ),
  'location?': type(LocationSchema).and(
    type('unknown').describe(
      'The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.',
    ),
  ),
  content: type(ContentSchema).and(
    type('unknown').describe('The content of your comment on the change.'),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
    ),
  ),
}).configure({ ref: 'PostCommentForPullRequestInput' })

export type PostCommentForPullRequestInput = typeof PostCommentForPullRequestInputSchema.infer

export const PostCommentReplyOutputSchema = type({
  'comment?': type(CommentSchema).and(
    type('unknown').describe('Information about the reply to a comment.'),
  ),
}).configure({ ref: 'PostCommentReplyOutput' })

export type PostCommentReplyOutput = typeof PostCommentReplyOutputSchema.infer

export const PostCommentReplyInputSchema = type({
  inReplyTo: type(CommentIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
    ),
  ),
  content: type(ContentSchema).and(
    type('unknown').describe('The contents of your reply to a comment.'),
  ),
}).configure({ ref: 'PostCommentReplyInput' })

export type PostCommentReplyInput = typeof PostCommentReplyInputSchema.infer

export const PutCommentReactionInputSchema = type({
  commentId: type(CommentIdSchema).and(
    type('unknown').describe(
      'The ID of the comment to which you want to add or update a reaction.',
    ),
  ),
  reactionValue: type(ReactionValueSchema).and(
    type('unknown').describe(
      'The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table">AWS CodeCommit User Guide</a>.',
    ),
  ),
}).configure({ ref: 'PutCommentReactionInput' })

export type PutCommentReactionInput = typeof PutCommentReactionInputSchema.infer

export const InvalidReactionValueExceptionSchema = type('unknown').configure({
  ref: 'InvalidReactionValueException',
})

export type InvalidReactionValueException = typeof InvalidReactionValueExceptionSchema.infer

export const ReactionValueRequiredExceptionSchema = type('unknown').configure({
  ref: 'ReactionValueRequiredException',
})

export type ReactionValueRequiredException = typeof ReactionValueRequiredExceptionSchema.infer

export const ReactionLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ReactionLimitExceededException',
})

export type ReactionLimitExceededException = typeof ReactionLimitExceededExceptionSchema.infer

export const PutFileOutputSchema = type({
  commitId: type(ObjectIdSchema).and(
    type('unknown').describe('The full SHA ID of the commit that contains this file change.'),
  ),
  blobId: type(ObjectIdSchema).and(
    type('unknown').describe('The ID of the blob, which is its SHA-1 pointer.'),
  ),
  treeId: type(ObjectIdSchema).and(
    type('unknown').describe(
      'The full SHA-1 pointer of the tree information for the commit that contains this file change.',
    ),
  ),
}).configure({ ref: 'PutFileOutput' })

export type PutFileOutput = typeof PutFileOutputSchema.infer

export const PutFileInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to add or update the file.',
    ),
  ),
  branchName: type(BranchNameSchema).and(
    type('unknown').describe(
      'The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.',
    ),
  ),
  fileContent: type(FileContentSchema).and(
    type('unknown').describe('The content of the file, in binary object format. '),
  ),
  filePath: type(PathSchema).and(
    type('unknown').describe(
      '<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>',
    ),
  ),
  'fileMode?': type(FileModeTypeEnumSchema).and(
    type('unknown').describe(
      'The file mode permissions of the blob. Valid file mode permissions are listed here.',
    ),
  ),
  'parentCommitId?': type(CommitIdSchema).and(
    type('unknown').describe(
      '<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>',
    ),
  ),
  'commitMessage?': type(MessageSchema).and(
    type('unknown').describe(
      'A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.',
    ),
  ),
  'email?': type(EmailSchema).and(
    type('unknown').describe('An email address for the person adding or updating the file.'),
  ),
}).configure({ ref: 'PutFileInput' })

export type PutFileInput = typeof PutFileInputSchema.infer

export const FileContentRequiredExceptionSchema = type('unknown').configure({
  ref: 'FileContentRequiredException',
})

export type FileContentRequiredException = typeof FileContentRequiredExceptionSchema.infer

export const SameFileContentExceptionSchema = type('unknown').configure({
  ref: 'SameFileContentException',
})

export type SameFileContentException = typeof SameFileContentExceptionSchema.infer

export const PutRepositoryTriggersOutputSchema = type({
  'configurationId?': type(RepositoryTriggersConfigurationIdSchema).and(
    type('unknown').describe('The system-generated unique ID for the create or update operation.'),
  ),
})
  .describe('Represents the output of a put repository triggers operation.')
  .configure({ ref: 'PutRepositoryTriggersOutput' })

export type PutRepositoryTriggersOutput = typeof PutRepositoryTriggersOutputSchema.infer

export const PutRepositoryTriggersInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository where you want to create or update the trigger.',
    ),
  ),
  triggers: type(RepositoryTriggersListSchema).and(
    type('unknown').describe('The JSON block of configuration information for each trigger.'),
  ),
})
  .describe('Represents the input of a put repository triggers operation.')
  .configure({ ref: 'PutRepositoryTriggersInput' })

export type PutRepositoryTriggersInput = typeof PutRepositoryTriggersInputSchema.infer

export const RepositoryTriggersListRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryTriggersListRequiredException',
})

export type RepositoryTriggersListRequiredException =
  typeof RepositoryTriggersListRequiredExceptionSchema.infer

export const MaximumRepositoryTriggersExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumRepositoryTriggersExceededException',
})

export type MaximumRepositoryTriggersExceededException =
  typeof MaximumRepositoryTriggersExceededExceptionSchema.infer

export const InvalidRepositoryTriggerNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerNameException',
})

export type InvalidRepositoryTriggerNameException =
  typeof InvalidRepositoryTriggerNameExceptionSchema.infer

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerDestinationArnException',
})

export type InvalidRepositoryTriggerDestinationArnException =
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema.infer

export const InvalidRepositoryTriggerRegionExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerRegionException',
})

export type InvalidRepositoryTriggerRegionException =
  typeof InvalidRepositoryTriggerRegionExceptionSchema.infer

export const InvalidRepositoryTriggerCustomDataExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerCustomDataException',
})

export type InvalidRepositoryTriggerCustomDataException =
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema.infer

export const MaximumBranchesExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumBranchesExceededException',
})

export type MaximumBranchesExceededException = typeof MaximumBranchesExceededExceptionSchema.infer

export const InvalidRepositoryTriggerBranchNameExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerBranchNameException',
})

export type InvalidRepositoryTriggerBranchNameException =
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema.infer

export const InvalidRepositoryTriggerEventsExceptionSchema = type('unknown').configure({
  ref: 'InvalidRepositoryTriggerEventsException',
})

export type InvalidRepositoryTriggerEventsException =
  typeof InvalidRepositoryTriggerEventsExceptionSchema.infer

export const RepositoryTriggerNameRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryTriggerNameRequiredException',
})

export type RepositoryTriggerNameRequiredException =
  typeof RepositoryTriggerNameRequiredExceptionSchema.infer

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryTriggerDestinationArnRequiredException',
})

export type RepositoryTriggerDestinationArnRequiredException =
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema.infer

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryTriggerBranchNameListRequiredException',
})

export type RepositoryTriggerBranchNameListRequiredException =
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema.infer

export const RepositoryTriggerEventsListRequiredExceptionSchema = type('unknown').configure({
  ref: 'RepositoryTriggerEventsListRequiredException',
})

export type RepositoryTriggerEventsListRequiredException =
  typeof RepositoryTriggerEventsListRequiredExceptionSchema.infer

export const TagResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
    ),
  ),
  tags: type(TagsMapSchema).and(
    type('unknown').describe('The key-value pair to use when tagging this repository.'),
  ),
}).configure({ ref: 'TagResourceInput' })

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const TagsMapRequiredExceptionSchema = type('unknown').configure({
  ref: 'TagsMapRequiredException',
})

export type TagsMapRequiredException = typeof TagsMapRequiredExceptionSchema.infer

export const RepositoryTriggerNameListSchema = type(RepositoryTriggerNameSchema)
  .array()
  .configure({ ref: 'RepositoryTriggerNameList' })

export type RepositoryTriggerNameList = typeof RepositoryTriggerNameListSchema.infer

export const RepositoryTriggerExecutionFailureMessageSchema = type('string').configure({
  ref: 'RepositoryTriggerExecutionFailureMessage',
})

export type RepositoryTriggerExecutionFailureMessage =
  typeof RepositoryTriggerExecutionFailureMessageSchema.infer

export const RepositoryTriggerExecutionFailureSchema = type({
  'trigger?': type(RepositoryTriggerNameSchema).and(
    type('unknown').describe('The name of the trigger that did not run.'),
  ),
  'failureMessage?': type(RepositoryTriggerExecutionFailureMessageSchema).and(
    type('unknown').describe('Message information about the trigger that did not run.'),
  ),
})
  .describe('A trigger failed to run.')
  .configure({ ref: 'RepositoryTriggerExecutionFailure' })

export type RepositoryTriggerExecutionFailure = typeof RepositoryTriggerExecutionFailureSchema.infer

export const RepositoryTriggerExecutionFailureListSchema = type(
  RepositoryTriggerExecutionFailureSchema,
)
  .array()
  .configure({ ref: 'RepositoryTriggerExecutionFailureList' })

export type RepositoryTriggerExecutionFailureList =
  typeof RepositoryTriggerExecutionFailureListSchema.infer

export const TestRepositoryTriggersOutputSchema = type({
  'successfulExecutions?': type(RepositoryTriggerNameListSchema).and(
    type('unknown').describe(
      'The list of triggers that were successfully tested. This list provides the names of the triggers that were successfully tested, separated by commas.',
    ),
  ),
  'failedExecutions?': type(RepositoryTriggerExecutionFailureListSchema).and(
    type('unknown').describe(
      'The list of triggers that were not tested. This list provides the names of the triggers that could not be tested, separated by commas.',
    ),
  ),
})
  .describe('Represents the output of a test repository triggers operation.')
  .configure({ ref: 'TestRepositoryTriggersOutput' })

export type TestRepositoryTriggersOutput = typeof TestRepositoryTriggersOutputSchema.infer

export const TestRepositoryTriggersInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository in which to test the triggers.'),
  ),
  triggers: type(RepositoryTriggersListSchema).and(
    type('unknown').describe('The list of triggers to test.'),
  ),
})
  .describe('Represents the input of a test repository triggers operation.')
  .configure({ ref: 'TestRepositoryTriggersInput' })

export type TestRepositoryTriggersInput = typeof TestRepositoryTriggersInputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagKeysListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeysList' })

export type TagKeysList = typeof TagKeysListSchema.infer

export const UntagResourceInputSchema = type({
  resourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to which you want to remove tags.',
    ),
  ),
  tagKeys: type(TagKeysListSchema).and(
    type('unknown').describe('The tag key for each tag that you want to remove from the resource.'),
  ),
}).configure({ ref: 'UntagResourceInput' })

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const TagKeysListRequiredExceptionSchema = type('unknown').configure({
  ref: 'TagKeysListRequiredException',
})

export type TagKeysListRequiredException = typeof TagKeysListRequiredExceptionSchema.infer

export const InvalidTagKeysListExceptionSchema = type('unknown').configure({
  ref: 'InvalidTagKeysListException',
})

export type InvalidTagKeysListException = typeof InvalidTagKeysListExceptionSchema.infer

export const UpdateApprovalRuleTemplateContentOutputSchema = type({
  approvalRuleTemplate: ApprovalRuleTemplateSchema,
}).configure({ ref: 'UpdateApprovalRuleTemplateContentOutput' })

export type UpdateApprovalRuleTemplateContentOutput =
  typeof UpdateApprovalRuleTemplateContentOutputSchema.infer

export const UpdateApprovalRuleTemplateContentInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the approval rule template where you want to update the content of the rule. ',
    ),
  ),
  newRuleContent: type(ApprovalRuleTemplateContentSchema).and(
    type('unknown').describe(
      'The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.',
    ),
  ),
  'existingRuleContentSha256?': type(RuleContentSha256Schema).and(
    type('unknown').describe(
      'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
    ),
  ),
}).configure({ ref: 'UpdateApprovalRuleTemplateContentInput' })

export type UpdateApprovalRuleTemplateContentInput =
  typeof UpdateApprovalRuleTemplateContentInputSchema.infer

export const InvalidRuleContentSha256ExceptionSchema = type('unknown').configure({
  ref: 'InvalidRuleContentSha256Exception',
})

export type InvalidRuleContentSha256Exception = typeof InvalidRuleContentSha256ExceptionSchema.infer

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = type({
  approvalRuleTemplate: type(ApprovalRuleTemplateSchema).and(
    type('unknown').describe('The structure and content of the updated approval rule template.'),
  ),
}).configure({ ref: 'UpdateApprovalRuleTemplateDescriptionOutput' })

export type UpdateApprovalRuleTemplateDescriptionOutput =
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema.infer

export const UpdateApprovalRuleTemplateDescriptionInputSchema = type({
  approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe(
      'The name of the template for which you want to update the description.',
    ),
  ),
  approvalRuleTemplateDescription: type(ApprovalRuleTemplateDescriptionSchema).and(
    type('unknown').describe('The updated description of the approval rule template.'),
  ),
}).configure({ ref: 'UpdateApprovalRuleTemplateDescriptionInput' })

export type UpdateApprovalRuleTemplateDescriptionInput =
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema.infer

export const UpdateApprovalRuleTemplateNameOutputSchema = type({
  approvalRuleTemplate: type(ApprovalRuleTemplateSchema).and(
    type('unknown').describe('The structure and content of the updated approval rule template.'),
  ),
}).configure({ ref: 'UpdateApprovalRuleTemplateNameOutput' })

export type UpdateApprovalRuleTemplateNameOutput =
  typeof UpdateApprovalRuleTemplateNameOutputSchema.infer

export const UpdateApprovalRuleTemplateNameInputSchema = type({
  oldApprovalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The current name of the approval rule template.'),
  ),
  newApprovalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
    type('unknown').describe('The new name you want to apply to the approval rule template.'),
  ),
}).configure({ ref: 'UpdateApprovalRuleTemplateNameInput' })

export type UpdateApprovalRuleTemplateNameInput =
  typeof UpdateApprovalRuleTemplateNameInputSchema.infer

export const UpdateCommentOutputSchema = type({
  'comment?': type(CommentSchema).and(
    type('unknown').describe('Information about the updated comment.'),
  ),
}).configure({ ref: 'UpdateCommentOutput' })

export type UpdateCommentOutput = typeof UpdateCommentOutputSchema.infer

export const UpdateCommentInputSchema = type({
  commentId: type(CommentIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    ),
  ),
  content: type(ContentSchema).and(
    type('unknown').describe('The updated content to replace the existing content of the comment.'),
  ),
}).configure({ ref: 'UpdateCommentInput' })

export type UpdateCommentInput = typeof UpdateCommentInputSchema.infer

export const CommentNotCreatedByCallerExceptionSchema = type('unknown').configure({
  ref: 'CommentNotCreatedByCallerException',
})

export type CommentNotCreatedByCallerException =
  typeof CommentNotCreatedByCallerExceptionSchema.infer

export const UpdateDefaultBranchInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe('The name of the repository to set or change the default branch for.'),
  ),
  defaultBranchName: type(BranchNameSchema).and(
    type('unknown').describe('The name of the branch to set as the default.'),
  ),
})
  .describe('Represents the input of an update default branch operation.')
  .configure({ ref: 'UpdateDefaultBranchInput' })

export type UpdateDefaultBranchInput = typeof UpdateDefaultBranchInputSchema.infer

export const UpdatePullRequestApprovalRuleContentOutputSchema = type({
  approvalRule: type(ApprovalRuleSchema).and(
    type('unknown').describe('Information about the updated approval rule.'),
  ),
}).configure({ ref: 'UpdatePullRequestApprovalRuleContentOutput' })

export type UpdatePullRequestApprovalRuleContentOutput =
  typeof UpdatePullRequestApprovalRuleContentOutputSchema.infer

export const UpdatePullRequestApprovalRuleContentInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request.'),
  ),
  approvalRuleName: type(ApprovalRuleNameSchema).and(
    type('unknown').describe('The name of the approval rule you want to update.'),
  ),
  'existingRuleContentSha256?': type(RuleContentSha256Schema).and(
    type('unknown').describe(
      'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
    ),
  ),
  newRuleContent: type(ApprovalRuleContentSchema).and(
    type('unknown').describe(
      '<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    ),
  ),
}).configure({ ref: 'UpdatePullRequestApprovalRuleContentInput' })

export type UpdatePullRequestApprovalRuleContentInput =
  typeof UpdatePullRequestApprovalRuleContentInputSchema.infer

export const ApprovalRuleDoesNotExistExceptionSchema = type('unknown').configure({
  ref: 'ApprovalRuleDoesNotExistException',
})

export type ApprovalRuleDoesNotExistException = typeof ApprovalRuleDoesNotExistExceptionSchema.infer

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = type('unknown').configure({
  ref: 'CannotModifyApprovalRuleFromTemplateException',
})

export type CannotModifyApprovalRuleFromTemplateException =
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema.infer

export const UpdatePullRequestApprovalStateInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe('The system-generated ID of the pull request.'),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe('The system-generated ID of the revision.'),
  ),
  approvalState: type(ApprovalStateSchema).and(
    type('unknown').describe('The approval state to associate with the user on the pull request.'),
  ),
}).configure({ ref: 'UpdatePullRequestApprovalStateInput' })

export type UpdatePullRequestApprovalStateInput =
  typeof UpdatePullRequestApprovalStateInputSchema.infer

export const InvalidApprovalStateExceptionSchema = type('unknown').configure({
  ref: 'InvalidApprovalStateException',
})

export type InvalidApprovalStateException = typeof InvalidApprovalStateExceptionSchema.infer

export const ApprovalStateRequiredExceptionSchema = type('unknown').configure({
  ref: 'ApprovalStateRequiredException',
})

export type ApprovalStateRequiredException = typeof ApprovalStateRequiredExceptionSchema.infer

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = type('unknown').configure({
  ref: 'PullRequestCannotBeApprovedByAuthorException',
})

export type PullRequestCannotBeApprovedByAuthorException =
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema.infer

export const MaximumNumberOfApprovalsExceededExceptionSchema = type('unknown').configure({
  ref: 'MaximumNumberOfApprovalsExceededException',
})

export type MaximumNumberOfApprovalsExceededException =
  typeof MaximumNumberOfApprovalsExceededExceptionSchema.infer

export const UpdatePullRequestDescriptionOutputSchema = type({
  pullRequest: type(PullRequestSchema).and(
    type('unknown').describe('Information about the updated pull request.'),
  ),
}).configure({ ref: 'UpdatePullRequestDescriptionOutput' })

export type UpdatePullRequestDescriptionOutput =
  typeof UpdatePullRequestDescriptionOutputSchema.infer

export const UpdatePullRequestDescriptionInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  description: type(DescriptionSchema).and(
    type('unknown').describe(
      'The updated content of the description for the pull request. This content replaces the existing description.',
    ),
  ),
}).configure({ ref: 'UpdatePullRequestDescriptionInput' })

export type UpdatePullRequestDescriptionInput = typeof UpdatePullRequestDescriptionInputSchema.infer

export const UpdatePullRequestStatusOutputSchema = type({
  pullRequest: type(PullRequestSchema).and(
    type('unknown').describe('Information about the pull request.'),
  ),
}).configure({ ref: 'UpdatePullRequestStatusOutput' })

export type UpdatePullRequestStatusOutput = typeof UpdatePullRequestStatusOutputSchema.infer

export const UpdatePullRequestStatusInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  pullRequestStatus: type(PullRequestStatusEnumSchema).and(
    type('unknown').describe(
      'The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.',
    ),
  ),
}).configure({ ref: 'UpdatePullRequestStatusInput' })

export type UpdatePullRequestStatusInput = typeof UpdatePullRequestStatusInputSchema.infer

export const InvalidPullRequestStatusUpdateExceptionSchema = type('unknown').configure({
  ref: 'InvalidPullRequestStatusUpdateException',
})

export type InvalidPullRequestStatusUpdateException =
  typeof InvalidPullRequestStatusUpdateExceptionSchema.infer

export const PullRequestStatusRequiredExceptionSchema = type('unknown').configure({
  ref: 'PullRequestStatusRequiredException',
})

export type PullRequestStatusRequiredException =
  typeof PullRequestStatusRequiredExceptionSchema.infer

export const UpdatePullRequestTitleOutputSchema = type({
  pullRequest: type(PullRequestSchema).and(
    type('unknown').describe('Information about the updated pull request.'),
  ),
}).configure({ ref: 'UpdatePullRequestTitleOutput' })

export type UpdatePullRequestTitleOutput = typeof UpdatePullRequestTitleOutputSchema.infer

export const UpdatePullRequestTitleInputSchema = type({
  pullRequestId: type(PullRequestIdSchema).and(
    type('unknown').describe(
      'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    ),
  ),
  title: type(TitleSchema).and(
    type('unknown').describe(
      'The updated title of the pull request. This replaces the existing title.',
    ),
  ),
}).configure({ ref: 'UpdatePullRequestTitleInput' })

export type UpdatePullRequestTitleInput = typeof UpdatePullRequestTitleInputSchema.infer

export const UpdateRepositoryDescriptionInputSchema = type({
  repositoryName: type(RepositoryNameSchema).and(
    type('unknown').describe(
      'The name of the repository to set or change the comment or description for.',
    ),
  ),
  'repositoryDescription?': type(RepositoryDescriptionSchema).and(
    type('unknown').describe(
      'The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.',
    ),
  ),
})
  .describe('Represents the input of an update repository description operation.')
  .configure({ ref: 'UpdateRepositoryDescriptionInput' })

export type UpdateRepositoryDescriptionInput = typeof UpdateRepositoryDescriptionInputSchema.infer

export const UpdateRepositoryNameInputSchema = type({
  oldName: type(RepositoryNameSchema).and(
    type('unknown').describe('The current name of the repository.'),
  ),
  newName: type(RepositoryNameSchema).and(
    type('unknown').describe('The new name for the repository.'),
  ),
})
  .describe('Represents the input of an update repository description operation.')
  .configure({ ref: 'UpdateRepositoryNameInput' })

export type UpdateRepositoryNameInput = typeof UpdateRepositoryNameInputSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
