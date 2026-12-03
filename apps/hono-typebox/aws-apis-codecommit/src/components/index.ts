import { Type, type Static } from 'typebox'

export const ApprovalRuleTemplateNameSchema = Type.String({ minLength: 1, maxLength: 100 })

export type ApprovalRuleTemplateName = Static<typeof ApprovalRuleTemplateNameSchema>

export const RepositoryNameSchema = Type.String({
  pattern: '[\\w\\.-]+',
  minLength: 1,
  maxLength: 100,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({ description: 'The name for the approval rule template. ' }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description: 'The name of the repository that you want to associate with the template.',
    }),
  ]),
})

export type AssociateApprovalRuleTemplateWithRepositoryInput = Static<
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema
>

export const ApprovalRuleTemplateNameRequiredExceptionSchema = Type.Any()

export type ApprovalRuleTemplateNameRequiredException = Static<
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateNameExceptionSchema = Type.Any()

export type InvalidApprovalRuleTemplateNameException = Static<
  typeof InvalidApprovalRuleTemplateNameExceptionSchema
>

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = Type.Any()

export type ApprovalRuleTemplateDoesNotExistException = Static<
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema
>

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = Type.Any()

export type MaximumRuleTemplatesAssociatedWithRepositoryException = Static<
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema
>

export const RepositoryNameRequiredExceptionSchema = Type.Any()

export type RepositoryNameRequiredException = Static<typeof RepositoryNameRequiredExceptionSchema>

export const InvalidRepositoryNameExceptionSchema = Type.Any()

export type InvalidRepositoryNameException = Static<typeof InvalidRepositoryNameExceptionSchema>

export const RepositoryDoesNotExistExceptionSchema = Type.Any()

export type RepositoryDoesNotExistException = Static<typeof RepositoryDoesNotExistExceptionSchema>

export const EncryptionIntegrityChecksFailedExceptionSchema = Type.Any()

export type EncryptionIntegrityChecksFailedException = Static<
  typeof EncryptionIntegrityChecksFailedExceptionSchema
>

export const EncryptionKeyAccessDeniedExceptionSchema = Type.Any()

export type EncryptionKeyAccessDeniedException = Static<
  typeof EncryptionKeyAccessDeniedExceptionSchema
>

export const EncryptionKeyDisabledExceptionSchema = Type.Any()

export type EncryptionKeyDisabledException = Static<typeof EncryptionKeyDisabledExceptionSchema>

export const EncryptionKeyNotFoundExceptionSchema = Type.Any()

export type EncryptionKeyNotFoundException = Static<typeof EncryptionKeyNotFoundExceptionSchema>

export const EncryptionKeyUnavailableExceptionSchema = Type.Any()

export type EncryptionKeyUnavailableException = Static<
  typeof EncryptionKeyUnavailableExceptionSchema
>

export const RepositoryNameListSchema = Type.Array(RepositoryNameSchema)

export type RepositoryNameList = Static<typeof RepositoryNameListSchema>

export const ErrorCodeSchema = Type.String()

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String()

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository where the association was not made.' }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'An error code that specifies whether the repository name was not valid or not found.',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'An error message that provides details about why the repository name was not found or not valid.',
        }),
      ]),
    ),
  },
  {
    description:
      'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  },
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = Type.Array(
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = Type.Object({
  associatedRepositoryNames: Type.Intersect([
    RepositoryNameListSchema,
    Type.Any({
      description:
        'A list of names of the repositories that have been associated with the template.',
    }),
  ]),
  errors: Type.Intersect([
    BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema,
    Type.Any({
      description:
        'A list of any errors that might have occurred while attempting to create the association between the template and the repositories.',
    }),
  ]),
})

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description: 'The name of the template you want to associate with one or more repositories.',
    }),
  ]),
  repositoryNames: Type.Intersect([
    RepositoryNameListSchema,
    Type.Any({
      description:
        '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
    }),
  ]),
})

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema
>

export const RepositoryNamesRequiredExceptionSchema = Type.Any()

export type RepositoryNamesRequiredException = Static<typeof RepositoryNamesRequiredExceptionSchema>

export const MaximumRepositoryNamesExceededExceptionSchema = Type.Any()

export type MaximumRepositoryNamesExceededException = Static<
  typeof MaximumRepositoryNamesExceededExceptionSchema
>

export const PathSchema = Type.String()

export type Path = Static<typeof PathSchema>

export const FileSizeSchema = Type.Integer()

export type FileSize = Static<typeof FileSizeSchema>

export const FileSizesSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        FileSizeSchema,
        Type.Any({ description: 'The size of a file in the source of a merge or pull request.' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        FileSizeSchema,
        Type.Any({
          description: 'The size of a file in the destination of a merge or pull request.',
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        FileSizeSchema,
        Type.Any({ description: 'The size of a file in the base of a merge or pull request.' }),
      ]),
    ),
  },
  { description: 'Information about the size of files in a merge or pull request.' },
)

export type FileSizes = Static<typeof FileSizesSchema>

export const FileModeTypeEnumSchema = Type.Union([
  Type.Literal('EXECUTABLE'),
  Type.Literal('NORMAL'),
  Type.Literal('SYMLINK'),
])

export type FileModeTypeEnum = Static<typeof FileModeTypeEnumSchema>

export const FileModesSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description: 'The file mode of a file in the source of a merge or pull request.',
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description: 'The file mode of a file in the destination of a merge or pull request.',
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description: 'The file mode of a file in the base of a merge or pull request.',
        }),
      ]),
    ),
  },
  { description: 'Information about file modes in a merge or pull request.' },
)

export type FileModes = Static<typeof FileModesSchema>

export const ObjectTypeEnumSchema = Type.Union([
  Type.Literal('FILE'),
  Type.Literal('DIRECTORY'),
  Type.Literal('GIT_LINK'),
  Type.Literal('SYMBOLIC_LINK'),
])

export type ObjectTypeEnum = Static<typeof ObjectTypeEnumSchema>

export const ObjectTypesSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        ObjectTypeEnumSchema,
        Type.Any({ description: 'The type of the object in the source branch.' }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        ObjectTypeEnumSchema,
        Type.Any({ description: 'The type of the object in the destination branch.' }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        ObjectTypeEnumSchema,
        Type.Any({ description: 'The type of the object in the base commit of the merge.' }),
      ]),
    ),
  },
  { description: 'Information about the type of an object in a merge operation.' },
)

export type ObjectTypes = Static<typeof ObjectTypesSchema>

export const NumberOfConflictsSchema = Type.Integer()

export type NumberOfConflicts = Static<typeof NumberOfConflictsSchema>

export const CapitalBooleanSchema = Type.Boolean()

export type CapitalBoolean = Static<typeof CapitalBooleanSchema>

export const IsBinaryFileSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        CapitalBooleanSchema,
        Type.Any({
          description:
            'The binary or non-binary status of file in the source of a merge or pull request.',
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        CapitalBooleanSchema,
        Type.Any({
          description:
            'The binary or non-binary status of a file in the destination of a merge or pull request.',
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        CapitalBooleanSchema,
        Type.Any({
          description:
            'The binary or non-binary status of a file in the base of a merge or pull request.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information about whether a file is binary or textual in a merge or pull request operation.',
  },
)

export type IsBinaryFile = Static<typeof IsBinaryFileSchema>

export const IsContentConflictSchema = Type.Boolean()

export type IsContentConflict = Static<typeof IsContentConflictSchema>

export const IsFileModeConflictSchema = Type.Boolean()

export type IsFileModeConflict = Static<typeof IsFileModeConflictSchema>

export const IsObjectTypeConflictSchema = Type.Boolean()

export type IsObjectTypeConflict = Static<typeof IsObjectTypeConflictSchema>

export const ChangeTypeEnumSchema = Type.Union([
  Type.Literal('A'),
  Type.Literal('M'),
  Type.Literal('D'),
])

export type ChangeTypeEnum = Static<typeof ChangeTypeEnumSchema>

export const MergeOperationsSchema = Type.Object(
  {
    source: Type.Optional(
      Type.Intersect([
        ChangeTypeEnumSchema,
        Type.Any({
          description:
            'The operation (add, modify, or delete) on a file in the source of a merge or pull request.',
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        ChangeTypeEnumSchema,
        Type.Any({
          description: 'The operation on a file in the destination of a merge or pull request.',
        }),
      ]),
    ),
  },
  { description: 'Information about the file operation conflicts in a merge operation.' },
)

export type MergeOperations = Static<typeof MergeOperationsSchema>

export const ConflictMetadataSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The path of the file that contains conflicts.' }),
      ]),
    ),
    fileSizes: Type.Optional(
      Type.Intersect([
        FileSizesSchema,
        Type.Any({
          description:
            'The file sizes of the file in the source, destination, and base of the merge.',
        }),
      ]),
    ),
    fileModes: Type.Optional(
      Type.Intersect([
        FileModesSchema,
        Type.Any({
          description:
            'The file modes of the file in the source, destination, and base of the merge.',
        }),
      ]),
    ),
    objectTypes: Type.Optional(
      Type.Intersect([
        ObjectTypesSchema,
        Type.Any({
          description: 'Information about any object type conflicts in a merge operation.',
        }),
      ]),
    ),
    numberOfConflicts: Type.Optional(
      Type.Intersect([
        NumberOfConflictsSchema,
        Type.Any({
          description:
            'The number of conflicts, including both hunk conflicts and metadata conflicts.',
        }),
      ]),
    ),
    isBinaryFile: Type.Optional(
      Type.Intersect([
        IsBinaryFileSchema,
        Type.Any({
          description:
            'A boolean value (true or false) indicating whether the file is binary or textual in the source, destination, and base of the merge.',
        }),
      ]),
    ),
    contentConflict: Type.Optional(
      Type.Intersect([
        IsContentConflictSchema,
        Type.Any({
          description:
            'A boolean value indicating whether there are conflicts in the content of a file.',
        }),
      ]),
    ),
    fileModeConflict: Type.Optional(
      Type.Intersect([
        IsFileModeConflictSchema,
        Type.Any({
          description:
            'A boolean value indicating whether there are conflicts in the file mode of a file.',
        }),
      ]),
    ),
    objectTypeConflict: Type.Optional(
      Type.Intersect([
        IsObjectTypeConflictSchema,
        Type.Any({
          description:
            'A boolean value (true or false) indicating whether there are conflicts between the branches in the object type of a file, folder, or submodule.',
        }),
      ]),
    ),
    mergeOperations: Type.Optional(
      Type.Intersect([
        MergeOperationsSchema,
        Type.Any({
          description:
            'Whether an add, modify, or delete operation caused the conflict between the source and destination of the merge.',
        }),
      ]),
    ),
  },
  { description: 'Information about the metadata for a conflict in a merge operation.' },
)

export type ConflictMetadata = Static<typeof ConflictMetadataSchema>

export const IsHunkConflictSchema = Type.Boolean()

export type IsHunkConflict = Static<typeof IsHunkConflictSchema>

export const LineNumberSchema = Type.Integer()

export type LineNumber = Static<typeof LineNumberSchema>

export const HunkContentSchema = Type.String()

export type HunkContent = Static<typeof HunkContentSchema>

export const MergeHunkDetailSchema = Type.Object(
  {
    startLine: Type.Optional(
      Type.Intersect([
        LineNumberSchema,
        Type.Any({ description: 'The start position of the hunk in the merge result.' }),
      ]),
    ),
    endLine: Type.Optional(
      Type.Intersect([
        LineNumberSchema,
        Type.Any({ description: 'The end position of the hunk in the merge result.' }),
      ]),
    ),
    hunkContent: Type.Optional(
      Type.Intersect([
        HunkContentSchema,
        Type.Any({
          description:
            'The base-64 encoded content of the hunk merged region that might contain a conflict.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information about the details of a merge hunk that contains a conflict in a merge or pull request operation.',
  },
)

export type MergeHunkDetail = Static<typeof MergeHunkDetailSchema>

export const MergeHunkSchema = Type.Object(
  {
    isConflict: Type.Optional(
      Type.Intersect([
        IsHunkConflictSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether a combination of hunks contains a conflict. Conflicts occur when the same file or the same lines in a file were modified in both the source and destination of a merge or pull request. Valid values include true, false, and null. True when the hunk represents a conflict and one or more files contains a line conflict. File mode conflicts in a merge do not set this to true.',
        }),
      ]),
    ),
    source: Type.Optional(
      Type.Intersect([
        MergeHunkDetailSchema,
        Type.Any({
          description: 'Information about the merge hunk in the source of a merge or pull request.',
        }),
      ]),
    ),
    destination: Type.Optional(
      Type.Intersect([
        MergeHunkDetailSchema,
        Type.Any({
          description:
            'Information about the merge hunk in the destination of a merge or pull request.',
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        MergeHunkDetailSchema,
        Type.Any({
          description: 'Information about the merge hunk in the base of a merge or pull request.',
        }),
      ]),
    ),
  },
  { description: 'Information about merge hunks in a merge or pull request operation.' },
)

export type MergeHunk = Static<typeof MergeHunkSchema>

export const MergeHunksSchema = Type.Array(MergeHunkSchema)

export type MergeHunks = Static<typeof MergeHunksSchema>

export const ConflictSchema = Type.Object(
  {
    conflictMetadata: Type.Optional(
      Type.Intersect([
        ConflictMetadataSchema,
        Type.Any({ description: 'Metadata about a conflict in a merge operation.' }),
      ]),
    ),
    mergeHunks: Type.Optional(
      Type.Intersect([
        MergeHunksSchema,
        Type.Any({
          description:
            'A list of hunks that contain the differences between files or lines causing the conflict.',
        }),
      ]),
    ),
  },
  { description: 'Information about conflicts in a merge operation.' },
)

export type Conflict = Static<typeof ConflictSchema>

export const ConflictsSchema = Type.Array(ConflictSchema)

export type Conflicts = Static<typeof ConflictsSchema>

export const NextTokenSchema = Type.String()

export type NextToken = Static<typeof NextTokenSchema>

export const ExceptionNameSchema = Type.String()

export type ExceptionName = Static<typeof ExceptionNameSchema>

export const MessageSchema = Type.String()

export type Message = Static<typeof MessageSchema>

export const BatchDescribeMergeConflictsErrorSchema = Type.Object(
  {
    filePath: Type.Intersect([PathSchema, Type.Any({ description: 'The path to the file.' })]),
    exceptionName: Type.Intersect([
      ExceptionNameSchema,
      Type.Any({ description: 'The name of the exception.' }),
    ]),
    message: Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'The message provided by the exception.' }),
    ]),
  },
  { description: 'Returns information about errors in a BatchDescribeMergeConflicts operation.' },
)

export type BatchDescribeMergeConflictsError = Static<typeof BatchDescribeMergeConflictsErrorSchema>

export const BatchDescribeMergeConflictsErrorsSchema = Type.Array(
  BatchDescribeMergeConflictsErrorSchema,
)

export type BatchDescribeMergeConflictsErrors = Static<
  typeof BatchDescribeMergeConflictsErrorsSchema
>

export const ObjectIdSchema = Type.String()

export type ObjectId = Static<typeof ObjectIdSchema>

export const BatchDescribeMergeConflictsOutputSchema = Type.Object({
  conflicts: Type.Intersect([
    ConflictsSchema,
    Type.Any({
      description:
        'A list of conflicts for each file, including the conflict metadata and the hunks of the differences between the files.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
  errors: Type.Optional(
    Type.Intersect([
      BatchDescribeMergeConflictsErrorsSchema,
      Type.Any({
        description:
          'A list of any errors returned while describing the merge conflicts for each file.',
      }),
    ]),
  ),
  destinationCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    }),
  ]),
  sourceCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
    }),
  ]),
  baseCommitId: Type.Optional(
    Type.Intersect([ObjectIdSchema, Type.Any({ description: 'The commit ID of the merge base.' })]),
  ),
})

export type BatchDescribeMergeConflictsOutput = Static<
  typeof BatchDescribeMergeConflictsOutputSchema
>

export const CommitNameSchema = Type.String()

export type CommitName = Static<typeof CommitNameSchema>

export const MergeOptionTypeEnumSchema = Type.Union([
  Type.Literal('FAST_FORWARD_MERGE'),
  Type.Literal('SQUASH_MERGE'),
  Type.Literal('THREE_WAY_MERGE'),
])

export type MergeOptionTypeEnum = Static<typeof MergeOptionTypeEnumSchema>

export const MaxResultsSchema = Type.Integer()

export type MaxResults = Static<typeof MaxResultsSchema>

export const FilePathsSchema = Type.Array(PathSchema)

export type FilePaths = Static<typeof FilePathsSchema>

export const ConflictDetailLevelTypeEnumSchema = Type.Union([
  Type.Literal('FILE_LEVEL'),
  Type.Literal('LINE_LEVEL'),
])

export type ConflictDetailLevelTypeEnum = Static<typeof ConflictDetailLevelTypeEnumSchema>

export const ConflictResolutionStrategyTypeEnumSchema = Type.Union([
  Type.Literal('NONE'),
  Type.Literal('ACCEPT_SOURCE'),
  Type.Literal('ACCEPT_DESTINATION'),
  Type.Literal('AUTOMERGE'),
])

export type ConflictResolutionStrategyTypeEnum = Static<
  typeof ConflictResolutionStrategyTypeEnumSchema
>

export const BatchDescribeMergeConflictsInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository that contains the merge conflicts you want to review.',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  mergeOption: Type.Intersect([
    MergeOptionTypeEnumSchema,
    Type.Any({ description: 'The merge option or strategy you want to use to merge the code.' }),
  ]),
  maxMergeHunks: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of merge hunks to include in the output.' }),
    ]),
  ),
  maxConflictFiles: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of files to include in the output.' }),
    ]),
  ),
  filePaths: Type.Optional(
    Type.Intersect([
      FilePathsSchema,
      Type.Any({
        description:
          'The path of the target files used to describe the conflicts. If not specified, the default is all conflict files.',
      }),
    ]),
  ),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
})

export type BatchDescribeMergeConflictsInput = Static<typeof BatchDescribeMergeConflictsInputSchema>

export const MergeOptionRequiredExceptionSchema = Type.Any()

export type MergeOptionRequiredException = Static<typeof MergeOptionRequiredExceptionSchema>

export const InvalidMergeOptionExceptionSchema = Type.Any()

export type InvalidMergeOptionException = Static<typeof InvalidMergeOptionExceptionSchema>

export const InvalidContinuationTokenExceptionSchema = Type.Any()

export type InvalidContinuationTokenException = Static<
  typeof InvalidContinuationTokenExceptionSchema
>

export const CommitRequiredExceptionSchema = Type.Any()

export type CommitRequiredException = Static<typeof CommitRequiredExceptionSchema>

export const CommitDoesNotExistExceptionSchema = Type.Any()

export type CommitDoesNotExistException = Static<typeof CommitDoesNotExistExceptionSchema>

export const InvalidCommitExceptionSchema = Type.Any()

export type InvalidCommitException = Static<typeof InvalidCommitExceptionSchema>

export const TipsDivergenceExceededExceptionSchema = Type.Any()

export type TipsDivergenceExceededException = Static<typeof TipsDivergenceExceededExceptionSchema>

export const InvalidMaxConflictFilesExceptionSchema = Type.Any()

export type InvalidMaxConflictFilesException = Static<typeof InvalidMaxConflictFilesExceptionSchema>

export const InvalidMaxMergeHunksExceptionSchema = Type.Any()

export type InvalidMaxMergeHunksException = Static<typeof InvalidMaxMergeHunksExceptionSchema>

export const InvalidConflictDetailLevelExceptionSchema = Type.Any()

export type InvalidConflictDetailLevelException = Static<
  typeof InvalidConflictDetailLevelExceptionSchema
>

export const InvalidConflictResolutionStrategyExceptionSchema = Type.Any()

export type InvalidConflictResolutionStrategyException = Static<
  typeof InvalidConflictResolutionStrategyExceptionSchema
>

export const MaximumFileContentToLoadExceededExceptionSchema = Type.Any()

export type MaximumFileContentToLoadExceededException = Static<
  typeof MaximumFileContentToLoadExceededExceptionSchema
>

export const MaximumItemsToCompareExceededExceptionSchema = Type.Any()

export type MaximumItemsToCompareExceededException = Static<
  typeof MaximumItemsToCompareExceededExceptionSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({
          description:
            'The name of the repository where the association with the template was not able to be removed.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'An error code that specifies whether the repository name was not valid or not found.',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'An error message that provides details about why the repository name was either not found or not valid.',
        }),
      ]),
    ),
  },
  {
    description:
      'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  },
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = Type.Array(
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = Type.Object({
  disassociatedRepositoryNames: Type.Intersect([
    RepositoryNameListSchema,
    Type.Any({
      description:
        'A list of repository names that have had their association with the template removed.',
    }),
  ]),
  errors: Type.Intersect([
    BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema,
    Type.Any({
      description:
        'A list of any errors that might have occurred while attempting to remove the association between the template and the repositories.',
    }),
  ]),
})

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description:
        'The name of the template that you want to disassociate from one or more repositories.',
    }),
  ]),
  repositoryNames: Type.Intersect([
    RepositoryNameListSchema,
    Type.Any({
      description:
        '<p>The repository names that you want to disassociate from the approval rule template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
    }),
  ]),
})

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema
>

export const ParentListSchema = Type.Array(ObjectIdSchema)

export type ParentList = Static<typeof ParentListSchema>

export const NameSchema = Type.String()

export type Name = Static<typeof NameSchema>

export const EmailSchema = Type.String()

export type Email = Static<typeof EmailSchema>

export const DateSchema = Type.String()

export type Date = Static<typeof DateSchema>

export const UserInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the user who made the specified commit.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description: 'The email address associated with the user who made the commit, if any.',
        }),
      ]),
    ),
    date: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date when the specified commit was commited, in timestamp format with GMT offset.',
        }),
      ]),
    ),
  },
  { description: 'Information about the user who made a specified commit.' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AdditionalDataSchema = Type.String()

export type AdditionalData = Static<typeof AdditionalDataSchema>

export const CommitSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The full SHA ID of the specified commit. ' }),
      ]),
    ),
    treeId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'Tree information for the specified commit.' }),
      ]),
    ),
    parents: Type.Optional(
      Type.Intersect([
        ParentListSchema,
        Type.Any({
          description:
            'A list of parent commits for the specified commit. Each parent commit ID is the full commit ID.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({ description: 'The commit message associated with the specified commit.' }),
      ]),
    ),
    author: Type.Optional(
      Type.Intersect([
        UserInfoSchema,
        Type.Any({
          description:
            'Information about the author of the specified commit. Information includes the date in timestamp format with GMT offset, the name of the author, and the email address for the author, as configured in Git.',
        }),
      ]),
    ),
    committer: Type.Optional(
      Type.Intersect([
        UserInfoSchema,
        Type.Any({
          description:
            '<p>Information about the person who committed the specified commit, also known as the committer. Information includes the date in timestamp format with GMT offset, the name of the committer, and the email address for the committer, as configured in Git.</p> <p>For more information about the difference between an author and a committer in Git, see <a href="http://git-scm.com/book/ch2-3.html">Viewing the Commit History</a> in Pro Git by Scott Chacon and Ben Straub.</p>',
        }),
      ]),
    ),
    additionalData: Type.Optional(
      Type.Intersect([
        AdditionalDataSchema,
        Type.Any({ description: 'Any other data associated with the specified commit.' }),
      ]),
    ),
  },
  { description: 'Returns information about a specific commit.' },
)

export type Commit = Static<typeof CommitSchema>

export const CommitObjectsListSchema = Type.Array(CommitSchema)

export type CommitObjectsList = Static<typeof CommitObjectsListSchema>

export const BatchGetCommitsErrorSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description: 'A commit ID that either could not be found or was not in a valid format.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'An error code that specifies whether the commit ID was not valid or not found.',
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'An error message that provides detail about why the commit ID either was not found or was not valid.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about errors in a BatchGetCommits operation.' },
)

export type BatchGetCommitsError = Static<typeof BatchGetCommitsErrorSchema>

export const BatchGetCommitsErrorsListSchema = Type.Array(BatchGetCommitsErrorSchema)

export type BatchGetCommitsErrorsList = Static<typeof BatchGetCommitsErrorsListSchema>

export const BatchGetCommitsOutputSchema = Type.Object({
  commits: Type.Optional(
    Type.Intersect([
      CommitObjectsListSchema,
      Type.Any({
        description:
          'An array of commit data type objects, each of which contains information about a specified commit.',
      }),
    ]),
  ),
  errors: Type.Optional(
    Type.Intersect([
      BatchGetCommitsErrorsListSchema,
      Type.Any({
        description:
          'Returns any commit IDs for which information could not be found. For example, if one of the commit IDs was a shortened SHA ID or that commit was not found in the specified repository, the ID returns an error object with more information.',
      }),
    ]),
  ),
})

export type BatchGetCommitsOutput = Static<typeof BatchGetCommitsOutputSchema>

export const CommitIdsInputListSchema = Type.Array(ObjectIdSchema)

export type CommitIdsInputList = Static<typeof CommitIdsInputListSchema>

export const BatchGetCommitsInputSchema = Type.Object({
  commitIds: Type.Intersect([
    CommitIdsInputListSchema,
    Type.Any({
      description:
        '<p>The full commit IDs of the commits to get information about.</p> <note> <p>You must supply the full SHA IDs of each commit. You cannot use shortened SHA IDs.</p> </note>',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository that contains the commits.' }),
  ]),
})

export type BatchGetCommitsInput = Static<typeof BatchGetCommitsInputSchema>

export const CommitIdsListRequiredExceptionSchema = Type.Any()

export type CommitIdsListRequiredException = Static<typeof CommitIdsListRequiredExceptionSchema>

export const CommitIdsLimitExceededExceptionSchema = Type.Any()

export type CommitIdsLimitExceededException = Static<typeof CommitIdsLimitExceededExceptionSchema>

export const AccountIdSchema = Type.String()

export type AccountId = Static<typeof AccountIdSchema>

export const RepositoryIdSchema = Type.String()

export type RepositoryId = Static<typeof RepositoryIdSchema>

export const RepositoryDescriptionSchema = Type.String({ maxLength: 1000 })

export type RepositoryDescription = Static<typeof RepositoryDescriptionSchema>

export const BranchNameSchema = Type.String({ minLength: 1, maxLength: 256 })

export type BranchName = Static<typeof BranchNameSchema>

export const LastModifiedDateSchema = Type.String({ format: 'date-time' })

export type LastModifiedDate = Static<typeof LastModifiedDateSchema>

export const CreationDateSchema = Type.String({ format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const CloneUrlHttpSchema = Type.String()

export type CloneUrlHttp = Static<typeof CloneUrlHttpSchema>

export const CloneUrlSshSchema = Type.String()

export type CloneUrlSsh = Static<typeof CloneUrlSshSchema>

export const ArnSchema = Type.String()

export type Arn = Static<typeof ArnSchema>

export const RepositoryMetadataSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the AWS account associated with the repository.' }),
      ]),
    ),
    repositoryId: Type.Optional(
      Type.Intersect([RepositoryIdSchema, Type.Any({ description: 'The ID of the repository.' })]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([RepositoryNameSchema, Type.Any({ description: "The repository's name." })]),
    ),
    repositoryDescription: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({ description: 'A comment or description about the repository.' }),
      ]),
    ),
    defaultBranch: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({ description: "The repository's default branch name." }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({
          description: 'The date and time the repository was last modified, in timestamp format.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description: 'The date and time the repository was created, in timestamp format.',
        }),
      ]),
    ),
    cloneUrlHttp: Type.Optional(
      Type.Intersect([
        CloneUrlHttpSchema,
        Type.Any({ description: 'The URL to use for cloning the repository over HTTPS.' }),
      ]),
    ),
    cloneUrlSsh: Type.Optional(
      Type.Intersect([
        CloneUrlSshSchema,
        Type.Any({ description: 'The URL to use for cloning the repository over SSH.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the repository.' }),
      ]),
    ),
  },
  { description: 'Information about a repository.' },
)

export type RepositoryMetadata = Static<typeof RepositoryMetadataSchema>

export const RepositoryMetadataListSchema = Type.Array(RepositoryMetadataSchema)

export type RepositoryMetadataList = Static<typeof RepositoryMetadataListSchema>

export const RepositoryNotFoundListSchema = Type.Array(RepositoryNameSchema)

export type RepositoryNotFoundList = Static<typeof RepositoryNotFoundListSchema>

export const BatchGetRepositoriesOutputSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Intersect([
        RepositoryMetadataListSchema,
        Type.Any({
          description: 'A list of repositories returned by the batch get repositories operation.',
        }),
      ]),
    ),
    repositoriesNotFound: Type.Optional(
      Type.Intersect([
        RepositoryNotFoundListSchema,
        Type.Any({
          description:
            'Returns a list of repository names for which information could not be found.',
        }),
      ]),
    ),
  },
  { description: 'Represents the output of a batch get repositories operation.' },
)

export type BatchGetRepositoriesOutput = Static<typeof BatchGetRepositoriesOutputSchema>

export const BatchGetRepositoriesInputSchema = Type.Object(
  {
    repositoryNames: Type.Intersect([
      RepositoryNameListSchema,
      Type.Any({
        description:
          '<p>The names of the repositories to get information about.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
      }),
    ]),
  },
  { description: 'Represents the input of a batch get repositories operation.' },
)

export type BatchGetRepositoriesInput = Static<typeof BatchGetRepositoriesInputSchema>

export const ApprovalRuleTemplateIdSchema = Type.String()

export type ApprovalRuleTemplateId = Static<typeof ApprovalRuleTemplateIdSchema>

export const ApprovalRuleTemplateDescriptionSchema = Type.String({ minLength: 0, maxLength: 1000 })

export type ApprovalRuleTemplateDescription = Static<typeof ApprovalRuleTemplateDescriptionSchema>

export const ApprovalRuleTemplateContentSchema = Type.String({ minLength: 1, maxLength: 3000 })

export type ApprovalRuleTemplateContent = Static<typeof ApprovalRuleTemplateContentSchema>

export const RuleContentSha256Schema = Type.String()

export type RuleContentSha256 = Static<typeof RuleContentSha256Schema>

export const ApprovalRuleTemplateSchema = Type.Object(
  {
    approvalRuleTemplateId: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateIdSchema,
        Type.Any({ description: 'The system-generated ID of the approval rule template.' }),
      ]),
    ),
    approvalRuleTemplateName: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateNameSchema,
        Type.Any({ description: 'The name of the approval rule template.' }),
      ]),
    ),
    approvalRuleTemplateDescription: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateDescriptionSchema,
        Type.Any({ description: 'The description of the approval rule template.' }),
      ]),
    ),
    approvalRuleTemplateContent: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateContentSchema,
        Type.Any({ description: 'The content of the approval rule template.' }),
      ]),
    ),
    ruleContentSha256: Type.Optional(
      Type.Intersect([
        RuleContentSha256Schema,
        Type.Any({
          description: 'The SHA-256 hash signature for the content of the approval rule template.',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({
          description:
            'The date the approval rule template was most recently changed, in timestamp format.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description: 'The date the approval rule template was created, in timestamp format.',
        }),
      ]),
    ),
    lastModifiedUser: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule template.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about an approval rule template.' },
)

export type ApprovalRuleTemplate = Static<typeof ApprovalRuleTemplateSchema>

export const CreateApprovalRuleTemplateOutputSchema = Type.Object({
  approvalRuleTemplate: Type.Intersect([
    ApprovalRuleTemplateSchema,
    Type.Any({ description: 'The content and structure of the created approval rule template.' }),
  ]),
})

export type CreateApprovalRuleTemplateOutput = Static<typeof CreateApprovalRuleTemplateOutputSchema>

export const CreateApprovalRuleTemplateInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description:
        'The name of the approval rule template. Provide descriptive names, because this name is applied to the approval rules created automatically in associated repositories.',
    }),
  ]),
  approvalRuleTemplateContent: Type.Intersect([
    ApprovalRuleTemplateContentSchema,
    Type.Any({
      description:
        '<p>The content of the approval rule that is created on pull requests in associated repositories. If you specify one or more destination references (branches), approval rules are created in an associated repository only if their destination references (branches) match those specified in the template.</p> <note> <p>When you create the content of the approval rule template, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    }),
  ]),
  approvalRuleTemplateDescription: Type.Optional(
    Type.Intersect([
      ApprovalRuleTemplateDescriptionSchema,
      Type.Any({
        description:
          'The description of the approval rule template. Consider providing a description that explains what this template does and when it might be appropriate to associate it with repositories.',
      }),
    ]),
  ),
})

export type CreateApprovalRuleTemplateInput = Static<typeof CreateApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = Type.Any()

export type ApprovalRuleTemplateNameAlreadyExistsException = Static<
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleTemplateContentRequiredExceptionSchema = Type.Any()

export type ApprovalRuleTemplateContentRequiredException = Static<
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateContentExceptionSchema = Type.Any()

export type InvalidApprovalRuleTemplateContentException = Static<
  typeof InvalidApprovalRuleTemplateContentExceptionSchema
>

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = Type.Any()

export type InvalidApprovalRuleTemplateDescriptionException = Static<
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema
>

export const NumberOfRuleTemplatesExceededExceptionSchema = Type.Any()

export type NumberOfRuleTemplatesExceededException = Static<
  typeof NumberOfRuleTemplatesExceededExceptionSchema
>

export const CommitIdSchema = Type.String()

export type CommitId = Static<typeof CommitIdSchema>

export const CreateBranchInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository in which you want to create the new branch.',
      }),
    ]),
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The name of the new branch to create.' }),
    ]),
    commitId: Type.Intersect([
      CommitIdSchema,
      Type.Any({ description: 'The ID of the commit to point the new branch to.' }),
    ]),
  },
  { description: 'Represents the input of a create branch operation.' },
)

export type CreateBranchInput = Static<typeof CreateBranchInputSchema>

export const BranchNameRequiredExceptionSchema = Type.Any()

export type BranchNameRequiredException = Static<typeof BranchNameRequiredExceptionSchema>

export const BranchNameExistsExceptionSchema = Type.Any()

export type BranchNameExistsException = Static<typeof BranchNameExistsExceptionSchema>

export const InvalidBranchNameExceptionSchema = Type.Any()

export type InvalidBranchNameException = Static<typeof InvalidBranchNameExceptionSchema>

export const CommitIdRequiredExceptionSchema = Type.Any()

export type CommitIdRequiredException = Static<typeof CommitIdRequiredExceptionSchema>

export const InvalidCommitIdExceptionSchema = Type.Any()

export type InvalidCommitIdException = Static<typeof InvalidCommitIdExceptionSchema>

export const FileMetadataSchema = Type.Object(
  {
    absolutePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The full path to the file to be added or updated, including the name of the file.',
        }),
      ]),
    ),
    blobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The blob ID that contains the file information.' }),
      ]),
    ),
    fileMode: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description:
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
        }),
      ]),
    ),
  },
  { description: 'A file to be added, updated, or deleted as part of a commit.' },
)

export type FileMetadata = Static<typeof FileMetadataSchema>

export const FilesMetadataSchema = Type.Array(FileMetadataSchema)

export type FilesMetadata = Static<typeof FilesMetadataSchema>

export const CreateCommitOutputSchema = Type.Object({
  commitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'The full commit ID of the commit that contains your committed file changes.',
      }),
    ]),
  ),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full SHA-1 pointer of the tree information for the commit that contains the commited file changes.',
      }),
    ]),
  ),
  filesAdded: Type.Optional(
    Type.Intersect([
      FilesMetadataSchema,
      Type.Any({ description: 'The files added as part of the committed file changes.' }),
    ]),
  ),
  filesUpdated: Type.Optional(
    Type.Intersect([
      FilesMetadataSchema,
      Type.Any({ description: 'The files updated as part of the commited file changes.' }),
    ]),
  ),
  filesDeleted: Type.Optional(
    Type.Intersect([
      FilesMetadataSchema,
      Type.Any({ description: 'The files deleted as part of the committed file changes.' }),
    ]),
  ),
})

export type CreateCommitOutput = Static<typeof CreateCommitOutputSchema>

export const KeepEmptyFoldersSchema = Type.Boolean()

export type KeepEmptyFolders = Static<typeof KeepEmptyFoldersSchema>

export const FileContentSchema = Type.String({ maxLength: 6291456 })

export type FileContent = Static<typeof FileContentSchema>

export const IsMoveSchema = Type.Boolean()

export type IsMove = Static<typeof IsMoveSchema>

export const SourceFileSpecifierSchema = Type.Object(
  {
    filePath: Type.Intersect([
      PathSchema,
      Type.Any({ description: 'The full path to the file, including the name of the file.' }),
    ]),
    isMove: Type.Optional(
      Type.Intersect([
        IsMoveSchema,
        Type.Any({ description: 'Whether to remove the source file from the parent commit.' }),
      ]),
    ),
  },
  { description: 'Information about a source file that is part of changes made in a commit.' },
)

export type SourceFileSpecifier = Static<typeof SourceFileSpecifierSchema>

export const PutFileEntrySchema = Type.Object(
  {
    filePath: Type.Intersect([
      PathSchema,
      Type.Any({
        description: 'The full path to the file in the repository, including the name of the file.',
      }),
    ]),
    fileMode: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description:
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
        }),
      ]),
    ),
    fileContent: Type.Optional(
      Type.Intersect([
        FileContentSchema,
        Type.Any({ description: 'The content of the file, if a source file is not specified.' }),
      ]),
    ),
    sourceFile: Type.Optional(
      Type.Intersect([
        SourceFileSpecifierSchema,
        Type.Any({
          description:
            'The name and full path of the file that contains the changes you want to make as part of the commit, if you are not providing the file content directly.',
        }),
      ]),
    ),
  },
  { description: 'Information about a file added or updated as part of a commit.' },
)

export type PutFileEntry = Static<typeof PutFileEntrySchema>

export const PutFileEntriesSchema = Type.Array(PutFileEntrySchema)

export type PutFileEntries = Static<typeof PutFileEntriesSchema>

export const DeleteFileEntrySchema = Type.Object(
  {
    filePath: Type.Intersect([
      PathSchema,
      Type.Any({
        description: 'The full path of the file to be deleted, including the name of the file.',
      }),
    ]),
  },
  { description: 'A file that is deleted as part of a commit.' },
)

export type DeleteFileEntry = Static<typeof DeleteFileEntrySchema>

export const DeleteFileEntriesSchema = Type.Array(DeleteFileEntrySchema)

export type DeleteFileEntries = Static<typeof DeleteFileEntriesSchema>

export const SetFileModeEntrySchema = Type.Object(
  {
    filePath: Type.Intersect([
      PathSchema,
      Type.Any({ description: 'The full path to the file, including the name of the file.' }),
    ]),
    fileMode: Type.Intersect([
      FileModeTypeEnumSchema,
      Type.Any({ description: 'The file mode for the file.' }),
    ]),
  },
  { description: 'Information about the file mode changes.' },
)

export type SetFileModeEntry = Static<typeof SetFileModeEntrySchema>

export const SetFileModeEntriesSchema = Type.Array(SetFileModeEntrySchema)

export type SetFileModeEntries = Static<typeof SetFileModeEntriesSchema>

export const CreateCommitInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you create the commit.' }),
  ]),
  branchName: Type.Intersect([
    BranchNameSchema,
    Type.Any({ description: 'The name of the branch where you create the commit.' }),
  ]),
  parentCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'The ID of the commit that is the parent of the commit you create. Not required if this is an empty repository.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({ description: 'The email address of the person who created the commit.' }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          'The commit message you want to include in the commit. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
      }),
    ]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a ..gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  putFiles: Type.Optional(
    Type.Intersect([
      PutFileEntriesSchema,
      Type.Any({ description: 'The files to add or update in this commit.' }),
    ]),
  ),
  deleteFiles: Type.Optional(
    Type.Intersect([
      DeleteFileEntriesSchema,
      Type.Any({
        description:
          'The files to delete in this commit. These files still exist in earlier commits.',
      }),
    ]),
  ),
  setFileModes: Type.Optional(
    Type.Intersect([
      SetFileModeEntriesSchema,
      Type.Any({ description: 'The file modes to update for files in this commit.' }),
    ]),
  ),
})

export type CreateCommitInput = Static<typeof CreateCommitInputSchema>

export const ParentCommitIdRequiredExceptionSchema = Type.Any()

export type ParentCommitIdRequiredException = Static<typeof ParentCommitIdRequiredExceptionSchema>

export const InvalidParentCommitIdExceptionSchema = Type.Any()

export type InvalidParentCommitIdException = Static<typeof InvalidParentCommitIdExceptionSchema>

export const ParentCommitDoesNotExistExceptionSchema = Type.Any()

export type ParentCommitDoesNotExistException = Static<
  typeof ParentCommitDoesNotExistExceptionSchema
>

export const ParentCommitIdOutdatedExceptionSchema = Type.Any()

export type ParentCommitIdOutdatedException = Static<typeof ParentCommitIdOutdatedExceptionSchema>

export const BranchDoesNotExistExceptionSchema = Type.Any()

export type BranchDoesNotExistException = Static<typeof BranchDoesNotExistExceptionSchema>

export const BranchNameIsTagNameExceptionSchema = Type.Any()

export type BranchNameIsTagNameException = Static<typeof BranchNameIsTagNameExceptionSchema>

export const FileEntryRequiredExceptionSchema = Type.Any()

export type FileEntryRequiredException = Static<typeof FileEntryRequiredExceptionSchema>

export const MaximumFileEntriesExceededExceptionSchema = Type.Any()

export type MaximumFileEntriesExceededException = Static<
  typeof MaximumFileEntriesExceededExceptionSchema
>

export const PutFileEntryConflictExceptionSchema = Type.Any()

export type PutFileEntryConflictException = Static<typeof PutFileEntryConflictExceptionSchema>

export const SourceFileOrContentRequiredExceptionSchema = Type.Any()

export type SourceFileOrContentRequiredException = Static<
  typeof SourceFileOrContentRequiredExceptionSchema
>

export const FileContentAndSourceFileSpecifiedExceptionSchema = Type.Any()

export type FileContentAndSourceFileSpecifiedException = Static<
  typeof FileContentAndSourceFileSpecifiedExceptionSchema
>

export const PathRequiredExceptionSchema = Type.Any()

export type PathRequiredException = Static<typeof PathRequiredExceptionSchema>

export const InvalidPathExceptionSchema = Type.Any()

export type InvalidPathException = Static<typeof InvalidPathExceptionSchema>

export const SamePathRequestExceptionSchema = Type.Any()

export type SamePathRequestException = Static<typeof SamePathRequestExceptionSchema>

export const FileDoesNotExistExceptionSchema = Type.Any()

export type FileDoesNotExistException = Static<typeof FileDoesNotExistExceptionSchema>

export const FileContentSizeLimitExceededExceptionSchema = Type.Any()

export type FileContentSizeLimitExceededException = Static<
  typeof FileContentSizeLimitExceededExceptionSchema
>

export const FolderContentSizeLimitExceededExceptionSchema = Type.Any()

export type FolderContentSizeLimitExceededException = Static<
  typeof FolderContentSizeLimitExceededExceptionSchema
>

export const InvalidDeletionParameterExceptionSchema = Type.Any()

export type InvalidDeletionParameterException = Static<
  typeof InvalidDeletionParameterExceptionSchema
>

export const RestrictedSourceFileExceptionSchema = Type.Any()

export type RestrictedSourceFileException = Static<typeof RestrictedSourceFileExceptionSchema>

export const FileModeRequiredExceptionSchema = Type.Any()

export type FileModeRequiredException = Static<typeof FileModeRequiredExceptionSchema>

export const InvalidFileModeExceptionSchema = Type.Any()

export type InvalidFileModeException = Static<typeof InvalidFileModeExceptionSchema>

export const NameLengthExceededExceptionSchema = Type.Any()

export type NameLengthExceededException = Static<typeof NameLengthExceededExceptionSchema>

export const InvalidEmailExceptionSchema = Type.Any()

export type InvalidEmailException = Static<typeof InvalidEmailExceptionSchema>

export const CommitMessageLengthExceededExceptionSchema = Type.Any()

export type CommitMessageLengthExceededException = Static<
  typeof CommitMessageLengthExceededExceptionSchema
>

export const NoChangeExceptionSchema = Type.Any()

export type NoChangeException = Static<typeof NoChangeExceptionSchema>

export const FileNameConflictsWithDirectoryNameExceptionSchema = Type.Any()

export type FileNameConflictsWithDirectoryNameException = Static<
  typeof FileNameConflictsWithDirectoryNameExceptionSchema
>

export const DirectoryNameConflictsWithFileNameExceptionSchema = Type.Any()

export type DirectoryNameConflictsWithFileNameException = Static<
  typeof DirectoryNameConflictsWithFileNameExceptionSchema
>

export const FilePathConflictsWithSubmodulePathExceptionSchema = Type.Any()

export type FilePathConflictsWithSubmodulePathException = Static<
  typeof FilePathConflictsWithSubmodulePathExceptionSchema
>

export const PullRequestIdSchema = Type.String()

export type PullRequestId = Static<typeof PullRequestIdSchema>

export const TitleSchema = Type.String({ maxLength: 150 })

export type Title = Static<typeof TitleSchema>

export const DescriptionSchema = Type.String({ maxLength: 10240 })

export type Description = Static<typeof DescriptionSchema>

export const PullRequestStatusEnumSchema = Type.Union([
  Type.Literal('OPEN'),
  Type.Literal('CLOSED'),
])

export type PullRequestStatusEnum = Static<typeof PullRequestStatusEnumSchema>

export const ReferenceNameSchema = Type.String()

export type ReferenceName = Static<typeof ReferenceNameSchema>

export const IsMergedSchema = Type.Boolean()

export type IsMerged = Static<typeof IsMergedSchema>

export const MergeMetadataSchema = Type.Object(
  {
    isMerged: Type.Optional(
      Type.Intersect([
        IsMergedSchema,
        Type.Any({ description: 'A Boolean value indicating whether the merge has been made.' }),
      ]),
    ),
    mergedBy: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who merged the branches.',
        }),
      ]),
    ),
    mergeCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({ description: 'The commit ID for the merge commit, if any.' }),
      ]),
    ),
    mergeOption: Type.Optional(
      Type.Intersect([
        MergeOptionTypeEnumSchema,
        Type.Any({ description: 'The merge strategy used in the merge.' }),
      ]),
    ),
  },
  {
    description:
      'Returns information about a merge or potential merge between a source reference and a destination reference in a pull request.',
  },
)

export type MergeMetadata = Static<typeof MergeMetadataSchema>

export const PullRequestTargetSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({
          description:
            'The name of the repository that contains the pull request source and destination branches.',
        }),
      ]),
    ),
    sourceReference: Type.Optional(
      Type.Intersect([
        ReferenceNameSchema,
        Type.Any({
          description:
            'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
        }),
      ]),
    ),
    destinationReference: Type.Optional(
      Type.Intersect([
        ReferenceNameSchema,
        Type.Any({
          description:
            'The branch of the repository where the pull request changes are merged. Also known as the destination branch. ',
        }),
      ]),
    ),
    destinationCommit: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID that is the tip of the destination branch. This is the commit where the pull request was or will be merged.',
        }),
      ]),
    ),
    sourceCommit: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the tip of the source branch used to create the pull request. If the pull request branch is updated by a push while the pull request is open, the commit ID changes to reflect the new tip of the branch.',
        }),
      ]),
    ),
    mergeBase: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
        }),
      ]),
    ),
    mergeMetadata: Type.Optional(
      Type.Intersect([
        MergeMetadataSchema,
        Type.Any({
          description:
            'Returns metadata about the state of the merge, including whether the merge has been made.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a pull request target.' },
)

export type PullRequestTarget = Static<typeof PullRequestTargetSchema>

export const PullRequestTargetListSchema = Type.Array(PullRequestTargetSchema)

export type PullRequestTargetList = Static<typeof PullRequestTargetListSchema>

export const ClientRequestTokenSchema = Type.String()

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const RevisionIdSchema = Type.String()

export type RevisionId = Static<typeof RevisionIdSchema>

export const ApprovalRuleIdSchema = Type.String()

export type ApprovalRuleId = Static<typeof ApprovalRuleIdSchema>

export const ApprovalRuleNameSchema = Type.String({ minLength: 1, maxLength: 100 })

export type ApprovalRuleName = Static<typeof ApprovalRuleNameSchema>

export const ApprovalRuleContentSchema = Type.String({ minLength: 1, maxLength: 3000 })

export type ApprovalRuleContent = Static<typeof ApprovalRuleContentSchema>

export const OriginApprovalRuleTemplateSchema = Type.Object(
  {
    approvalRuleTemplateId: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateIdSchema,
        Type.Any({ description: 'The ID of the template that created the approval rule.' }),
      ]),
    ),
    approvalRuleTemplateName: Type.Optional(
      Type.Intersect([
        ApprovalRuleTemplateNameSchema,
        Type.Any({ description: 'The name of the template that created the approval rule.' }),
      ]),
    ),
  },
  {
    description:
      'Returns information about the template that created the approval rule for a pull request.',
  },
)

export type OriginApprovalRuleTemplate = Static<typeof OriginApprovalRuleTemplateSchema>

export const ApprovalRuleSchema = Type.Object(
  {
    approvalRuleId: Type.Optional(
      Type.Intersect([
        ApprovalRuleIdSchema,
        Type.Any({ description: 'The system-generated ID of the approval rule.' }),
      ]),
    ),
    approvalRuleName: Type.Optional(
      Type.Intersect([
        ApprovalRuleNameSchema,
        Type.Any({ description: 'The name of the approval rule.' }),
      ]),
    ),
    approvalRuleContent: Type.Optional(
      Type.Intersect([
        ApprovalRuleContentSchema,
        Type.Any({ description: 'The content of the approval rule.' }),
      ]),
    ),
    ruleContentSha256: Type.Optional(
      Type.Intersect([
        RuleContentSha256Schema,
        Type.Any({
          description: 'The SHA-256 hash signature for the content of the approval rule.',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({
          description: 'The date the approval rule was most recently changed, in timestamp format.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({ description: 'The date the approval rule was created, in timestamp format.' }),
      ]),
    ),
    lastModifiedUser: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the user who made the most recent changes to the approval rule.',
        }),
      ]),
    ),
    originApprovalRuleTemplate: Type.Optional(
      Type.Intersect([
        OriginApprovalRuleTemplateSchema,
        Type.Any({ description: 'The approval rule template used to create the rule.' }),
      ]),
    ),
  },
  { description: 'Returns information about an approval rule.' },
)

export type ApprovalRule = Static<typeof ApprovalRuleSchema>

export const ApprovalRulesListSchema = Type.Array(ApprovalRuleSchema)

export type ApprovalRulesList = Static<typeof ApprovalRulesListSchema>

export const PullRequestSchema = Type.Object(
  {
    pullRequestId: Type.Optional(
      Type.Intersect([
        PullRequestIdSchema,
        Type.Any({ description: 'The system-generated ID of the pull request. ' }),
      ]),
    ),
    title: Type.Optional(
      Type.Intersect([
        TitleSchema,
        Type.Any({
          description:
            'The user-defined title of the pull request. This title is displayed in the list of pull requests to other repository users.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The user-defined description of the pull request. This description can be used to clarify what should be reviewed and other details of the request.',
        }),
      ]),
    ),
    lastActivityDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({
          description:
            'The day and time of the last user or system activity on the pull request, in timestamp format.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description:
            'The date and time the pull request was originally created, in timestamp format.',
        }),
      ]),
    ),
    pullRequestStatus: Type.Optional(
      Type.Intersect([
        PullRequestStatusEnumSchema,
        Type.Any({
          description:
            'The status of the pull request. Pull request status can only change from <code>OPEN</code> to <code>CLOSED</code>.',
        }),
      ]),
    ),
    authorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the pull request.',
        }),
      ]),
    ),
    pullRequestTargets: Type.Optional(
      Type.Intersect([
        PullRequestTargetListSchema,
        Type.Any({
          description:
            'The targets of the pull request, including the source branch and destination branch for the pull request.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
        }),
      ]),
    ),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({ description: 'The system-generated revision ID for the pull request.' }),
      ]),
    ),
    approvalRules: Type.Optional(
      Type.Intersect([
        ApprovalRulesListSchema,
        Type.Any({ description: 'The approval rules applied to the pull request.' }),
      ]),
    ),
  },
  { description: 'Returns information about a pull request.' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const CreatePullRequestOutputSchema = Type.Object({
  pullRequest: Type.Intersect([
    PullRequestSchema,
    Type.Any({ description: 'Information about the newly created pull request.' }),
  ]),
})

export type CreatePullRequestOutput = Static<typeof CreatePullRequestOutputSchema>

export const TargetSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that contains the pull request.' }),
    ]),
    sourceReference: Type.Intersect([
      ReferenceNameSchema,
      Type.Any({
        description:
          'The branch of the repository that contains the changes for the pull request. Also known as the source branch.',
      }),
    ]),
    destinationReference: Type.Optional(
      Type.Intersect([
        ReferenceNameSchema,
        Type.Any({
          description:
            'The branch of the repository where the pull request changes are merged. Also known as the destination branch.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a target for a pull request.' },
)

export type Target = Static<typeof TargetSchema>

export const TargetListSchema = Type.Array(TargetSchema)

export type TargetList = Static<typeof TargetListSchema>

export const CreatePullRequestInputSchema = Type.Object({
  title: Type.Intersect([
    TitleSchema,
    Type.Any({
      description:
        'The title of the pull request. This title is used to identify the pull request to other users in the repository.',
    }),
  ]),
  description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'A description of the pull request.' }),
    ]),
  ),
  targets: Type.Intersect([
    TargetListSchema,
    Type.Any({
      description:
        'The targets for the pull request, including the source of the code to be reviewed (the source branch) and the destination where the creator of the pull request intends the code to be merged after the pull request is closed (the destination branch).',
    }),
  ]),
  clientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          '<p>A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.</p> <note> <p>The AWS SDKs prepopulate client request tokens. If you are using an AWS SDK, an idempotency token is created for you.</p> </note>',
      }),
    ]),
  ),
})

export type CreatePullRequestInput = Static<typeof CreatePullRequestInputSchema>

export const ClientRequestTokenRequiredExceptionSchema = Type.Any()

export type ClientRequestTokenRequiredException = Static<
  typeof ClientRequestTokenRequiredExceptionSchema
>

export const InvalidClientRequestTokenExceptionSchema = Type.Any()

export type InvalidClientRequestTokenException = Static<
  typeof InvalidClientRequestTokenExceptionSchema
>

export const IdempotencyParameterMismatchExceptionSchema = Type.Any()

export type IdempotencyParameterMismatchException = Static<
  typeof IdempotencyParameterMismatchExceptionSchema
>

export const ReferenceNameRequiredExceptionSchema = Type.Any()

export type ReferenceNameRequiredException = Static<typeof ReferenceNameRequiredExceptionSchema>

export const InvalidReferenceNameExceptionSchema = Type.Any()

export type InvalidReferenceNameException = Static<typeof InvalidReferenceNameExceptionSchema>

export const ReferenceDoesNotExistExceptionSchema = Type.Any()

export type ReferenceDoesNotExistException = Static<typeof ReferenceDoesNotExistExceptionSchema>

export const ReferenceTypeNotSupportedExceptionSchema = Type.Any()

export type ReferenceTypeNotSupportedException = Static<
  typeof ReferenceTypeNotSupportedExceptionSchema
>

export const TitleRequiredExceptionSchema = Type.Any()

export type TitleRequiredException = Static<typeof TitleRequiredExceptionSchema>

export const InvalidTitleExceptionSchema = Type.Any()

export type InvalidTitleException = Static<typeof InvalidTitleExceptionSchema>

export const InvalidDescriptionExceptionSchema = Type.Any()

export type InvalidDescriptionException = Static<typeof InvalidDescriptionExceptionSchema>

export const TargetsRequiredExceptionSchema = Type.Any()

export type TargetsRequiredException = Static<typeof TargetsRequiredExceptionSchema>

export const InvalidTargetsExceptionSchema = Type.Any()

export type InvalidTargetsException = Static<typeof InvalidTargetsExceptionSchema>

export const TargetRequiredExceptionSchema = Type.Any()

export type TargetRequiredException = Static<typeof TargetRequiredExceptionSchema>

export const InvalidTargetExceptionSchema = Type.Any()

export type InvalidTargetException = Static<typeof InvalidTargetExceptionSchema>

export const MultipleRepositoriesInPullRequestExceptionSchema = Type.Any()

export type MultipleRepositoriesInPullRequestException = Static<
  typeof MultipleRepositoriesInPullRequestExceptionSchema
>

export const MaximumOpenPullRequestsExceededExceptionSchema = Type.Any()

export type MaximumOpenPullRequestsExceededException = Static<
  typeof MaximumOpenPullRequestsExceededExceptionSchema
>

export const SourceAndDestinationAreSameExceptionSchema = Type.Any()

export type SourceAndDestinationAreSameException = Static<
  typeof SourceAndDestinationAreSameExceptionSchema
>

export const CreatePullRequestApprovalRuleOutputSchema = Type.Object({
  approvalRule: Type.Intersect([
    ApprovalRuleSchema,
    Type.Any({ description: 'Information about the created approval rule.' }),
  ]),
})

export type CreatePullRequestApprovalRuleOutput = Static<
  typeof CreatePullRequestApprovalRuleOutputSchema
>

export const CreatePullRequestApprovalRuleInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request for which you want to create the approval rule.',
    }),
  ]),
  approvalRuleName: Type.Intersect([
    ApprovalRuleNameSchema,
    Type.Any({ description: 'The name for the approval rule.' }),
  ]),
  approvalRuleContent: Type.Intersect([
    ApprovalRuleContentSchema,
    Type.Any({
      description:
        '<p>The content of the approval rule, including the number of approvals needed and the structure of an approval pool defined for approvals, if any. For more information about approval pools, see the AWS CodeCommit User Guide.</p> <note> <p>When you create the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following would be counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    }),
  ]),
})

export type CreatePullRequestApprovalRuleInput = Static<
  typeof CreatePullRequestApprovalRuleInputSchema
>

export const ApprovalRuleNameRequiredExceptionSchema = Type.Any()

export type ApprovalRuleNameRequiredException = Static<
  typeof ApprovalRuleNameRequiredExceptionSchema
>

export const InvalidApprovalRuleNameExceptionSchema = Type.Any()

export type InvalidApprovalRuleNameException = Static<typeof InvalidApprovalRuleNameExceptionSchema>

export const ApprovalRuleNameAlreadyExistsExceptionSchema = Type.Any()

export type ApprovalRuleNameAlreadyExistsException = Static<
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleContentRequiredExceptionSchema = Type.Any()

export type ApprovalRuleContentRequiredException = Static<
  typeof ApprovalRuleContentRequiredExceptionSchema
>

export const InvalidApprovalRuleContentExceptionSchema = Type.Any()

export type InvalidApprovalRuleContentException = Static<
  typeof InvalidApprovalRuleContentExceptionSchema
>

export const NumberOfRulesExceededExceptionSchema = Type.Any()

export type NumberOfRulesExceededException = Static<typeof NumberOfRulesExceededExceptionSchema>

export const PullRequestDoesNotExistExceptionSchema = Type.Any()

export type PullRequestDoesNotExistException = Static<typeof PullRequestDoesNotExistExceptionSchema>

export const InvalidPullRequestIdExceptionSchema = Type.Any()

export type InvalidPullRequestIdException = Static<typeof InvalidPullRequestIdExceptionSchema>

export const PullRequestIdRequiredExceptionSchema = Type.Any()

export type PullRequestIdRequiredException = Static<typeof PullRequestIdRequiredExceptionSchema>

export const PullRequestAlreadyClosedExceptionSchema = Type.Any()

export type PullRequestAlreadyClosedException = Static<
  typeof PullRequestAlreadyClosedExceptionSchema
>

export const CreateRepositoryOutputSchema = Type.Object(
  {
    repositoryMetadata: Type.Optional(
      Type.Intersect([
        RepositoryMetadataSchema,
        Type.Any({ description: 'Information about the newly created repository.' }),
      ]),
    ),
  },
  { description: 'Represents the output of a create repository operation.' },
)

export type CreateRepositoryOutput = Static<typeof CreateRepositoryOutputSchema>

export const TagValueSchema = Type.String({ minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagsMapSchema = Type.Record(Type.String(), TagValueSchema)

export type TagsMap = Static<typeof TagsMapSchema>

export const CreateRepositoryInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          '<p>The name of the new repository to be created.</p> <note> <p>The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the <i>AWS CodeCommit User Guide</i>. The suffix .git is prohibited.</p> </note>',
      }),
    ]),
    repositoryDescription: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description:
            '<p>A comment or description about the new repository.</p> <note> <p>The description field for a repository accepts all HTML characters and all valid Unicode characters. Applications that do not HTML-encode the description and display it in a webpage can expose users to potentially malicious code. Make sure that you HTML-encode the description field in any application that uses this API to display the repository description on a webpage.</p> </note>',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description: 'One or more tag key-value pairs to use when tagging this repository.',
        }),
      ]),
    ),
  },
  { description: 'Represents the input of a create repository operation.' },
)

export type CreateRepositoryInput = Static<typeof CreateRepositoryInputSchema>

export const RepositoryNameExistsExceptionSchema = Type.Any()

export type RepositoryNameExistsException = Static<typeof RepositoryNameExistsExceptionSchema>

export const InvalidRepositoryDescriptionExceptionSchema = Type.Any()

export type InvalidRepositoryDescriptionException = Static<
  typeof InvalidRepositoryDescriptionExceptionSchema
>

export const RepositoryLimitExceededExceptionSchema = Type.Any()

export type RepositoryLimitExceededException = Static<typeof RepositoryLimitExceededExceptionSchema>

export const InvalidTagsMapExceptionSchema = Type.Any()

export type InvalidTagsMapException = Static<typeof InvalidTagsMapExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any()

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const InvalidSystemTagUsageExceptionSchema = Type.Any()

export type InvalidSystemTagUsageException = Static<typeof InvalidSystemTagUsageExceptionSchema>

export const TagPolicyExceptionSchema = Type.Any()

export type TagPolicyException = Static<typeof TagPolicyExceptionSchema>

export const CreateUnreferencedMergeCommitOutputSchema = Type.Object({
  commitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'The full commit ID of the commit that contains your merge results.',
      }),
    ]),
  ),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full SHA-1 pointer of the tree information for the commit that contains the merge results.',
      }),
    ]),
  ),
})

export type CreateUnreferencedMergeCommitOutput = Static<
  typeof CreateUnreferencedMergeCommitOutputSchema
>

export const ReplacementTypeEnumSchema = Type.Union([
  Type.Literal('KEEP_BASE'),
  Type.Literal('KEEP_SOURCE'),
  Type.Literal('KEEP_DESTINATION'),
  Type.Literal('USE_NEW_CONTENT'),
])

export type ReplacementTypeEnum = Static<typeof ReplacementTypeEnumSchema>

export const ReplaceContentEntrySchema = Type.Object(
  {
    filePath: Type.Intersect([
      PathSchema,
      Type.Any({ description: 'The path of the conflicting file.' }),
    ]),
    replacementType: Type.Intersect([
      ReplacementTypeEnumSchema,
      Type.Any({
        description: 'The replacement type to use when determining how to resolve the conflict.',
      }),
    ]),
    content: Type.Optional(
      Type.Intersect([
        FileContentSchema,
        Type.Any({
          description:
            'The base-64 encoded content to use when the replacement type is USE_NEW_CONTENT.',
        }),
      ]),
    ),
    fileMode: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({ description: 'The file mode to apply during conflict resoltion.' }),
      ]),
    ),
  },
  {
    description:
      'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  },
)

export type ReplaceContentEntry = Static<typeof ReplaceContentEntrySchema>

export const ReplaceContentEntriesSchema = Type.Array(ReplaceContentEntrySchema)

export type ReplaceContentEntries = Static<typeof ReplaceContentEntriesSchema>

export const ConflictResolutionSchema = Type.Object(
  {
    replaceContents: Type.Optional(
      Type.Intersect([
        ReplaceContentEntriesSchema,
        Type.Any({
          description: 'Files to have content replaced as part of the merge conflict resolution.',
        }),
      ]),
    ),
    deleteFiles: Type.Optional(
      Type.Intersect([
        DeleteFileEntriesSchema,
        Type.Any({ description: 'Files to be deleted as part of the merge conflict resolution.' }),
      ]),
    ),
    setFileModes: Type.Optional(
      Type.Intersect([
        SetFileModeEntriesSchema,
        Type.Any({
          description: 'File modes that are set as part of the merge conflict resolution.',
        }),
      ]),
    ),
  },
  {
    description:
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  },
)

export type ConflictResolution = Static<typeof ConflictResolutionSchema>

export const CreateUnreferencedMergeCommitInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository where you want to create the unreferenced merge commit.',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  mergeOption: Type.Intersect([
    MergeOptionTypeEnumSchema,
    Type.Any({ description: 'The merge option or strategy you want to use to merge the code.' }),
  ]),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the unreferenced commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description: 'The email address for the person who created the unreferenced commit.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({ description: 'The commit message for the unreferenced commit.' }),
    ]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  conflictResolution: Type.Optional(
    Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
      }),
    ]),
  ),
})

export type CreateUnreferencedMergeCommitInput = Static<
  typeof CreateUnreferencedMergeCommitInputSchema
>

export const InvalidConflictResolutionExceptionSchema = Type.Any()

export type InvalidConflictResolutionException = Static<
  typeof InvalidConflictResolutionExceptionSchema
>

export const ManualMergeRequiredExceptionSchema = Type.Any()

export type ManualMergeRequiredException = Static<typeof ManualMergeRequiredExceptionSchema>

export const MaximumConflictResolutionEntriesExceededExceptionSchema = Type.Any()

export type MaximumConflictResolutionEntriesExceededException = Static<
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema
>

export const MultipleConflictResolutionEntriesExceptionSchema = Type.Any()

export type MultipleConflictResolutionEntriesException = Static<
  typeof MultipleConflictResolutionEntriesExceptionSchema
>

export const ReplacementTypeRequiredExceptionSchema = Type.Any()

export type ReplacementTypeRequiredException = Static<typeof ReplacementTypeRequiredExceptionSchema>

export const InvalidReplacementTypeExceptionSchema = Type.Any()

export type InvalidReplacementTypeException = Static<typeof InvalidReplacementTypeExceptionSchema>

export const ReplacementContentRequiredExceptionSchema = Type.Any()

export type ReplacementContentRequiredException = Static<
  typeof ReplacementContentRequiredExceptionSchema
>

export const InvalidReplacementContentExceptionSchema = Type.Any()

export type InvalidReplacementContentException = Static<
  typeof InvalidReplacementContentExceptionSchema
>

export const ConcurrentReferenceUpdateExceptionSchema = Type.Any()

export type ConcurrentReferenceUpdateException = Static<
  typeof ConcurrentReferenceUpdateExceptionSchema
>

export const DeleteApprovalRuleTemplateOutputSchema = Type.Object({
  approvalRuleTemplateId: Type.Intersect([
    ApprovalRuleTemplateIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
    }),
  ]),
})

export type DeleteApprovalRuleTemplateOutput = Static<typeof DeleteApprovalRuleTemplateOutputSchema>

export const DeleteApprovalRuleTemplateInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({ description: 'The name of the approval rule template to delete.' }),
  ]),
})

export type DeleteApprovalRuleTemplateInput = Static<typeof DeleteApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateInUseExceptionSchema = Type.Any()

export type ApprovalRuleTemplateInUseException = Static<
  typeof ApprovalRuleTemplateInUseExceptionSchema
>

export const BranchInfoSchema = Type.Object(
  {
    branchName: Type.Optional(
      Type.Intersect([BranchNameSchema, Type.Any({ description: 'The name of the branch.' })]),
    ),
    commitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({ description: 'The ID of the last commit made to the branch.' }),
      ]),
    ),
  },
  { description: 'Returns information about a branch.' },
)

export type BranchInfo = Static<typeof BranchInfoSchema>

export const DeleteBranchOutputSchema = Type.Object(
  {
    deletedBranch: Type.Optional(
      Type.Intersect([
        BranchInfoSchema,
        Type.Any({
          description:
            'Information about the branch deleted by the operation, including the branch name and the commit ID that was the tip of the branch.',
        }),
      ]),
    ),
  },
  { description: 'Represents the output of a delete branch operation.' },
)

export type DeleteBranchOutput = Static<typeof DeleteBranchOutputSchema>

export const DeleteBranchInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository that contains the branch to be deleted.',
      }),
    ]),
    branchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The name of the branch to delete.' }),
    ]),
  },
  { description: 'Represents the input of a delete branch operation.' },
)

export type DeleteBranchInput = Static<typeof DeleteBranchInputSchema>

export const DefaultBranchCannotBeDeletedExceptionSchema = Type.Any()

export type DefaultBranchCannotBeDeletedException = Static<
  typeof DefaultBranchCannotBeDeletedExceptionSchema
>

export const CommentIdSchema = Type.String()

export type CommentId = Static<typeof CommentIdSchema>

export const ContentSchema = Type.String()

export type Content = Static<typeof ContentSchema>

export const IsCommentDeletedSchema = Type.Boolean()

export type IsCommentDeleted = Static<typeof IsCommentDeletedSchema>

export const ReactionValueSchema = Type.String()

export type ReactionValue = Static<typeof ReactionValueSchema>

export const CallerReactionsSchema = Type.Array(ReactionValueSchema)

export type CallerReactions = Static<typeof CallerReactionsSchema>

export const CountSchema = Type.Integer()

export type Count = Static<typeof CountSchema>

export const ReactionCountsMapSchema = Type.Record(Type.String(), CountSchema)

export type ReactionCountsMap = Static<typeof ReactionCountsMapSchema>

export const CommentSchema = Type.Object(
  {
    commentId: Type.Optional(
      Type.Intersect([
        CommentIdSchema,
        Type.Any({ description: 'The system-generated comment ID.' }),
      ]),
    ),
    content: Type.Optional(
      Type.Intersect([ContentSchema, Type.Any({ description: 'The content of the comment.' })]),
    ),
    inReplyTo: Type.Optional(
      Type.Intersect([
        CommentIdSchema,
        Type.Any({
          description: 'The ID of the comment for which this comment is a reply, if any.',
        }),
      ]),
    ),
    creationDate: Type.Optional(
      Type.Intersect([
        CreationDateSchema,
        Type.Any({
          description: 'The date and time the comment was created, in timestamp format.',
        }),
      ]),
    ),
    lastModifiedDate: Type.Optional(
      Type.Intersect([
        LastModifiedDateSchema,
        Type.Any({
          description:
            'The date and time the comment was most recently modified, in timestamp format.',
        }),
      ]),
    ),
    authorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the person who posted the comment.',
        }),
      ]),
    ),
    deleted: Type.Optional(
      Type.Intersect([
        IsCommentDeletedSchema,
        Type.Any({
          description: 'A Boolean value indicating whether the comment has been deleted.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
        }),
      ]),
    ),
    callerReactions: Type.Optional(
      Type.Intersect([
        CallerReactionsSchema,
        Type.Any({
          description:
            'The emoji reactions to a comment, if any, submitted by the user whose credentials are associated with the call to the API.',
        }),
      ]),
    ),
    reactionCounts: Type.Optional(
      Type.Intersect([
        ReactionCountsMapSchema,
        Type.Any({
          description:
            'A string to integer map that represents the number of individual users who have responded to a comment with the specified reactions.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a specific comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const DeleteCommentContentOutputSchema = Type.Object({
  comment: Type.Optional(
    Type.Intersect([
      CommentSchema,
      Type.Any({ description: 'Information about the comment you just deleted.' }),
    ]),
  ),
})

export type DeleteCommentContentOutput = Static<typeof DeleteCommentContentOutputSchema>

export const DeleteCommentContentInputSchema = Type.Object({
  commentId: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description:
        'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    }),
  ]),
})

export type DeleteCommentContentInput = Static<typeof DeleteCommentContentInputSchema>

export const CommentDoesNotExistExceptionSchema = Type.Any()

export type CommentDoesNotExistException = Static<typeof CommentDoesNotExistExceptionSchema>

export const CommentIdRequiredExceptionSchema = Type.Any()

export type CommentIdRequiredException = Static<typeof CommentIdRequiredExceptionSchema>

export const InvalidCommentIdExceptionSchema = Type.Any()

export type InvalidCommentIdException = Static<typeof InvalidCommentIdExceptionSchema>

export const CommentDeletedExceptionSchema = Type.Any()

export type CommentDeletedException = Static<typeof CommentDeletedExceptionSchema>

export const DeleteFileOutputSchema = Type.Object({
  commitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The full commit ID of the commit that contains the change that deletes the file.',
    }),
  ]),
  blobId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({ description: 'The blob ID removed from the tree as part of deleting the file.' }),
  ]),
  treeId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The full SHA-1 pointer of the tree information for the commit that contains the delete file change.',
    }),
  ]),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        'The fully qualified path to the file to be deleted, including the full name and extension of that file.',
    }),
  ]),
})

export type DeleteFileOutput = Static<typeof DeleteFileOutputSchema>

export const DeleteFileInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository that contains the file to delete.' }),
  ]),
  branchName: Type.Intersect([
    BranchNameSchema,
    Type.Any({
      description: 'The name of the branch where the commit that deletes the file is made.',
    }),
  ]),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        'The fully qualified path to the file that to be deleted, including the full name and extension of that file. For example, /examples/file.md is a fully qualified path to a file named file.md in a folder named examples.',
    }),
  ]),
  parentCommitId: Type.Intersect([
    CommitIdSchema,
    Type.Any({
      description:
        'The ID of the commit that is the tip of the branch where you want to create the commit that deletes the file. This must be the HEAD commit for the branch. The commit that deletes the file is created from this commit ID.',
    }),
  ]),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If a file is the only object in the folder or directory, specifies whether to delete the folder or directory that contains the file. By default, empty folders are deleted. This includes empty folders that are part of the directory structure. For example, if the path to a file is dir1/dir2/dir3/dir4, and dir2 and dir3 are empty, deleting the last file in dir4 also deletes the empty folders dir4, dir3, and dir2.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          'The commit message you want to include as part of deleting the file. Commit messages are limited to 256 KB. If no message is specified, a default message is used.',
      }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          "The name of the author of the commit that deletes the file. If no name is specified, the user's ARN is used as the author name and committer name.",
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email address for the commit that deletes the file. If no email address is specified, the email address is left blank.',
      }),
    ]),
  ),
})

export type DeleteFileInput = Static<typeof DeleteFileInputSchema>

export const DeletePullRequestApprovalRuleOutputSchema = Type.Object({
  approvalRuleId: Type.Intersect([
    ApprovalRuleIdSchema,
    Type.Any({
      description:
        '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
    }),
  ]),
})

export type DeletePullRequestApprovalRuleOutput = Static<
  typeof DeletePullRequestApprovalRuleOutputSchema
>

export const DeletePullRequestApprovalRuleInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request that contains the approval rule you want to delete.',
    }),
  ]),
  approvalRuleName: Type.Intersect([
    ApprovalRuleNameSchema,
    Type.Any({ description: 'The name of the approval rule you want to delete.' }),
  ]),
})

export type DeletePullRequestApprovalRuleInput = Static<
  typeof DeletePullRequestApprovalRuleInputSchema
>

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = Type.Any()

export type CannotDeleteApprovalRuleFromTemplateException = Static<
  typeof CannotDeleteApprovalRuleFromTemplateExceptionSchema
>

export const DeleteRepositoryOutputSchema = Type.Object(
  {
    repositoryId: Type.Optional(
      Type.Intersect([
        RepositoryIdSchema,
        Type.Any({ description: 'The ID of the repository that was deleted.' }),
      ]),
    ),
  },
  { description: 'Represents the output of a delete repository operation.' },
)

export type DeleteRepositoryOutput = Static<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to delete.' }),
    ]),
  },
  { description: 'Represents the input of a delete repository operation.' },
)

export type DeleteRepositoryInput = Static<typeof DeleteRepositoryInputSchema>

export const DescribeMergeConflictsOutputSchema = Type.Object({
  conflictMetadata: Type.Intersect([
    ConflictMetadataSchema,
    Type.Any({ description: 'Contains metadata about the conflicts found in the merge.' }),
  ]),
  mergeHunks: Type.Intersect([
    MergeHunksSchema,
    Type.Any({
      description: 'A list of merge hunks of the differences between the files or lines.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
  destinationCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    }),
  ]),
  sourceCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
    }),
  ]),
  baseCommitId: Type.Optional(
    Type.Intersect([ObjectIdSchema, Type.Any({ description: 'The commit ID of the merge base.' })]),
  ),
})

export type DescribeMergeConflictsOutput = Static<typeof DescribeMergeConflictsOutputSchema>

export const DescribeMergeConflictsInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository where you want to get information about a merge conflict.',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  mergeOption: Type.Intersect([
    MergeOptionTypeEnumSchema,
    Type.Any({ description: 'The merge option or strategy you want to use to merge the code.' }),
  ]),
  maxMergeHunks: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of merge hunks to include in the output.' }),
    ]),
  ),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({ description: 'The path of the target files used to describe the conflicts. ' }),
  ]),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
})

export type DescribeMergeConflictsInput = Static<typeof DescribeMergeConflictsInputSchema>

export const EventDateSchema = Type.String({ format: 'date-time' })

export type EventDate = Static<typeof EventDateSchema>

export const PullRequestEventTypeSchema = Type.Union([
  Type.Literal('PULL_REQUEST_CREATED'),
  Type.Literal('PULL_REQUEST_STATUS_CHANGED'),
  Type.Literal('PULL_REQUEST_SOURCE_REFERENCE_UPDATED'),
  Type.Literal('PULL_REQUEST_MERGE_STATE_CHANGED'),
  Type.Literal('PULL_REQUEST_APPROVAL_RULE_CREATED'),
  Type.Literal('PULL_REQUEST_APPROVAL_RULE_UPDATED'),
  Type.Literal('PULL_REQUEST_APPROVAL_RULE_DELETED'),
  Type.Literal('PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN'),
  Type.Literal('PULL_REQUEST_APPROVAL_STATE_CHANGED'),
])

export type PullRequestEventType = Static<typeof PullRequestEventTypeSchema>

export const PullRequestCreatedEventMetadataSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository where the pull request was created.' }),
      ]),
    ),
    sourceCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description: 'The commit ID on the source branch used when the pull request was created.',
        }),
      ]),
    ),
    destinationCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The commit ID of the tip of the branch specified as the destination branch when the pull request was created.',
        }),
      ]),
    ),
    mergeBase: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
        }),
      ]),
    ),
  },
  {
    description:
      'Metadata about the pull request that is used when comparing the pull request source with its destination.',
  },
)

export type PullRequestCreatedEventMetadata = Static<typeof PullRequestCreatedEventMetadataSchema>

export const PullRequestStatusChangedEventMetadataSchema = Type.Object(
  {
    pullRequestStatus: Type.Optional(
      Type.Intersect([
        PullRequestStatusEnumSchema,
        Type.Any({ description: 'The changed status of the pull request.' }),
      ]),
    ),
  },
  { description: 'Information about a change to the status of a pull request.' },
)

export type PullRequestStatusChangedEventMetadata = Static<
  typeof PullRequestStatusChangedEventMetadataSchema
>

export const PullRequestSourceReferenceUpdatedEventMetadataSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository where the pull request was updated.' }),
      ]),
    ),
    beforeCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was updated.',
        }),
      ]),
    ),
    afterCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit in the source branch that was the tip of the branch at the time the pull request was updated.',
        }),
      ]),
    ),
    mergeBase: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The commit ID of the most recent commit that the source branch and the destination branch have in common.',
        }),
      ]),
    ),
  },
  { description: 'Information about an update to the source branch of a pull request.' },
)

export type PullRequestSourceReferenceUpdatedEventMetadata = Static<
  typeof PullRequestSourceReferenceUpdatedEventMetadataSchema
>

export const PullRequestMergedStateChangedEventMetadataSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository where the pull request was created.' }),
      ]),
    ),
    destinationReference: Type.Optional(
      Type.Intersect([
        ReferenceNameSchema,
        Type.Any({ description: 'The name of the branch that the pull request is merged into.' }),
      ]),
    ),
    mergeMetadata: Type.Optional(
      Type.Intersect([
        MergeMetadataSchema,
        Type.Any({ description: 'Information about the merge state change event.' }),
      ]),
    ),
  },
  {
    description:
      'Returns information about the change in the merge state for a pull request event. ',
  },
)

export type PullRequestMergedStateChangedEventMetadata = Static<
  typeof PullRequestMergedStateChangedEventMetadataSchema
>

export const ApprovalRuleEventMetadataSchema = Type.Object(
  {
    approvalRuleName: Type.Optional(
      Type.Intersect([
        ApprovalRuleNameSchema,
        Type.Any({ description: 'The name of the approval rule.' }),
      ]),
    ),
    approvalRuleId: Type.Optional(
      Type.Intersect([
        ApprovalRuleIdSchema,
        Type.Any({ description: 'The system-generated ID of the approval rule.' }),
      ]),
    ),
    approvalRuleContent: Type.Optional(
      Type.Intersect([
        ApprovalRuleContentSchema,
        Type.Any({ description: 'The content of the approval rule.' }),
      ]),
    ),
  },
  { description: 'Returns information about an event for an approval rule.' },
)

export type ApprovalRuleEventMetadata = Static<typeof ApprovalRuleEventMetadataSchema>

export const ApprovalStateSchema = Type.Union([Type.Literal('APPROVE'), Type.Literal('REVOKE')])

export type ApprovalState = Static<typeof ApprovalStateSchema>

export const ApprovalStateChangedEventMetadataSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description: 'The revision ID of the pull request when the approval state changed.',
        }),
      ]),
    ),
    approvalStatus: Type.Optional(
      Type.Intersect([
        ApprovalStateSchema,
        Type.Any({ description: 'The approval status for the pull request.' }),
      ]),
    ),
  },
  { description: 'Returns information about a change in the approval state for a pull request.' },
)

export type ApprovalStateChangedEventMetadata = Static<
  typeof ApprovalStateChangedEventMetadataSchema
>

export const OverrideStatusSchema = Type.Union([Type.Literal('OVERRIDE'), Type.Literal('REVOKE')])

export type OverrideStatus = Static<typeof OverrideStatusSchema>

export const ApprovalRuleOverriddenEventMetadataSchema = Type.Object(
  {
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description: 'The revision ID of the pull request when the override event occurred.',
        }),
      ]),
    ),
    overrideStatus: Type.Optional(
      Type.Intersect([
        OverrideStatusSchema,
        Type.Any({ description: 'The status of the override event.' }),
      ]),
    ),
  },
  {
    description:
      'Returns information about an override event for approval rules for a pull request.',
  },
)

export type ApprovalRuleOverriddenEventMetadata = Static<
  typeof ApprovalRuleOverriddenEventMetadataSchema
>

export const PullRequestEventSchema = Type.Object(
  {
    pullRequestId: Type.Optional(
      Type.Intersect([
        PullRequestIdSchema,
        Type.Any({ description: 'The system-generated ID of the pull request.' }),
      ]),
    ),
    eventDate: Type.Optional(
      Type.Intersect([
        EventDateSchema,
        Type.Any({
          description: 'The day and time of the pull request event, in timestamp format.',
        }),
      ]),
    ),
    pullRequestEventType: Type.Optional(
      Type.Intersect([
        PullRequestEventTypeSchema,
        Type.Any({
          description:
            'The type of the pull request event (for example, a status change event (PULL_REQUEST_STATUS_CHANGED) or update event (PULL_REQUEST_SOURCE_REFERENCE_UPDATED)).',
        }),
      ]),
    ),
    actorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
        }),
      ]),
    ),
    pullRequestCreatedEventMetadata: Type.Optional(
      Type.Intersect([
        PullRequestCreatedEventMetadataSchema,
        Type.Any({
          description:
            'Information about the source and destination branches for the pull request.',
        }),
      ]),
    ),
    pullRequestStatusChangedEventMetadata: Type.Optional(
      Type.Intersect([
        PullRequestStatusChangedEventMetadataSchema,
        Type.Any({
          description: 'Information about the change in status for the pull request event.',
        }),
      ]),
    ),
    pullRequestSourceReferenceUpdatedEventMetadata: Type.Optional(
      Type.Intersect([
        PullRequestSourceReferenceUpdatedEventMetadataSchema,
        Type.Any({
          description: 'Information about the updated source branch for the pull request event. ',
        }),
      ]),
    ),
    pullRequestMergedStateChangedEventMetadata: Type.Optional(
      Type.Intersect([
        PullRequestMergedStateChangedEventMetadataSchema,
        Type.Any({
          description:
            'Information about the change in mergability state for the pull request event.',
        }),
      ]),
    ),
    approvalRuleEventMetadata: Type.Optional(
      Type.Intersect([
        ApprovalRuleEventMetadataSchema,
        Type.Any({ description: 'Information about a pull request event.' }),
      ]),
    ),
    approvalStateChangedEventMetadata: Type.Optional(
      Type.Intersect([
        ApprovalStateChangedEventMetadataSchema,
        Type.Any({ description: 'Information about an approval state change for a pull request.' }),
      ]),
    ),
    approvalRuleOverriddenEventMetadata: Type.Optional(
      Type.Intersect([
        ApprovalRuleOverriddenEventMetadataSchema,
        Type.Any({
          description: 'Information about an approval rule override event for a pull request.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a pull request event.' },
)

export type PullRequestEvent = Static<typeof PullRequestEventSchema>

export const PullRequestEventListSchema = Type.Array(PullRequestEventSchema)

export type PullRequestEventList = Static<typeof PullRequestEventListSchema>

export const DescribePullRequestEventsOutputSchema = Type.Object({
  pullRequestEvents: Type.Intersect([
    PullRequestEventListSchema,
    Type.Any({ description: 'Information about the pull request events.' }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type DescribePullRequestEventsOutput = Static<typeof DescribePullRequestEventsOutputSchema>

export const DescribePullRequestEventsInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  pullRequestEventType: Type.Optional(
    Type.Intersect([
      PullRequestEventTypeSchema,
      Type.Any({
        description:
          'Optional. The pull request event type about which you want to return information.',
      }),
    ]),
  ),
  actorArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the user whose actions resulted in the event. Examples include updating the pull request with more commits or changing the status of a pull request.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 events, which is also the maximum number of events that can be returned in a result.',
      }),
    ]),
  ),
})

export type DescribePullRequestEventsInput = Static<typeof DescribePullRequestEventsInputSchema>

export const InvalidPullRequestEventTypeExceptionSchema = Type.Any()

export type InvalidPullRequestEventTypeException = Static<
  typeof InvalidPullRequestEventTypeExceptionSchema
>

export const InvalidActorArnExceptionSchema = Type.Any()

export type InvalidActorArnException = Static<typeof InvalidActorArnExceptionSchema>

export const ActorDoesNotExistExceptionSchema = Type.Any()

export type ActorDoesNotExistException = Static<typeof ActorDoesNotExistExceptionSchema>

export const InvalidMaxResultsExceptionSchema = Type.Any()

export type InvalidMaxResultsException = Static<typeof InvalidMaxResultsExceptionSchema>

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description:
        'The name of the approval rule template to disassociate from a specified repository.',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description: 'The name of the repository you want to disassociate from the template.',
    }),
  ]),
})

export type DisassociateApprovalRuleTemplateFromRepositoryInput = Static<
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema
>

export const ApprovedSchema = Type.Boolean()

export type Approved = Static<typeof ApprovedSchema>

export const OverriddenSchema = Type.Boolean()

export type Overridden = Static<typeof OverriddenSchema>

export const ApprovalRulesSatisfiedListSchema = Type.Array(ApprovalRuleNameSchema)

export type ApprovalRulesSatisfiedList = Static<typeof ApprovalRulesSatisfiedListSchema>

export const ApprovalRulesNotSatisfiedListSchema = Type.Array(ApprovalRuleNameSchema)

export type ApprovalRulesNotSatisfiedList = Static<typeof ApprovalRulesNotSatisfiedListSchema>

export const EvaluationSchema = Type.Object(
  {
    approved: Type.Optional(
      Type.Intersect([
        ApprovedSchema,
        Type.Any({ description: 'Whether the state of the pull request is approved.' }),
      ]),
    ),
    overridden: Type.Optional(
      Type.Intersect([
        OverriddenSchema,
        Type.Any({
          description:
            'Whether the approval rule requirements for the pull request have been overridden and no longer need to be met.',
        }),
      ]),
    ),
    approvalRulesSatisfied: Type.Optional(
      Type.Intersect([
        ApprovalRulesSatisfiedListSchema,
        Type.Any({
          description: 'The names of the approval rules that have had their conditions met.',
        }),
      ]),
    ),
    approvalRulesNotSatisfied: Type.Optional(
      Type.Intersect([
        ApprovalRulesNotSatisfiedListSchema,
        Type.Any({
          description: 'The names of the approval rules that have not had their conditions met.',
        }),
      ]),
    ),
  },
  {
    description:
      'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const EvaluatePullRequestApprovalRulesOutputSchema = Type.Object({
  evaluation: Type.Intersect([
    EvaluationSchema,
    Type.Any({
      description:
        'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
    }),
  ]),
})

export type EvaluatePullRequestApprovalRulesOutput = Static<
  typeof EvaluatePullRequestApprovalRulesOutputSchema
>

export const EvaluatePullRequestApprovalRulesInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({ description: 'The system-generated ID of the pull request you want to evaluate.' }),
  ]),
  revisionId: Type.Intersect([
    RevisionIdSchema,
    Type.Any({
      description:
        'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
    }),
  ]),
})

export type EvaluatePullRequestApprovalRulesInput = Static<
  typeof EvaluatePullRequestApprovalRulesInputSchema
>

export const InvalidRevisionIdExceptionSchema = Type.Any()

export type InvalidRevisionIdException = Static<typeof InvalidRevisionIdExceptionSchema>

export const RevisionIdRequiredExceptionSchema = Type.Any()

export type RevisionIdRequiredException = Static<typeof RevisionIdRequiredExceptionSchema>

export const RevisionNotCurrentExceptionSchema = Type.Any()

export type RevisionNotCurrentException = Static<typeof RevisionNotCurrentExceptionSchema>

export const GetApprovalRuleTemplateOutputSchema = Type.Object({
  approvalRuleTemplate: Type.Intersect([
    ApprovalRuleTemplateSchema,
    Type.Any({ description: 'The content and structure of the approval rule template.' }),
  ]),
})

export type GetApprovalRuleTemplateOutput = Static<typeof GetApprovalRuleTemplateOutputSchema>

export const GetApprovalRuleTemplateInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description: 'The name of the approval rule template for which you want to get information.',
    }),
  ]),
})

export type GetApprovalRuleTemplateInput = Static<typeof GetApprovalRuleTemplateInputSchema>

export const BlobSchema = Type.String()

export type Blob = Static<typeof BlobSchema>

export const GetBlobOutputSchema = Type.Object(
  {
    content: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'The content of the blob, usually a file.' }),
    ]),
  },
  { description: 'Represents the output of a get blob operation.' },
)

export type GetBlobOutput = Static<typeof GetBlobOutputSchema>

export const GetBlobInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that contains the blob.' }),
    ]),
    blobId: Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The ID of the blob, which is its SHA-1 pointer.' }),
    ]),
  },
  { description: 'Represents the input of a get blob operation.' },
)

export type GetBlobInput = Static<typeof GetBlobInputSchema>

export const BlobIdRequiredExceptionSchema = Type.Any()

export type BlobIdRequiredException = Static<typeof BlobIdRequiredExceptionSchema>

export const InvalidBlobIdExceptionSchema = Type.Any()

export type InvalidBlobIdException = Static<typeof InvalidBlobIdExceptionSchema>

export const BlobIdDoesNotExistExceptionSchema = Type.Any()

export type BlobIdDoesNotExistException = Static<typeof BlobIdDoesNotExistExceptionSchema>

export const FileTooLargeExceptionSchema = Type.Any()

export type FileTooLargeException = Static<typeof FileTooLargeExceptionSchema>

export const GetBranchOutputSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.Intersect([BranchInfoSchema, Type.Any({ description: 'The name of the branch.' })]),
    ),
  },
  { description: 'Represents the output of a get branch operation.' },
)

export type GetBranchOutput = Static<typeof GetBranchOutputSchema>

export const GetBranchInputSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({
          description:
            'The name of the repository that contains the branch for which you want to retrieve information.',
        }),
      ]),
    ),
    branchName: Type.Optional(
      Type.Intersect([
        BranchNameSchema,
        Type.Any({
          description: 'The name of the branch for which you want to retrieve information.',
        }),
      ]),
    ),
  },
  { description: 'Represents the input of a get branch operation.' },
)

export type GetBranchInput = Static<typeof GetBranchInputSchema>

export const GetCommentOutputSchema = Type.Object({
  comment: Type.Optional(
    Type.Intersect([CommentSchema, Type.Any({ description: 'The contents of the comment.' })]),
  ),
})

export type GetCommentOutput = Static<typeof GetCommentOutputSchema>

export const GetCommentInputSchema = Type.Object({
  commentId: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description:
        'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    }),
  ]),
})

export type GetCommentInput = Static<typeof GetCommentInputSchema>

export const ReactionEmojiSchema = Type.String()

export type ReactionEmoji = Static<typeof ReactionEmojiSchema>

export const ReactionShortCodeSchema = Type.String()

export type ReactionShortCode = Static<typeof ReactionShortCodeSchema>

export const ReactionUnicodeSchema = Type.String()

export type ReactionUnicode = Static<typeof ReactionUnicodeSchema>

export const ReactionValueFormatsSchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.Intersect([
        ReactionEmojiSchema,
        Type.Any({
          description:
            'The Emoji Version 1.0 graphic of the reaction. These graphics are interpreted slightly differently on different operating systems.',
        }),
      ]),
    ),
    shortCode: Type.Optional(
      Type.Intersect([
        ReactionShortCodeSchema,
        Type.Any({
          description:
            'The emoji short code for the reaction. Short codes are interpreted slightly differently on different operating systems. ',
        }),
      ]),
    ),
    unicode: Type.Optional(
      Type.Intersect([
        ReactionUnicodeSchema,
        Type.Any({ description: 'The Unicode codepoint for the reaction.' }),
      ]),
    ),
  },
  {
    description:
      'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  },
)

export type ReactionValueFormats = Static<typeof ReactionValueFormatsSchema>

export const ReactionUsersListSchema = Type.Array(ArnSchema)

export type ReactionUsersList = Static<typeof ReactionUsersListSchema>

export const ReactionForCommentSchema = Type.Object(
  {
    reaction: Type.Optional(
      Type.Intersect([
        ReactionValueFormatsSchema,
        Type.Any({ description: 'The reaction for a specified comment.' }),
      ]),
    ),
    reactionUsers: Type.Optional(
      Type.Intersect([
        ReactionUsersListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of users who have provided reactions to the comment.',
        }),
      ]),
    ),
    reactionsFromDeletedUsersCount: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description:
            'A numerical count of users who reacted with the specified emoji whose identities have been subsequently deleted from IAM. While these IAM users or roles no longer exist, the reactions might still appear in total reaction counts.',
        }),
      ]),
    ),
  },
  { description: 'Information about the reaction values provided by users on a comment.' },
)

export type ReactionForComment = Static<typeof ReactionForCommentSchema>

export const ReactionsForCommentListSchema = Type.Array(ReactionForCommentSchema)

export type ReactionsForCommentList = Static<typeof ReactionsForCommentListSchema>

export const GetCommentReactionsOutputSchema = Type.Object({
  reactionsForComment: Type.Intersect([
    ReactionsForCommentListSchema,
    Type.Any({ description: 'An array of reactions to the specified comment.' }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type GetCommentReactionsOutput = Static<typeof GetCommentReactionsOutputSchema>

export const GetCommentReactionsInputSchema = Type.Object({
  commentId: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description: 'The ID of the comment for which you want to get reactions information.',
    }),
  ]),
  reactionUserArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results. ',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results. The default is the same as the allowed maximum, 1,000.',
      }),
    ]),
  ),
})

export type GetCommentReactionsInput = Static<typeof GetCommentReactionsInputSchema>

export const InvalidReactionUserArnExceptionSchema = Type.Any()

export type InvalidReactionUserArnException = Static<typeof InvalidReactionUserArnExceptionSchema>

export const PositionSchema = Type.Integer()

export type Position = Static<typeof PositionSchema>

export const RelativeFileVersionEnumSchema = Type.Union([
  Type.Literal('BEFORE'),
  Type.Literal('AFTER'),
])

export type RelativeFileVersionEnum = Static<typeof RelativeFileVersionEnumSchema>

export const LocationSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The name of the file being compared, including its extension and subdirectory, if any.',
        }),
      ]),
    ),
    filePosition: Type.Optional(
      Type.Intersect([
        PositionSchema,
        Type.Any({
          description: 'The position of a change in a compared file, in line number format.',
        }),
      ]),
    ),
    relativeFileVersion: Type.Optional(
      Type.Intersect([
        RelativeFileVersionEnumSchema,
        Type.Any({
          description:
            'In a comparison of commits or a pull request, whether the change is in the before or after of that comparison.',
        }),
      ]),
    ),
  },
  {
    description:
      'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  },
)

export type Location = Static<typeof LocationSchema>

export const CommentsSchema = Type.Array(CommentSchema)

export type Comments = Static<typeof CommentsSchema>

export const CommentsForComparedCommitSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository that contains the compared commits.' }),
      ]),
    ),
    beforeCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit used to establish the before of the comparison.',
        }),
      ]),
    ),
    afterCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit used to establish the after of the comparison.',
        }),
      ]),
    ),
    beforeBlobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full blob ID of the commit used to establish the before of the comparison.',
        }),
      ]),
    ),
    afterBlobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full blob ID of the commit used to establish the after of the comparison.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({
          description:
            'Location information about the comment on the comparison, including the file name, line number, and whether the version of the file where the comment was made is BEFORE or AFTER.',
        }),
      ]),
    ),
    comments: Type.Optional(
      Type.Intersect([
        CommentsSchema,
        Type.Any({
          description:
            'An array of comment objects. Each comment object contains information about a comment on the comparison between commits.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about comments on the comparison between two commits.' },
)

export type CommentsForComparedCommit = Static<typeof CommentsForComparedCommitSchema>

export const CommentsForComparedCommitDataSchema = Type.Array(CommentsForComparedCommitSchema)

export type CommentsForComparedCommitData = Static<typeof CommentsForComparedCommitDataSchema>

export const GetCommentsForComparedCommitOutputSchema = Type.Object({
  commentsForComparedCommitData: Type.Optional(
    Type.Intersect([
      CommentsForComparedCommitDataSchema,
      Type.Any({ description: 'A list of comment objects on the compared commit.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type GetCommentsForComparedCommitOutput = Static<
  typeof GetCommentsForComparedCommitOutputSchema
>

export const GetCommentsForComparedCommitInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you want to compare commits.' }),
  ]),
  beforeCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'To establish the directionality of the comparison, the full commit ID of the before commit.',
      }),
    ]),
  ),
  afterCommitId: Type.Intersect([
    CommitIdSchema,
    Type.Any({
      description:
        'To establish the directionality of the comparison, the full commit ID of the after commit.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that when provided in a request, returns the next batch of the results. ',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments, but you can configure up to 500.',
      }),
    ]),
  ),
})

export type GetCommentsForComparedCommitInput = Static<
  typeof GetCommentsForComparedCommitInputSchema
>

export const CommentsForPullRequestSchema = Type.Object(
  {
    pullRequestId: Type.Optional(
      Type.Intersect([
        PullRequestIdSchema,
        Type.Any({ description: 'The system-generated ID of the pull request.' }),
      ]),
    ),
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name of the repository that contains the pull request.' }),
      ]),
    ),
    beforeCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit that was the tip of the destination branch when the pull request was created. This commit is superceded by the after commit in the source branch when and if you merge the source branch into the destination branch.',
        }),
      ]),
    ),
    afterCommitId: Type.Optional(
      Type.Intersect([
        CommitIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit that was the tip of the source branch at the time the comment was made. ',
        }),
      ]),
    ),
    beforeBlobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full blob ID of the file on which you want to comment on the destination commit.',
        }),
      ]),
    ),
    afterBlobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full blob ID of the file on which you want to comment on the source commit.',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({
          description:
            'Location information about the comment on the pull request, including the file name, line number, and whether the version of the file where the comment was made is BEFORE (destination branch) or AFTER (source branch).',
        }),
      ]),
    ),
    comments: Type.Optional(
      Type.Intersect([
        CommentsSchema,
        Type.Any({
          description:
            'An array of comment objects. Each comment object contains information about a comment on the pull request.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about comments on a pull request.' },
)

export type CommentsForPullRequest = Static<typeof CommentsForPullRequestSchema>

export const CommentsForPullRequestDataSchema = Type.Array(CommentsForPullRequestSchema)

export type CommentsForPullRequestData = Static<typeof CommentsForPullRequestDataSchema>

export const GetCommentsForPullRequestOutputSchema = Type.Object({
  commentsForPullRequestData: Type.Optional(
    Type.Intersect([
      CommentsForPullRequestDataSchema,
      Type.Any({ description: 'An array of comment objects on the pull request.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type GetCommentsForPullRequestOutput = Static<typeof GetCommentsForPullRequestOutputSchema>

export const GetCommentsForPullRequestInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  repositoryName: Type.Optional(
    Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that contains the pull request.' }),
    ]),
  ),
  beforeCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
      }),
    ]),
  ),
  afterCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'The full commit ID of the commit in the source branch that was the tip of the branch at the time the comment was made.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results. The default is 100 comments. You can return up to 500 comments with a single request.',
      }),
    ]),
  ),
})

export type GetCommentsForPullRequestInput = Static<typeof GetCommentsForPullRequestInputSchema>

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = Type.Any()

export type RepositoryNotAssociatedWithPullRequestException = Static<
  typeof RepositoryNotAssociatedWithPullRequestExceptionSchema
>

export const GetCommitOutputSchema = Type.Object(
  {
    commit: Type.Intersect([
      CommitSchema,
      Type.Any({
        description:
          'A commit data type object that contains information about the specified commit.',
      }),
    ]),
  },
  { description: 'Represents the output of a get commit operation.' },
)

export type GetCommitOutput = Static<typeof GetCommitOutputSchema>

export const GetCommitInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to which the commit was made.' }),
    ]),
    commitId: Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The commit ID. Commit IDs are the full SHA ID of the commit.' }),
    ]),
  },
  { description: 'Represents the input of a get commit operation.' },
)

export type GetCommitInput = Static<typeof GetCommitInputSchema>

export const CommitIdDoesNotExistExceptionSchema = Type.Any()

export type CommitIdDoesNotExistException = Static<typeof CommitIdDoesNotExistExceptionSchema>

export const ModeSchema = Type.String()

export type Mode = Static<typeof ModeSchema>

export const BlobMetadataSchema = Type.Object(
  {
    blobId: Type.Optional(
      Type.Intersect([ObjectIdSchema, Type.Any({ description: 'The full ID of the blob.' })]),
    ),
    path: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The path to the blob and associated file name, if any.' }),
      ]),
    ),
    mode: Type.Optional(
      Type.Intersect([
        ModeSchema,
        Type.Any({
          description:
            '<p>The file mode permissions of the blob. File mode permission codes include:</p> <ul> <li> <p> <code>100644</code> indicates read/write</p> </li> <li> <p> <code>100755</code> indicates read/write/execute</p> </li> <li> <p> <code>160000</code> indicates a submodule</p> </li> <li> <p> <code>120000</code> indicates a symlink</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a specific Git blob object.' },
)

export type BlobMetadata = Static<typeof BlobMetadataSchema>

export const DifferenceSchema = Type.Object(
  {
    beforeBlob: Type.Optional(
      Type.Intersect([
        BlobMetadataSchema,
        Type.Any({
          description:
            'Information about a <code>beforeBlob</code> data type object, including the ID, the file mode permission code, and the path.',
        }),
      ]),
    ),
    afterBlob: Type.Optional(
      Type.Intersect([
        BlobMetadataSchema,
        Type.Any({
          description:
            'Information about an <code>afterBlob</code> data type object, including the ID, the file mode permission code, and the path.',
        }),
      ]),
    ),
    changeType: Type.Optional(
      Type.Intersect([
        ChangeTypeEnumSchema,
        Type.Any({
          description:
            'Whether the change type of the difference is an addition (A), deletion (D), or modification (M).',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a set of differences for a commit specifier.' },
)

export type Difference = Static<typeof DifferenceSchema>

export const DifferenceListSchema = Type.Array(DifferenceSchema)

export type DifferenceList = Static<typeof DifferenceListSchema>

export const GetDifferencesOutputSchema = Type.Object({
  differences: Type.Optional(
    Type.Intersect([
      DifferenceListSchema,
      Type.Any({
        description:
          'A data type object that contains information about the differences, including whether the difference is added, modified, or deleted (A, D, M).',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type GetDifferencesOutput = Static<typeof GetDifferencesOutputSchema>

export const LimitSchema = Type.Integer()

export type Limit = Static<typeof LimitSchema>

export const GetDifferencesInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you want to get differences.' }),
  ]),
  beforeCommitSpecifier: Type.Optional(
    Type.Intersect([
      CommitNameSchema,
      Type.Any({
        description:
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
      }),
    ]),
  ),
  afterCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
    }),
  ]),
  beforePath: Type.Optional(
    Type.Intersect([
      PathSchema,
      Type.Any({
        description:
          'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
      }),
    ]),
  ),
  afterPath: Type.Optional(
    Type.Intersect([
      PathSchema,
      Type.Any({
        description:
          'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      LimitSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
})

export type GetDifferencesInput = Static<typeof GetDifferencesInputSchema>

export const PathDoesNotExistExceptionSchema = Type.Any()

export type PathDoesNotExistException = Static<typeof PathDoesNotExistExceptionSchema>

export const ObjectSizeSchema = Type.Integer()

export type ObjectSize = Static<typeof ObjectSizeSchema>

export const GetFileOutputSchema = Type.Object({
  commitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The full commit ID of the commit that contains the content returned by GetFile.',
    }),
  ]),
  blobId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({ description: 'The blob ID of the object that represents the file content.' }),
  ]),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        'The fully qualified path to the specified file. Returns the name and extension of the file.',
    }),
  ]),
  fileMode: Type.Intersect([
    FileModeTypeEnumSchema,
    Type.Any({
      description:
        '<p>The extrapolated file mode permissions of the blob. Valid values include strings such as EXECUTABLE and not numeric values.</p> <note> <p>The file mode permissions returned by this API are not the standard file mode permission values, such as 100644, but rather extrapolated values. See the supported return values.</p> </note>',
    }),
  ]),
  fileSize: Type.Intersect([
    ObjectSizeSchema,
    Type.Any({ description: 'The size of the contents of the file, in bytes.' }),
  ]),
  fileContent: Type.Intersect([
    FileContentSchema,
    Type.Any({
      description:
        'The base-64 encoded binary data object that represents the content of the file.',
    }),
  ]),
})

export type GetFileOutput = Static<typeof GetFileOutputSchema>

export const GetFileInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository that contains the file.' }),
  ]),
  commitSpecifier: Type.Optional(
    Type.Intersect([
      CommitNameSchema,
      Type.Any({
        description:
          'The fully quaified reference that identifies the commit that contains the file. For example, you can specify a full commit ID, a tag, a branch name, or a reference such as refs/heads/master. If none is provided, the head commit is used.',
      }),
    ]),
  ),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        'The fully qualified path to the file, including the full name and extension of the file. For example, /examples/file.md is the fully qualified path to a file named file.md in a folder named examples.',
    }),
  ]),
})

export type GetFileInput = Static<typeof GetFileInputSchema>

export const FolderSchema = Type.Object(
  {
    treeId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
        }),
      ]),
    ),
    absolutePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The fully qualified path of the folder in the repository.' }),
      ]),
    ),
    relativePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The relative path of the specified folder from the folder where the query originated.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a folder in a repository.' },
)

export type Folder = Static<typeof FolderSchema>

export const FolderListSchema = Type.Array(FolderSchema)

export type FolderList = Static<typeof FolderListSchema>

export const FileSchema = Type.Object(
  {
    blobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The blob ID that contains the file information.' }),
      ]),
    ),
    absolutePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({ description: 'The fully qualified path to the file in the repository.' }),
      ]),
    ),
    relativePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description: 'The relative path of the file from the folder where the query originated.',
        }),
      ]),
    ),
    fileMode: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description:
            'The extrapolated file mode permissions for the file. Valid values include EXECUTABLE and NORMAL.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a file in a repository.' },
)

export type File = Static<typeof FileSchema>

export const FileListSchema = Type.Array(FileSchema)

export type FileList = Static<typeof FileListSchema>

export const SymbolicLinkSchema = Type.Object(
  {
    blobId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description: 'The blob ID that contains the information about the symbolic link.',
        }),
      ]),
    ),
    absolutePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description: 'The fully qualified path to the folder that contains the symbolic link.',
        }),
      ]),
    ),
    relativePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The relative path of the symbolic link from the folder where the query originated.',
        }),
      ]),
    ),
    fileMode: Type.Optional(
      Type.Intersect([
        FileModeTypeEnumSchema,
        Type.Any({
          description:
            'The file mode permissions of the blob that cotains information about the symbolic link.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a symbolic link in a repository folder.' },
)

export type SymbolicLink = Static<typeof SymbolicLinkSchema>

export const SymbolicLinkListSchema = Type.Array(SymbolicLinkSchema)

export type SymbolicLinkList = Static<typeof SymbolicLinkListSchema>

export const SubModuleSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The commit ID that contains the reference to the submodule.' }),
      ]),
    ),
    absolutePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The fully qualified path to the folder that contains the reference to the submodule.',
        }),
      ]),
    ),
    relativePath: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'The relative path of the submodule from the folder where the query originated.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a submodule reference in a repository folder.' },
)

export type SubModule = Static<typeof SubModuleSchema>

export const SubModuleListSchema = Type.Array(SubModuleSchema)

export type SubModuleList = Static<typeof SubModuleListSchema>

export const GetFolderOutputSchema = Type.Object({
  commitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The full commit ID used as a reference for the returned version of the folder content.',
    }),
  ]),
  folderPath: Type.Intersect([
    PathSchema,
    Type.Any({
      description: 'The fully qualified path of the folder whose contents are returned.',
    }),
  ]),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full SHA-1 pointer of the tree information for the commit that contains the folder.',
      }),
    ]),
  ),
  subFolders: Type.Optional(
    Type.Intersect([
      FolderListSchema,
      Type.Any({
        description: 'The list of folders that exist under the specified folder, if any.',
      }),
    ]),
  ),
  files: Type.Optional(
    Type.Intersect([
      FileListSchema,
      Type.Any({ description: 'The list of files in the specified folder, if any.' }),
    ]),
  ),
  symbolicLinks: Type.Optional(
    Type.Intersect([
      SymbolicLinkListSchema,
      Type.Any({
        description:
          'The list of symbolic links to other files and folders in the specified folder, if any.',
      }),
    ]),
  ),
  subModules: Type.Optional(
    Type.Intersect([
      SubModuleListSchema,
      Type.Any({ description: 'The list of submodules in the specified folder, if any.' }),
    ]),
  ),
})

export type GetFolderOutput = Static<typeof GetFolderOutputSchema>

export const GetFolderInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository.' }),
  ]),
  commitSpecifier: Type.Optional(
    Type.Intersect([
      CommitNameSchema,
      Type.Any({
        description:
          "A fully qualified reference used to identify a commit that contains the version of the folder's content to return. A fully qualified reference can be a commit ID, branch name, tag, or reference such as HEAD. If no specifier is provided, the folder content is returned as it exists in the HEAD commit.",
      }),
    ]),
  ),
  folderPath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        'The fully qualified path to the folder whose contents are returned, including the folder name. For example, /examples is a fully-qualified path to a folder named examples that was created off of the root directory (/) of a repository. ',
    }),
  ]),
})

export type GetFolderInput = Static<typeof GetFolderInputSchema>

export const FolderDoesNotExistExceptionSchema = Type.Any()

export type FolderDoesNotExistException = Static<typeof FolderDoesNotExistExceptionSchema>

export const GetMergeCommitOutputSchema = Type.Object({
  sourceCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The commit ID of the source commit specifier that was used in the merge evaluation.',
      }),
    ]),
  ),
  destinationCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The commit ID of the destination commit specifier that was used in the merge evaluation.',
      }),
    ]),
  ),
  baseCommitId: Type.Optional(
    Type.Intersect([ObjectIdSchema, Type.Any({ description: 'The commit ID of the merge base.' })]),
  ),
  mergedCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The commit ID for the merge commit created when the source branch was merged into the destination branch. If the fast-forward merge strategy was used, there is no merge commit.',
      }),
    ]),
  ),
})

export type GetMergeCommitOutput = Static<typeof GetMergeCommitOutputSchema>

export const GetMergeCommitInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository that contains the merge commit about which you want to get information.',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
})

export type GetMergeCommitInput = Static<typeof GetMergeCommitInputSchema>

export const IsMergeableSchema = Type.Boolean()

export type IsMergeable = Static<typeof IsMergeableSchema>

export const ConflictMetadataListSchema = Type.Array(ConflictMetadataSchema)

export type ConflictMetadataList = Static<typeof ConflictMetadataListSchema>

export const GetMergeConflictsOutputSchema = Type.Object({
  mergeable: Type.Intersect([
    IsMergeableSchema,
    Type.Any({
      description:
        'A Boolean value that indicates whether the code is mergeable by the specified merge option.',
    }),
  ]),
  destinationCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    }),
  ]),
  sourceCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
    }),
  ]),
  baseCommitId: Type.Optional(
    Type.Intersect([ObjectIdSchema, Type.Any({ description: 'The commit ID of the merge base.' })]),
  ),
  conflictMetadataList: Type.Intersect([
    ConflictMetadataListSchema,
    Type.Any({
      description:
        'A list of metadata for any conflicting files. If the specified merge strategy is FAST_FORWARD_MERGE, this list is always empty.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that can be used in a request to return the next batch of the results.',
      }),
    ]),
  ),
})

export type GetMergeConflictsOutput = Static<typeof GetMergeConflictsOutputSchema>

export const GetMergeConflictsInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where the pull request was created.' }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  mergeOption: Type.Intersect([
    MergeOptionTypeEnumSchema,
    Type.Any({ description: 'The merge option or strategy you want to use to merge the code. ' }),
  ]),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  maxConflictFiles: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum number of files to include in the output.' }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
})

export type GetMergeConflictsInput = Static<typeof GetMergeConflictsInputSchema>

export const InvalidDestinationCommitSpecifierExceptionSchema = Type.Any()

export type InvalidDestinationCommitSpecifierException = Static<
  typeof InvalidDestinationCommitSpecifierExceptionSchema
>

export const InvalidSourceCommitSpecifierExceptionSchema = Type.Any()

export type InvalidSourceCommitSpecifierException = Static<
  typeof InvalidSourceCommitSpecifierExceptionSchema
>

export const MergeOptionsSchema = Type.Array(MergeOptionTypeEnumSchema)

export type MergeOptions = Static<typeof MergeOptionsSchema>

export const GetMergeOptionsOutputSchema = Type.Object({
  mergeOptions: Type.Intersect([
    MergeOptionsSchema,
    Type.Any({ description: 'The merge option or strategy used to merge the code.' }),
  ]),
  sourceCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the source commit specifier that was used in the merge evaluation.',
    }),
  ]),
  destinationCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The commit ID of the destination commit specifier that was used in the merge evaluation.',
    }),
  ]),
  baseCommitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({ description: 'The commit ID of the merge base.' }),
  ]),
})

export type GetMergeOptionsOutput = Static<typeof GetMergeOptionsOutputSchema>

export const GetMergeOptionsInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository that contains the commits about which you want to get merge options.',
    }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
})

export type GetMergeOptionsInput = Static<typeof GetMergeOptionsInputSchema>

export const GetPullRequestOutputSchema = Type.Object({
  pullRequest: Type.Intersect([
    PullRequestSchema,
    Type.Any({ description: 'Information about the specified pull request.' }),
  ]),
})

export type GetPullRequestOutput = Static<typeof GetPullRequestOutputSchema>

export const GetPullRequestInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
})

export type GetPullRequestInput = Static<typeof GetPullRequestInputSchema>

export const ApprovalSchema = Type.Object(
  {
    userArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the user.' }),
      ]),
    ),
    approvalState: Type.Optional(
      Type.Intersect([
        ApprovalStateSchema,
        Type.Any({
          description:
            'The state of the approval, APPROVE or REVOKE. REVOKE states are not stored.',
        }),
      ]),
    ),
  },
  { description: 'Returns information about a specific approval on a pull request.' },
)

export type Approval = Static<typeof ApprovalSchema>

export const ApprovalListSchema = Type.Array(ApprovalSchema)

export type ApprovalList = Static<typeof ApprovalListSchema>

export const GetPullRequestApprovalStatesOutputSchema = Type.Object({
  approvals: Type.Optional(
    Type.Intersect([
      ApprovalListSchema,
      Type.Any({ description: 'Information about users who have approved the pull request.' }),
    ]),
  ),
})

export type GetPullRequestApprovalStatesOutput = Static<
  typeof GetPullRequestApprovalStatesOutputSchema
>

export const GetPullRequestApprovalStatesInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({ description: 'The system-generated ID for the pull request.' }),
  ]),
  revisionId: Type.Intersect([
    RevisionIdSchema,
    Type.Any({ description: 'The system-generated ID for the pull request revision.' }),
  ]),
})

export type GetPullRequestApprovalStatesInput = Static<
  typeof GetPullRequestApprovalStatesInputSchema
>

export const GetPullRequestOverrideStateOutputSchema = Type.Object({
  overridden: Type.Optional(
    Type.Intersect([
      OverriddenSchema,
      Type.Any({
        description:
          'A Boolean value that indicates whether a pull request has had its rules set aside (TRUE) or whether all approval rules still apply (FALSE).',
      }),
    ]),
  ),
  overrider: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
      }),
    ]),
  ),
})

export type GetPullRequestOverrideStateOutput = Static<
  typeof GetPullRequestOverrideStateOutputSchema
>

export const GetPullRequestOverrideStateInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The ID of the pull request for which you want to get information about whether approval rules have been set aside (overridden).',
    }),
  ]),
  revisionId: Type.Intersect([
    RevisionIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the revision for the pull request. To retrieve the most recent revision ID, use <a>GetPullRequest</a>.',
    }),
  ]),
})

export type GetPullRequestOverrideStateInput = Static<typeof GetPullRequestOverrideStateInputSchema>

export const GetRepositoryOutputSchema = Type.Object(
  {
    repositoryMetadata: Type.Optional(
      Type.Intersect([
        RepositoryMetadataSchema,
        Type.Any({ description: 'Information about the repository.' }),
      ]),
    ),
  },
  { description: 'Represents the output of a get repository operation.' },
)

export type GetRepositoryOutput = Static<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to get information about.' }),
    ]),
  },
  { description: 'Represents the input of a get repository operation.' },
)

export type GetRepositoryInput = Static<typeof GetRepositoryInputSchema>

export const RepositoryTriggersConfigurationIdSchema = Type.String()

export type RepositoryTriggersConfigurationId = Static<
  typeof RepositoryTriggersConfigurationIdSchema
>

export const RepositoryTriggerNameSchema = Type.String()

export type RepositoryTriggerName = Static<typeof RepositoryTriggerNameSchema>

export const RepositoryTriggerCustomDataSchema = Type.String()

export type RepositoryTriggerCustomData = Static<typeof RepositoryTriggerCustomDataSchema>

export const BranchNameListSchema = Type.Array(BranchNameSchema)

export type BranchNameList = Static<typeof BranchNameListSchema>

export const RepositoryTriggerEventEnumSchema = Type.Union([
  Type.Literal('all'),
  Type.Literal('updateReference'),
  Type.Literal('createReference'),
  Type.Literal('deleteReference'),
])

export type RepositoryTriggerEventEnum = Static<typeof RepositoryTriggerEventEnumSchema>

export const RepositoryTriggerEventListSchema = Type.Array(RepositoryTriggerEventEnumSchema)

export type RepositoryTriggerEventList = Static<typeof RepositoryTriggerEventListSchema>

export const RepositoryTriggerSchema = Type.Object(
  {
    name: Type.Intersect([
      RepositoryTriggerNameSchema,
      Type.Any({ description: 'The name of the trigger.' }),
    ]),
    destinationArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the resource that is the target for a trigger (for example, the ARN of a topic in Amazon SNS).',
      }),
    ]),
    customData: Type.Optional(
      Type.Intersect([
        RepositoryTriggerCustomDataSchema,
        Type.Any({
          description:
            'Any custom data associated with the trigger to be included in the information sent to the target of the trigger.',
        }),
      ]),
    ),
    branches: Type.Optional(
      Type.Intersect([
        BranchNameListSchema,
        Type.Any({
          description:
            '<p>The branches to be included in the trigger configuration. If you specify an empty array, the trigger applies to all branches.</p> <note> <p>Although no content is required in the array, you must include the array itself.</p> </note>',
        }),
      ]),
    ),
    events: Type.Intersect([
      RepositoryTriggerEventListSchema,
      Type.Any({
        description:
          '<p>The repository events that cause the trigger to run actions in another service, such as sending a notification through Amazon SNS. </p> <note> <p>The valid value "all" cannot be used with any other values.</p> </note>',
      }),
    ]),
  },
  { description: 'Information about a trigger for a repository.' },
)

export type RepositoryTrigger = Static<typeof RepositoryTriggerSchema>

export const RepositoryTriggersListSchema = Type.Array(RepositoryTriggerSchema)

export type RepositoryTriggersList = Static<typeof RepositoryTriggersListSchema>

export const GetRepositoryTriggersOutputSchema = Type.Object(
  {
    configurationId: Type.Optional(
      Type.Intersect([
        RepositoryTriggersConfigurationIdSchema,
        Type.Any({ description: 'The system-generated unique ID for the trigger.' }),
      ]),
    ),
    triggers: Type.Optional(
      Type.Intersect([
        RepositoryTriggersListSchema,
        Type.Any({ description: 'The JSON block of configuration information for each trigger.' }),
      ]),
    ),
  },
  { description: 'Represents the output of a get repository triggers operation.' },
)

export type GetRepositoryTriggersOutput = Static<typeof GetRepositoryTriggersOutputSchema>

export const GetRepositoryTriggersInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository for which the trigger is configured.' }),
    ]),
  },
  { description: 'Represents the input of a get repository triggers operation.' },
)

export type GetRepositoryTriggersInput = Static<typeof GetRepositoryTriggersInputSchema>

export const ApprovalRuleTemplateNameListSchema = Type.Array(ApprovalRuleTemplateNameSchema)

export type ApprovalRuleTemplateNameList = Static<typeof ApprovalRuleTemplateNameListSchema>

export const ListApprovalRuleTemplatesOutputSchema = Type.Object({
  approvalRuleTemplateNames: Type.Optional(
    Type.Intersect([
      ApprovalRuleTemplateNameListSchema,
      Type.Any({
        description:
          'The names of all the approval rule templates found in the AWS Region for your AWS account.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that allows the operation to batch the next results of the operation.',
      }),
    ]),
  ),
})

export type ListApprovalRuleTemplatesOutput = Static<typeof ListApprovalRuleTemplatesOutputSchema>

export const ListApprovalRuleTemplatesInputSchema = Type.Object({
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results.',
      }),
    ]),
  ),
})

export type ListApprovalRuleTemplatesInput = Static<typeof ListApprovalRuleTemplatesInputSchema>

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = Type.Object({
  approvalRuleTemplateNames: Type.Optional(
    Type.Intersect([
      ApprovalRuleTemplateNameListSchema,
      Type.Any({
        description: 'The names of all approval rule templates associated with the repository.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that allows the operation to batch the next results of the operation.',
      }),
    ]),
  ),
})

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput = Static<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository for which you want to list all associated approval rule templates.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results.',
      }),
    ]),
  ),
})

export type ListAssociatedApprovalRuleTemplatesForRepositoryInput = Static<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema
>

export const ListBranchesOutputSchema = Type.Object(
  {
    branches: Type.Optional(
      Type.Intersect([
        BranchNameListSchema,
        Type.Any({ description: 'The list of branch names.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'An enumeration token that returns the batch of the results.' }),
      ]),
    ),
  },
  { description: 'Represents the output of a list branches operation.' },
)

export type ListBranchesOutput = Static<typeof ListBranchesOutputSchema>

export const ListBranchesInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository that contains the branches.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'An enumeration token that allows the operation to batch the results.',
        }),
      ]),
    ),
  },
  { description: 'Represents the input of a list branches operation.' },
)

export type ListBranchesInput = Static<typeof ListBranchesInputSchema>

export const PullRequestIdListSchema = Type.Array(PullRequestIdSchema)

export type PullRequestIdList = Static<typeof PullRequestIdListSchema>

export const ListPullRequestsOutputSchema = Type.Object({
  pullRequestIds: Type.Intersect([
    PullRequestIdListSchema,
    Type.Any({ description: 'The system-generated IDs of the pull requests.' }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that allows the operation to batch the next results of the operation.',
      }),
    ]),
  ),
})

export type ListPullRequestsOutput = Static<typeof ListPullRequestsOutputSchema>

export const ListPullRequestsInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description: 'The name of the repository for which you want to list pull requests.',
    }),
  ]),
  authorArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Optional. The Amazon Resource Name (ARN) of the user who created the pull request. If used, this filters the results to pull requests created by that user.',
      }),
    ]),
  ),
  pullRequestStatus: Type.Optional(
    Type.Intersect([
      PullRequestStatusEnumSchema,
      Type.Any({
        description:
          'Optional. The status of the pull request. If used, this refines the results to the pull requests that match the specified status.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results.',
      }),
    ]),
  ),
})

export type ListPullRequestsInput = Static<typeof ListPullRequestsInputSchema>

export const InvalidPullRequestStatusExceptionSchema = Type.Any()

export type InvalidPullRequestStatusException = Static<
  typeof InvalidPullRequestStatusExceptionSchema
>

export const InvalidAuthorArnExceptionSchema = Type.Any()

export type InvalidAuthorArnException = Static<typeof InvalidAuthorArnExceptionSchema>

export const AuthorDoesNotExistExceptionSchema = Type.Any()

export type AuthorDoesNotExistException = Static<typeof AuthorDoesNotExistExceptionSchema>

export const RepositoryNameIdPairSchema = Type.Object(
  {
    repositoryName: Type.Optional(
      Type.Intersect([
        RepositoryNameSchema,
        Type.Any({ description: 'The name associated with the repository.' }),
      ]),
    ),
    repositoryId: Type.Optional(
      Type.Intersect([
        RepositoryIdSchema,
        Type.Any({ description: 'The ID associated with the repository.' }),
      ]),
    ),
  },
  { description: 'Information about a repository name and ID.' },
)

export type RepositoryNameIdPair = Static<typeof RepositoryNameIdPairSchema>

export const RepositoryNameIdPairListSchema = Type.Array(RepositoryNameIdPairSchema)

export type RepositoryNameIdPairList = Static<typeof RepositoryNameIdPairListSchema>

export const ListRepositoriesOutputSchema = Type.Object(
  {
    repositories: Type.Optional(
      Type.Intersect([
        RepositoryNameIdPairListSchema,
        Type.Any({
          description: 'Lists the repositories called by the list repositories operation.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
        }),
      ]),
    ),
  },
  { description: 'Represents the output of a list repositories operation.' },
)

export type ListRepositoriesOutput = Static<typeof ListRepositoriesOutputSchema>

export const SortByEnumSchema = Type.Union([
  Type.Literal('repositoryName'),
  Type.Literal('lastModifiedDate'),
])

export type SortByEnum = Static<typeof SortByEnumSchema>

export const OrderEnumSchema = Type.Union([Type.Literal('ascending'), Type.Literal('descending')])

export type OrderEnum = Static<typeof OrderEnumSchema>

export const ListRepositoriesInputSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An enumeration token that allows the operation to batch the results of the operation. Batch sizes are 1,000 for list repository operations. When the client sends the token back to AWS CodeCommit, another page of 1,000 records is retrieved.',
        }),
      ]),
    ),
    sortBy: Type.Optional(
      Type.Intersect([
        SortByEnumSchema,
        Type.Any({
          description: 'The criteria used to sort the results of a list repositories operation.',
        }),
      ]),
    ),
    order: Type.Optional(
      Type.Intersect([
        OrderEnumSchema,
        Type.Any({
          description: 'The order in which to sort the results of a list repositories operation.',
        }),
      ]),
    ),
  },
  { description: 'Represents the input of a list repositories operation.' },
)

export type ListRepositoriesInput = Static<typeof ListRepositoriesInputSchema>

export const InvalidSortByExceptionSchema = Type.Any()

export type InvalidSortByException = Static<typeof InvalidSortByExceptionSchema>

export const InvalidOrderExceptionSchema = Type.Any()

export type InvalidOrderException = Static<typeof InvalidOrderExceptionSchema>

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = Type.Object({
  repositoryNames: Type.Optional(
    Type.Intersect([
      RepositoryNameListSchema,
      Type.Any({
        description:
          'A list of repository names that are associated with the specified approval rule template.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that allows the operation to batch the next results of the operation.',
      }),
    ]),
  ),
})

export type ListRepositoriesForApprovalRuleTemplateOutput = Static<
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema
>

export const ListRepositoriesForApprovalRuleTemplateInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description:
        'The name of the approval rule template for which you want to list repositories that are associated with that template.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          'A non-zero, non-negative integer used to limit the number of returned results.',
      }),
    ]),
  ),
})

export type ListRepositoriesForApprovalRuleTemplateInput = Static<
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema
>

export const ListTagsForResourceOutputSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagsMapSchema,
      Type.Any({
        description: 'A list of tag key and value pairs associated with the specified resource.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that allows the operation to batch the next results of the operation.',
      }),
    ]),
  ),
})

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = Type.String()

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = Type.Object({
  resourceArn: Type.Intersect([
    ResourceArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
    }),
  ]),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ]),
  ),
})

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ResourceArnRequiredExceptionSchema = Type.Any()

export type ResourceArnRequiredException = Static<typeof ResourceArnRequiredExceptionSchema>

export const InvalidResourceArnExceptionSchema = Type.Any()

export type InvalidResourceArnException = Static<typeof InvalidResourceArnExceptionSchema>

export const MergeBranchesByFastForwardOutputSchema = Type.Object({
  commitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The commit ID of the merge in the destination or target branch.' }),
    ]),
  ),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
    ]),
  ),
})

export type MergeBranchesByFastForwardOutput = Static<typeof MergeBranchesByFastForwardOutputSchema>

export const MergeBranchesByFastForwardInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you want to merge two branches.' }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  targetBranch: Type.Optional(
    Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The branch where the merge is applied.' }),
    ]),
  ),
})

export type MergeBranchesByFastForwardInput = Static<typeof MergeBranchesByFastForwardInputSchema>

export const InvalidTargetBranchExceptionSchema = Type.Any()

export type InvalidTargetBranchException = Static<typeof InvalidTargetBranchExceptionSchema>

export const MergeBranchesBySquashOutputSchema = Type.Object({
  commitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The commit ID of the merge in the destination or target branch.' }),
    ]),
  ),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
    ]),
  ),
})

export type MergeBranchesBySquashOutput = Static<typeof MergeBranchesBySquashOutputSchema>

export const MergeBranchesBySquashInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you want to merge two branches.' }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  targetBranch: Type.Optional(
    Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The branch where the merge is applied. ' }),
    ]),
  ),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([MessageSchema, Type.Any({ description: 'The commit message for the merge.' })]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If this is specified as true, a .gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  conflictResolution: Type.Optional(
    Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
      }),
    ]),
  ),
})

export type MergeBranchesBySquashInput = Static<typeof MergeBranchesBySquashInputSchema>

export const MergeBranchesByThreeWayOutputSchema = Type.Object({
  commitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The commit ID of the merge in the destination or target branch.' }),
    ]),
  ),
  treeId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
    ]),
  ),
})

export type MergeBranchesByThreeWayOutput = Static<typeof MergeBranchesByThreeWayOutputSchema>

export const MergeBranchesByThreeWayInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where you want to merge two branches.' }),
  ]),
  sourceCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  destinationCommitSpecifier: Type.Intersect([
    CommitNameSchema,
    Type.Any({
      description:
        'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
    }),
  ]),
  targetBranch: Type.Optional(
    Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The branch where the merge is applied. ' }),
    ]),
  ),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description: 'The commit message to include in the commit information for the merge.',
      }),
    ]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  conflictResolution: Type.Optional(
    Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
      }),
    ]),
  ),
})

export type MergeBranchesByThreeWayInput = Static<typeof MergeBranchesByThreeWayInputSchema>

export const MergePullRequestByFastForwardOutputSchema = Type.Object({
  pullRequest: Type.Optional(
    Type.Intersect([
      PullRequestSchema,
      Type.Any({
        description: 'Information about the specified pull request, including the merge.',
      }),
    ]),
  ),
})

export type MergePullRequestByFastForwardOutput = Static<
  typeof MergePullRequestByFastForwardOutputSchema
>

export const MergePullRequestByFastForwardInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where the pull request was created.' }),
  ]),
  sourceCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
      }),
    ]),
  ),
})

export type MergePullRequestByFastForwardInput = Static<
  typeof MergePullRequestByFastForwardInputSchema
>

export const TipOfSourceReferenceIsDifferentExceptionSchema = Type.Any()

export type TipOfSourceReferenceIsDifferentException = Static<
  typeof TipOfSourceReferenceIsDifferentExceptionSchema
>

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = Type.Any()

export type PullRequestApprovalRulesNotSatisfiedException = Static<
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema
>

export const MergePullRequestBySquashOutputSchema = Type.Object({
  pullRequest: Type.Optional(PullRequestSchema),
})

export type MergePullRequestBySquashOutput = Static<typeof MergePullRequestBySquashOutputSchema>

export const MergePullRequestBySquashInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where the pull request was created.' }),
  ]),
  sourceCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
      }),
    ]),
  ),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description: 'The commit message to include in the commit information for the merge.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
      }),
    ]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  conflictResolution: Type.Optional(
    Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
      }),
    ]),
  ),
})

export type MergePullRequestBySquashInput = Static<typeof MergePullRequestBySquashInputSchema>

export const MergePullRequestByThreeWayOutputSchema = Type.Object({
  pullRequest: Type.Optional(PullRequestSchema),
})

export type MergePullRequestByThreeWayOutput = Static<typeof MergePullRequestByThreeWayOutputSchema>

export const MergePullRequestByThreeWayInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({ description: 'The name of the repository where the pull request was created.' }),
  ]),
  sourceCommitId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description:
          'The full commit ID of the original or updated commit in the pull request source branch. Pass this value if you want an exception thrown if the current commit ID of the tip of the source branch does not match this commit ID.',
      }),
    ]),
  ),
  conflictDetailLevel: Type.Optional(
    Type.Intersect([
      ConflictDetailLevelTypeEnumSchema,
      Type.Any({
        description:
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
      }),
    ]),
  ),
  conflictResolutionStrategy: Type.Optional(
    Type.Intersect([
      ConflictResolutionStrategyTypeEnumSchema,
      Type.Any({
        description:
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description: 'The commit message to include in the commit information for the merge.',
      }),
    ]),
  ),
  authorName: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the author who created the commit. This information is used as both the author and committer for the commit.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          'The email address of the person merging the branches. This information is used in the commit information for the merge.',
      }),
    ]),
  ),
  keepEmptyFolders: Type.Optional(
    Type.Intersect([
      KeepEmptyFoldersSchema,
      Type.Any({
        description:
          'If the commit contains deletions, whether to keep a folder or folder structure if the changes leave the folders empty. If true, a .gitkeep file is created for empty folders. The default is false.',
      }),
    ]),
  ),
  conflictResolution: Type.Optional(
    Type.Intersect([
      ConflictResolutionSchema,
      Type.Any({
        description:
          'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
      }),
    ]),
  ),
})

export type MergePullRequestByThreeWayInput = Static<typeof MergePullRequestByThreeWayInputSchema>

export const OverridePullRequestApprovalRulesInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request for which you want to override all approval rule requirements. To get this information, use <a>GetPullRequest</a>.',
    }),
  ]),
  revisionId: Type.Intersect([
    RevisionIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the most recent revision of the pull request. You cannot override approval rules for anything but the most recent revision of a pull request. To get the revision ID, use GetPullRequest.',
    }),
  ]),
  overrideStatus: Type.Intersect([
    OverrideStatusSchema,
    Type.Any({
      description:
        'Whether you want to set aside approval rule requirements for the pull request (OVERRIDE) or revoke a previous override and apply approval rule requirements (REVOKE). REVOKE status is not stored.',
    }),
  ]),
})

export type OverridePullRequestApprovalRulesInput = Static<
  typeof OverridePullRequestApprovalRulesInputSchema
>

export const InvalidOverrideStatusExceptionSchema = Type.Any()

export type InvalidOverrideStatusException = Static<typeof InvalidOverrideStatusExceptionSchema>

export const OverrideStatusRequiredExceptionSchema = Type.Any()

export type OverrideStatusRequiredException = Static<typeof OverrideStatusRequiredExceptionSchema>

export const OverrideAlreadySetExceptionSchema = Type.Any()

export type OverrideAlreadySetException = Static<typeof OverrideAlreadySetExceptionSchema>

export const PostCommentForComparedCommitOutputSchema = Type.Object({
  repositoryName: Type.Optional(
    Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description:
          'The name of the repository where you posted a comment on the comparison between commits.',
      }),
    ]),
  ),
  beforeCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'In the directionality you established, the full commit ID of the before commit.',
      }),
    ]),
  ),
  afterCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'In the directionality you established, the full commit ID of the after commit.',
      }),
    ]),
  ),
  beforeBlobId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'In the directionality you established, the blob ID of the before blob.',
      }),
    ]),
  ),
  afterBlobId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'In the directionality you established, the blob ID of the after blob.',
      }),
    ]),
  ),
  location: Type.Optional(
    Type.Intersect([
      LocationSchema,
      Type.Any({
        description: 'The location of the comment in the comparison between the two commits.',
      }),
    ]),
  ),
  comment: Type.Optional(
    Type.Intersect([
      CommentSchema,
      Type.Any({ description: 'The content of the comment you posted.' }),
    ]),
  ),
})

export type PostCommentForComparedCommitOutput = Static<
  typeof PostCommentForComparedCommitOutputSchema
>

export const PostCommentForComparedCommitInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description:
        'The name of the repository where you want to post a comment on the comparison between commits.',
    }),
  ]),
  beforeCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'To establish the directionality of the comparison, the full commit ID of the before commit. Required for commenting on any commit unless that commit is the initial commit.',
      }),
    ]),
  ),
  afterCommitId: Type.Intersect([
    CommitIdSchema,
    Type.Any({
      description:
        'To establish the directionality of the comparison, the full commit ID of the after commit.',
    }),
  ]),
  location: Type.Optional(
    Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The location of the comparison where you want to comment.' }),
    ]),
  ),
  content: Type.Intersect([
    ContentSchema,
    Type.Any({ description: 'The content of the comment you want to make.' }),
  ]),
  clientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
      }),
    ]),
  ),
})

export type PostCommentForComparedCommitInput = Static<
  typeof PostCommentForComparedCommitInputSchema
>

export const CommentContentRequiredExceptionSchema = Type.Any()

export type CommentContentRequiredException = Static<typeof CommentContentRequiredExceptionSchema>

export const CommentContentSizeLimitExceededExceptionSchema = Type.Any()

export type CommentContentSizeLimitExceededException = Static<
  typeof CommentContentSizeLimitExceededExceptionSchema
>

export const InvalidFileLocationExceptionSchema = Type.Any()

export type InvalidFileLocationException = Static<typeof InvalidFileLocationExceptionSchema>

export const InvalidRelativeFileVersionEnumExceptionSchema = Type.Any()

export type InvalidRelativeFileVersionEnumException = Static<
  typeof InvalidRelativeFileVersionEnumExceptionSchema
>

export const InvalidFilePositionExceptionSchema = Type.Any()

export type InvalidFilePositionException = Static<typeof InvalidFilePositionExceptionSchema>

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = Type.Any()

export type BeforeCommitIdAndAfterCommitIdAreSameException = Static<
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema
>

export const PostCommentForPullRequestOutputSchema = Type.Object({
  repositoryName: Type.Optional(
    Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository where you posted a comment on a pull request.',
      }),
    ]),
  ),
  pullRequestId: Type.Optional(
    Type.Intersect([
      PullRequestIdSchema,
      Type.Any({ description: 'The system-generated ID of the pull request. ' }),
    ]),
  ),
  beforeCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'The full commit ID of the commit in the source branch used to create the pull request, or in the case of an updated pull request, the full commit ID of the commit used to update the pull request.',
      }),
    ]),
  ),
  afterCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          'The full commit ID of the commit in the destination branch where the pull request is merged.',
      }),
    ]),
  ),
  beforeBlobId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'In the directionality of the pull request, the blob ID of the before blob.',
      }),
    ]),
  ),
  afterBlobId: Type.Optional(
    Type.Intersect([
      ObjectIdSchema,
      Type.Any({
        description: 'In the directionality of the pull request, the blob ID of the after blob.',
      }),
    ]),
  ),
  location: Type.Optional(
    Type.Intersect([
      LocationSchema,
      Type.Any({ description: 'The location of the change where you posted your comment.' }),
    ]),
  ),
  comment: Type.Optional(
    Type.Intersect([
      CommentSchema,
      Type.Any({ description: 'The content of the comment you posted.' }),
    ]),
  ),
})

export type PostCommentForPullRequestOutput = Static<typeof PostCommentForPullRequestOutputSchema>

export const PostCommentForPullRequestInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description: 'The name of the repository where you want to post a comment on a pull request.',
    }),
  ]),
  beforeCommitId: Type.Intersect([
    CommitIdSchema,
    Type.Any({
      description:
        'The full commit ID of the commit in the destination branch that was the tip of the branch at the time the pull request was created.',
    }),
  ]),
  afterCommitId: Type.Intersect([
    CommitIdSchema,
    Type.Any({
      description:
        'The full commit ID of the commit in the source branch that is the current tip of the branch for the pull request when you post the comment.',
    }),
  ]),
  location: Type.Optional(
    Type.Intersect([
      LocationSchema,
      Type.Any({
        description:
          'The location of the change where you want to post your comment. If no location is provided, the comment is posted as a general comment on the pull request difference between the before commit ID and the after commit ID.',
      }),
    ]),
  ),
  content: Type.Intersect([
    ContentSchema,
    Type.Any({ description: 'The content of your comment on the change.' }),
  ]),
  clientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
      }),
    ]),
  ),
})

export type PostCommentForPullRequestInput = Static<typeof PostCommentForPullRequestInputSchema>

export const PostCommentReplyOutputSchema = Type.Object({
  comment: Type.Optional(
    Type.Intersect([
      CommentSchema,
      Type.Any({ description: 'Information about the reply to a comment.' }),
    ]),
  ),
})

export type PostCommentReplyOutput = Static<typeof PostCommentReplyOutputSchema>

export const PostCommentReplyInputSchema = Type.Object({
  inReplyTo: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the comment to which you want to reply. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    }),
  ]),
  clientRequestToken: Type.Optional(
    Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'A unique, client-generated idempotency token that, when provided in a request, ensures the request cannot be repeated with a changed parameter. If a request is received with the same parameters and a token is included, the request returns information about the initial request that used that token.',
      }),
    ]),
  ),
  content: Type.Intersect([
    ContentSchema,
    Type.Any({ description: 'The contents of your reply to a comment.' }),
  ]),
})

export type PostCommentReplyInput = Static<typeof PostCommentReplyInputSchema>

export const PutCommentReactionInputSchema = Type.Object({
  commentId: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description: 'The ID of the comment to which you want to add or update a reaction.',
    }),
  ]),
  reactionValue: Type.Intersect([
    ReactionValueSchema,
    Type.Any({
      description:
        'The emoji reaction you want to add or update. To remove a reaction, provide a value of blank or null. You can also provide the value of none. For information about emoji reaction values supported in AWS CodeCommit, see the <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/how-to-commit-comment.html#emoji-reaction-table">AWS CodeCommit User Guide</a>.',
    }),
  ]),
})

export type PutCommentReactionInput = Static<typeof PutCommentReactionInputSchema>

export const InvalidReactionValueExceptionSchema = Type.Any()

export type InvalidReactionValueException = Static<typeof InvalidReactionValueExceptionSchema>

export const ReactionValueRequiredExceptionSchema = Type.Any()

export type ReactionValueRequiredException = Static<typeof ReactionValueRequiredExceptionSchema>

export const ReactionLimitExceededExceptionSchema = Type.Any()

export type ReactionLimitExceededException = Static<typeof ReactionLimitExceededExceptionSchema>

export const PutFileOutputSchema = Type.Object({
  commitId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({ description: 'The full SHA ID of the commit that contains this file change.' }),
  ]),
  blobId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({ description: 'The ID of the blob, which is its SHA-1 pointer.' }),
  ]),
  treeId: Type.Intersect([
    ObjectIdSchema,
    Type.Any({
      description:
        'The full SHA-1 pointer of the tree information for the commit that contains this file change.',
    }),
  ]),
})

export type PutFileOutput = Static<typeof PutFileOutputSchema>

export const PutFileInputSchema = Type.Object({
  repositoryName: Type.Intersect([
    RepositoryNameSchema,
    Type.Any({
      description: 'The name of the repository where you want to add or update the file.',
    }),
  ]),
  branchName: Type.Intersect([
    BranchNameSchema,
    Type.Any({
      description:
        'The name of the branch where you want to add or update the file. If this is an empty repository, this branch is created.',
    }),
  ]),
  fileContent: Type.Intersect([
    FileContentSchema,
    Type.Any({ description: 'The content of the file, in binary object format. ' }),
  ]),
  filePath: Type.Intersect([
    PathSchema,
    Type.Any({
      description:
        '<p>The name of the file you want to add or update, including the relative path to the file in the repository.</p> <note> <p>If the path does not currently exist in the repository, the path is created as part of adding the file.</p> </note>',
    }),
  ]),
  fileMode: Type.Optional(
    Type.Intersect([
      FileModeTypeEnumSchema,
      Type.Any({
        description:
          'The file mode permissions of the blob. Valid file mode permissions are listed here.',
      }),
    ]),
  ),
  parentCommitId: Type.Optional(
    Type.Intersect([
      CommitIdSchema,
      Type.Any({
        description:
          '<p>The full commit ID of the head commit in the branch where you want to add or update the file. If this is an empty repository, no commit ID is required. If this is not an empty repository, a commit ID is required. </p> <p>The commit ID must match the ID of the head commit at the time of the operation. Otherwise, an error occurs, and the file is not added or updated.</p>',
      }),
    ]),
  ),
  commitMessage: Type.Optional(
    Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          'A message about why this file was added or updated. Although it is optional, a message makes the commit history for your repository more useful.',
      }),
    ]),
  ),
  name: Type.Optional(
    Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          'The name of the person adding or updating the file. Although it is optional, a name makes the commit history for your repository more useful.',
      }),
    ]),
  ),
  email: Type.Optional(
    Type.Intersect([
      EmailSchema,
      Type.Any({ description: 'An email address for the person adding or updating the file.' }),
    ]),
  ),
})

export type PutFileInput = Static<typeof PutFileInputSchema>

export const FileContentRequiredExceptionSchema = Type.Any()

export type FileContentRequiredException = Static<typeof FileContentRequiredExceptionSchema>

export const SameFileContentExceptionSchema = Type.Any()

export type SameFileContentException = Static<typeof SameFileContentExceptionSchema>

export const PutRepositoryTriggersOutputSchema = Type.Object(
  {
    configurationId: Type.Optional(
      Type.Intersect([
        RepositoryTriggersConfigurationIdSchema,
        Type.Any({
          description: 'The system-generated unique ID for the create or update operation.',
        }),
      ]),
    ),
  },
  { description: 'Represents the output of a put repository triggers operation.' },
)

export type PutRepositoryTriggersOutput = Static<typeof PutRepositoryTriggersOutputSchema>

export const PutRepositoryTriggersInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository where you want to create or update the trigger.',
      }),
    ]),
    triggers: Type.Intersect([
      RepositoryTriggersListSchema,
      Type.Any({ description: 'The JSON block of configuration information for each trigger.' }),
    ]),
  },
  { description: 'Represents the input of a put repository triggers operation.' },
)

export type PutRepositoryTriggersInput = Static<typeof PutRepositoryTriggersInputSchema>

export const RepositoryTriggersListRequiredExceptionSchema = Type.Any()

export type RepositoryTriggersListRequiredException = Static<
  typeof RepositoryTriggersListRequiredExceptionSchema
>

export const MaximumRepositoryTriggersExceededExceptionSchema = Type.Any()

export type MaximumRepositoryTriggersExceededException = Static<
  typeof MaximumRepositoryTriggersExceededExceptionSchema
>

export const InvalidRepositoryTriggerNameExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerNameException = Static<
  typeof InvalidRepositoryTriggerNameExceptionSchema
>

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerDestinationArnException = Static<
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema
>

export const InvalidRepositoryTriggerRegionExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerRegionException = Static<
  typeof InvalidRepositoryTriggerRegionExceptionSchema
>

export const InvalidRepositoryTriggerCustomDataExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerCustomDataException = Static<
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema
>

export const MaximumBranchesExceededExceptionSchema = Type.Any()

export type MaximumBranchesExceededException = Static<typeof MaximumBranchesExceededExceptionSchema>

export const InvalidRepositoryTriggerBranchNameExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerBranchNameException = Static<
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema
>

export const InvalidRepositoryTriggerEventsExceptionSchema = Type.Any()

export type InvalidRepositoryTriggerEventsException = Static<
  typeof InvalidRepositoryTriggerEventsExceptionSchema
>

export const RepositoryTriggerNameRequiredExceptionSchema = Type.Any()

export type RepositoryTriggerNameRequiredException = Static<
  typeof RepositoryTriggerNameRequiredExceptionSchema
>

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = Type.Any()

export type RepositoryTriggerDestinationArnRequiredException = Static<
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema
>

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = Type.Any()

export type RepositoryTriggerBranchNameListRequiredException = Static<
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema
>

export const RepositoryTriggerEventsListRequiredExceptionSchema = Type.Any()

export type RepositoryTriggerEventsListRequiredException = Static<
  typeof RepositoryTriggerEventsListRequiredExceptionSchema
>

export const TagResourceInputSchema = Type.Object({
  resourceArn: Type.Intersect([
    ResourceArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
    }),
  ]),
  tags: Type.Intersect([
    TagsMapSchema,
    Type.Any({ description: 'The key-value pair to use when tagging this repository.' }),
  ]),
})

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TagsMapRequiredExceptionSchema = Type.Any()

export type TagsMapRequiredException = Static<typeof TagsMapRequiredExceptionSchema>

export const RepositoryTriggerNameListSchema = Type.Array(RepositoryTriggerNameSchema)

export type RepositoryTriggerNameList = Static<typeof RepositoryTriggerNameListSchema>

export const RepositoryTriggerExecutionFailureMessageSchema = Type.String()

export type RepositoryTriggerExecutionFailureMessage = Static<
  typeof RepositoryTriggerExecutionFailureMessageSchema
>

export const RepositoryTriggerExecutionFailureSchema = Type.Object(
  {
    trigger: Type.Optional(
      Type.Intersect([
        RepositoryTriggerNameSchema,
        Type.Any({ description: 'The name of the trigger that did not run.' }),
      ]),
    ),
    failureMessage: Type.Optional(
      Type.Intersect([
        RepositoryTriggerExecutionFailureMessageSchema,
        Type.Any({ description: 'Message information about the trigger that did not run.' }),
      ]),
    ),
  },
  { description: 'A trigger failed to run.' },
)

export type RepositoryTriggerExecutionFailure = Static<
  typeof RepositoryTriggerExecutionFailureSchema
>

export const RepositoryTriggerExecutionFailureListSchema = Type.Array(
  RepositoryTriggerExecutionFailureSchema,
)

export type RepositoryTriggerExecutionFailureList = Static<
  typeof RepositoryTriggerExecutionFailureListSchema
>

export const TestRepositoryTriggersOutputSchema = Type.Object(
  {
    successfulExecutions: Type.Optional(
      Type.Intersect([
        RepositoryTriggerNameListSchema,
        Type.Any({
          description:
            'The list of triggers that were successfully tested. This list provides the names of the triggers that were successfully tested, separated by commas.',
        }),
      ]),
    ),
    failedExecutions: Type.Optional(
      Type.Intersect([
        RepositoryTriggerExecutionFailureListSchema,
        Type.Any({
          description:
            'The list of triggers that were not tested. This list provides the names of the triggers that could not be tested, separated by commas.',
        }),
      ]),
    ),
  },
  { description: 'Represents the output of a test repository triggers operation.' },
)

export type TestRepositoryTriggersOutput = Static<typeof TestRepositoryTriggersOutputSchema>

export const TestRepositoryTriggersInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository in which to test the triggers.' }),
    ]),
    triggers: Type.Intersect([
      RepositoryTriggersListSchema,
      Type.Any({ description: 'The list of triggers to test.' }),
    ]),
  },
  { description: 'Represents the input of a test repository triggers operation.' },
)

export type TestRepositoryTriggersInput = Static<typeof TestRepositoryTriggersInputSchema>

export const TagKeySchema = Type.String({ minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysListSchema = Type.Array(TagKeySchema)

export type TagKeysList = Static<typeof TagKeysListSchema>

export const UntagResourceInputSchema = Type.Object({
  resourceArn: Type.Intersect([
    ResourceArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the resource to which you want to remove tags.',
    }),
  ]),
  tagKeys: Type.Intersect([
    TagKeysListSchema,
    Type.Any({
      description: 'The tag key for each tag that you want to remove from the resource.',
    }),
  ]),
})

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const TagKeysListRequiredExceptionSchema = Type.Any()

export type TagKeysListRequiredException = Static<typeof TagKeysListRequiredExceptionSchema>

export const InvalidTagKeysListExceptionSchema = Type.Any()

export type InvalidTagKeysListException = Static<typeof InvalidTagKeysListExceptionSchema>

export const UpdateApprovalRuleTemplateContentOutputSchema = Type.Object({
  approvalRuleTemplate: ApprovalRuleTemplateSchema,
})

export type UpdateApprovalRuleTemplateContentOutput = Static<
  typeof UpdateApprovalRuleTemplateContentOutputSchema
>

export const UpdateApprovalRuleTemplateContentInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description:
        'The name of the approval rule template where you want to update the content of the rule. ',
    }),
  ]),
  newRuleContent: Type.Intersect([
    ApprovalRuleTemplateContentSchema,
    Type.Any({
      description:
        'The content that replaces the existing content of the rule. Content statements must be complete. You cannot provide only the changes.',
    }),
  ]),
  existingRuleContentSha256: Type.Optional(
    Type.Intersect([
      RuleContentSha256Schema,
      Type.Any({
        description:
          'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
      }),
    ]),
  ),
})

export type UpdateApprovalRuleTemplateContentInput = Static<
  typeof UpdateApprovalRuleTemplateContentInputSchema
>

export const InvalidRuleContentSha256ExceptionSchema = Type.Any()

export type InvalidRuleContentSha256Exception = Static<
  typeof InvalidRuleContentSha256ExceptionSchema
>

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = Type.Object({
  approvalRuleTemplate: Type.Intersect([
    ApprovalRuleTemplateSchema,
    Type.Any({ description: 'The structure and content of the updated approval rule template.' }),
  ]),
})

export type UpdateApprovalRuleTemplateDescriptionOutput = Static<
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema
>

export const UpdateApprovalRuleTemplateDescriptionInputSchema = Type.Object({
  approvalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({
      description: 'The name of the template for which you want to update the description.',
    }),
  ]),
  approvalRuleTemplateDescription: Type.Intersect([
    ApprovalRuleTemplateDescriptionSchema,
    Type.Any({ description: 'The updated description of the approval rule template.' }),
  ]),
})

export type UpdateApprovalRuleTemplateDescriptionInput = Static<
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema
>

export const UpdateApprovalRuleTemplateNameOutputSchema = Type.Object({
  approvalRuleTemplate: Type.Intersect([
    ApprovalRuleTemplateSchema,
    Type.Any({ description: 'The structure and content of the updated approval rule template.' }),
  ]),
})

export type UpdateApprovalRuleTemplateNameOutput = Static<
  typeof UpdateApprovalRuleTemplateNameOutputSchema
>

export const UpdateApprovalRuleTemplateNameInputSchema = Type.Object({
  oldApprovalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({ description: 'The current name of the approval rule template.' }),
  ]),
  newApprovalRuleTemplateName: Type.Intersect([
    ApprovalRuleTemplateNameSchema,
    Type.Any({ description: 'The new name you want to apply to the approval rule template.' }),
  ]),
})

export type UpdateApprovalRuleTemplateNameInput = Static<
  typeof UpdateApprovalRuleTemplateNameInputSchema
>

export const UpdateCommentOutputSchema = Type.Object({
  comment: Type.Optional(
    Type.Intersect([
      CommentSchema,
      Type.Any({ description: 'Information about the updated comment.' }),
    ]),
  ),
})

export type UpdateCommentOutput = Static<typeof UpdateCommentOutputSchema>

export const UpdateCommentInputSchema = Type.Object({
  commentId: Type.Intersect([
    CommentIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the comment you want to update. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
    }),
  ]),
  content: Type.Intersect([
    ContentSchema,
    Type.Any({
      description: 'The updated content to replace the existing content of the comment.',
    }),
  ]),
})

export type UpdateCommentInput = Static<typeof UpdateCommentInputSchema>

export const CommentNotCreatedByCallerExceptionSchema = Type.Any()

export type CommentNotCreatedByCallerException = Static<
  typeof CommentNotCreatedByCallerExceptionSchema
>

export const UpdateDefaultBranchInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository to set or change the default branch for.',
      }),
    ]),
    defaultBranchName: Type.Intersect([
      BranchNameSchema,
      Type.Any({ description: 'The name of the branch to set as the default.' }),
    ]),
  },
  { description: 'Represents the input of an update default branch operation.' },
)

export type UpdateDefaultBranchInput = Static<typeof UpdateDefaultBranchInputSchema>

export const UpdatePullRequestApprovalRuleContentOutputSchema = Type.Object({
  approvalRule: Type.Intersect([
    ApprovalRuleSchema,
    Type.Any({ description: 'Information about the updated approval rule.' }),
  ]),
})

export type UpdatePullRequestApprovalRuleContentOutput = Static<
  typeof UpdatePullRequestApprovalRuleContentOutputSchema
>

export const UpdatePullRequestApprovalRuleContentInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({ description: 'The system-generated ID of the pull request.' }),
  ]),
  approvalRuleName: Type.Intersect([
    ApprovalRuleNameSchema,
    Type.Any({ description: 'The name of the approval rule you want to update.' }),
  ]),
  existingRuleContentSha256: Type.Optional(
    Type.Intersect([
      RuleContentSha256Schema,
      Type.Any({
        description:
          'The SHA-256 hash signature for the content of the approval rule. You can retrieve this information by using <a>GetPullRequest</a>.',
      }),
    ]),
  ),
  newRuleContent: Type.Intersect([
    ApprovalRuleContentSchema,
    Type.Any({
      description:
        '<p>The updated content for the approval rule.</p> <note> <p>When you update the content of the approval rule, you can specify approvers in an approval pool in one of two ways:</p> <ul> <li> <p> <b>CodeCommitApprovers</b>: This option only requires an AWS account and a resource. It can be used for both IAM users and federated access users whose name matches the provided resource name. This is a very powerful option that offers a great deal of flexibility. For example, if you specify the AWS account <i>123456789012</i> and <i>Mary_Major</i>, all of the following are counted as approvals coming from that user:</p> <ul> <li> <p>An IAM user in the account (arn:aws:iam::<i>123456789012</i>:user/<i>Mary_Major</i>)</p> </li> <li> <p>A federated user identified in IAM as Mary_Major (arn:aws:sts::<i>123456789012</i>:federated-user/<i>Mary_Major</i>)</p> </li> </ul> <p>This option does not recognize an active session of someone assuming the role of CodeCommitReview with a role session name of <i>Mary_Major</i> (arn:aws:sts::<i>123456789012</i>:assumed-role/CodeCommitReview/<i>Mary_Major</i>) unless you include a wildcard (*Mary_Major).</p> </li> <li> <p> <b>Fully qualified ARN</b>: This option allows you to specify the fully qualified Amazon Resource Name (ARN) of the IAM user or role. </p> </li> </ul> <p>For more information about IAM ARNs, wildcards, and formats, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html">IAM Identifiers</a> in the <i>IAM User Guide</i>.</p> </note>',
    }),
  ]),
})

export type UpdatePullRequestApprovalRuleContentInput = Static<
  typeof UpdatePullRequestApprovalRuleContentInputSchema
>

export const ApprovalRuleDoesNotExistExceptionSchema = Type.Any()

export type ApprovalRuleDoesNotExistException = Static<
  typeof ApprovalRuleDoesNotExistExceptionSchema
>

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = Type.Any()

export type CannotModifyApprovalRuleFromTemplateException = Static<
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema
>

export const UpdatePullRequestApprovalStateInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({ description: 'The system-generated ID of the pull request.' }),
  ]),
  revisionId: Type.Intersect([
    RevisionIdSchema,
    Type.Any({ description: 'The system-generated ID of the revision.' }),
  ]),
  approvalState: Type.Intersect([
    ApprovalStateSchema,
    Type.Any({ description: 'The approval state to associate with the user on the pull request.' }),
  ]),
})

export type UpdatePullRequestApprovalStateInput = Static<
  typeof UpdatePullRequestApprovalStateInputSchema
>

export const InvalidApprovalStateExceptionSchema = Type.Any()

export type InvalidApprovalStateException = Static<typeof InvalidApprovalStateExceptionSchema>

export const ApprovalStateRequiredExceptionSchema = Type.Any()

export type ApprovalStateRequiredException = Static<typeof ApprovalStateRequiredExceptionSchema>

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = Type.Any()

export type PullRequestCannotBeApprovedByAuthorException = Static<
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema
>

export const MaximumNumberOfApprovalsExceededExceptionSchema = Type.Any()

export type MaximumNumberOfApprovalsExceededException = Static<
  typeof MaximumNumberOfApprovalsExceededExceptionSchema
>

export const UpdatePullRequestDescriptionOutputSchema = Type.Object({
  pullRequest: Type.Intersect([
    PullRequestSchema,
    Type.Any({ description: 'Information about the updated pull request.' }),
  ]),
})

export type UpdatePullRequestDescriptionOutput = Static<
  typeof UpdatePullRequestDescriptionOutputSchema
>

export const UpdatePullRequestDescriptionInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  description: Type.Intersect([
    DescriptionSchema,
    Type.Any({
      description:
        'The updated content of the description for the pull request. This content replaces the existing description.',
    }),
  ]),
})

export type UpdatePullRequestDescriptionInput = Static<
  typeof UpdatePullRequestDescriptionInputSchema
>

export const UpdatePullRequestStatusOutputSchema = Type.Object({
  pullRequest: Type.Intersect([
    PullRequestSchema,
    Type.Any({ description: 'Information about the pull request.' }),
  ]),
})

export type UpdatePullRequestStatusOutput = Static<typeof UpdatePullRequestStatusOutputSchema>

export const UpdatePullRequestStatusInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  pullRequestStatus: Type.Intersect([
    PullRequestStatusEnumSchema,
    Type.Any({
      description:
        'The status of the pull request. The only valid operations are to update the status from <code>OPEN</code> to <code>OPEN</code>, <code>OPEN</code> to <code>CLOSED</code> or from <code>CLOSED</code> to <code>CLOSED</code>.',
    }),
  ]),
})

export type UpdatePullRequestStatusInput = Static<typeof UpdatePullRequestStatusInputSchema>

export const InvalidPullRequestStatusUpdateExceptionSchema = Type.Any()

export type InvalidPullRequestStatusUpdateException = Static<
  typeof InvalidPullRequestStatusUpdateExceptionSchema
>

export const PullRequestStatusRequiredExceptionSchema = Type.Any()

export type PullRequestStatusRequiredException = Static<
  typeof PullRequestStatusRequiredExceptionSchema
>

export const UpdatePullRequestTitleOutputSchema = Type.Object({
  pullRequest: Type.Intersect([
    PullRequestSchema,
    Type.Any({ description: 'Information about the updated pull request.' }),
  ]),
})

export type UpdatePullRequestTitleOutput = Static<typeof UpdatePullRequestTitleOutputSchema>

export const UpdatePullRequestTitleInputSchema = Type.Object({
  pullRequestId: Type.Intersect([
    PullRequestIdSchema,
    Type.Any({
      description:
        'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
    }),
  ]),
  title: Type.Intersect([
    TitleSchema,
    Type.Any({
      description: 'The updated title of the pull request. This replaces the existing title.',
    }),
  ]),
})

export type UpdatePullRequestTitleInput = Static<typeof UpdatePullRequestTitleInputSchema>

export const UpdateRepositoryDescriptionInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({
        description: 'The name of the repository to set or change the comment or description for.',
      }),
    ]),
    repositoryDescription: Type.Optional(
      Type.Intersect([
        RepositoryDescriptionSchema,
        Type.Any({
          description:
            'The new comment or description for the specified repository. Repository descriptions are limited to 1,000 characters.',
        }),
      ]),
    ),
  },
  { description: 'Represents the input of an update repository description operation.' },
)

export type UpdateRepositoryDescriptionInput = Static<typeof UpdateRepositoryDescriptionInputSchema>

export const UpdateRepositoryNameInputSchema = Type.Object(
  {
    oldName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The current name of the repository.' }),
    ]),
    newName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The new name for the repository.' }),
    ]),
  },
  { description: 'Represents the input of an update repository description operation.' },
)

export type UpdateRepositoryNameInput = Static<typeof UpdateRepositoryNameInputSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
