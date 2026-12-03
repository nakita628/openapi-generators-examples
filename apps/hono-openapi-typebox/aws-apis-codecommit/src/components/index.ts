import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ApprovalRuleTemplateNameSchema = Type.String({
  ref: 'ApprovalRuleTemplateName',
  minLength: 1,
  maxLength: 100,
})

export type ApprovalRuleTemplateName = Static<typeof ApprovalRuleTemplateNameSchema>

export const RepositoryNameSchema = Type.String({
  ref: 'RepositoryName',
  pattern: '[\\w\\.-]+',
  minLength: 1,
  maxLength: 100,
})

export type RepositoryName = Static<typeof RepositoryNameSchema>

export const AssociateApprovalRuleTemplateWithRepositoryInputSchema = Type.Object(
  {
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
  },
  { ref: 'AssociateApprovalRuleTemplateWithRepositoryInput' },
)

export type AssociateApprovalRuleTemplateWithRepositoryInput = Static<
  typeof AssociateApprovalRuleTemplateWithRepositoryInputSchema
>

export const ApprovalRuleTemplateNameRequiredExceptionSchema = Type.Any({
  ref: 'ApprovalRuleTemplateNameRequiredException',
})

export type ApprovalRuleTemplateNameRequiredException = Static<
  typeof ApprovalRuleTemplateNameRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateNameExceptionSchema = Type.Any({
  ref: 'InvalidApprovalRuleTemplateNameException',
})

export type InvalidApprovalRuleTemplateNameException = Static<
  typeof InvalidApprovalRuleTemplateNameExceptionSchema
>

export const ApprovalRuleTemplateDoesNotExistExceptionSchema = Type.Any({
  ref: 'ApprovalRuleTemplateDoesNotExistException',
})

export type ApprovalRuleTemplateDoesNotExistException = Static<
  typeof ApprovalRuleTemplateDoesNotExistExceptionSchema
>

export const MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema = Type.Any({
  ref: 'MaximumRuleTemplatesAssociatedWithRepositoryException',
})

export type MaximumRuleTemplatesAssociatedWithRepositoryException = Static<
  typeof MaximumRuleTemplatesAssociatedWithRepositoryExceptionSchema
>

export const RepositoryNameRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryNameRequiredException',
})

export type RepositoryNameRequiredException = Static<typeof RepositoryNameRequiredExceptionSchema>

export const InvalidRepositoryNameExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryNameException',
})

export type InvalidRepositoryNameException = Static<typeof InvalidRepositoryNameExceptionSchema>

export const RepositoryDoesNotExistExceptionSchema = Type.Any({
  ref: 'RepositoryDoesNotExistException',
})

export type RepositoryDoesNotExistException = Static<typeof RepositoryDoesNotExistExceptionSchema>

export const EncryptionIntegrityChecksFailedExceptionSchema = Type.Any({
  ref: 'EncryptionIntegrityChecksFailedException',
})

export type EncryptionIntegrityChecksFailedException = Static<
  typeof EncryptionIntegrityChecksFailedExceptionSchema
>

export const EncryptionKeyAccessDeniedExceptionSchema = Type.Any({
  ref: 'EncryptionKeyAccessDeniedException',
})

export type EncryptionKeyAccessDeniedException = Static<
  typeof EncryptionKeyAccessDeniedExceptionSchema
>

export const EncryptionKeyDisabledExceptionSchema = Type.Any({
  ref: 'EncryptionKeyDisabledException',
})

export type EncryptionKeyDisabledException = Static<typeof EncryptionKeyDisabledExceptionSchema>

export const EncryptionKeyNotFoundExceptionSchema = Type.Any({
  ref: 'EncryptionKeyNotFoundException',
})

export type EncryptionKeyNotFoundException = Static<typeof EncryptionKeyNotFoundExceptionSchema>

export const EncryptionKeyUnavailableExceptionSchema = Type.Any({
  ref: 'EncryptionKeyUnavailableException',
})

export type EncryptionKeyUnavailableException = Static<
  typeof EncryptionKeyUnavailableExceptionSchema
>

export const RepositoryNameListSchema = Type.Array(RepositoryNameSchema, {
  ref: 'RepositoryNameList',
})

export type RepositoryNameList = Static<typeof RepositoryNameListSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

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
    ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesError',
    description:
      'Returns information about errors in a BatchAssociateApprovalRuleTemplateWithRepositories operation.',
  },
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesError = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema = Type.Array(
  BatchAssociateApprovalRuleTemplateWithRepositoriesErrorSchema,
  { ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList' },
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsList = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesErrorsListSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesOutput' },
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesOutput = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema
>

export const BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema = Type.Object(
  {
    approvalRuleTemplateName: Type.Intersect([
      ApprovalRuleTemplateNameSchema,
      Type.Any({
        description:
          'The name of the template you want to associate with one or more repositories.',
      }),
    ]),
    repositoryNames: Type.Intersect([
      RepositoryNameListSchema,
      Type.Any({
        description:
          '<p>The names of the repositories you want to associate with the template.</p> <note> <p>The length constraint limit is for each string in the array. The array itself can be empty.</p> </note>',
      }),
    ]),
  },
  { ref: 'BatchAssociateApprovalRuleTemplateWithRepositoriesInput' },
)

export type BatchAssociateApprovalRuleTemplateWithRepositoriesInput = Static<
  typeof BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema
>

export const RepositoryNamesRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryNamesRequiredException',
})

export type RepositoryNamesRequiredException = Static<typeof RepositoryNamesRequiredExceptionSchema>

export const MaximumRepositoryNamesExceededExceptionSchema = Type.Any({
  ref: 'MaximumRepositoryNamesExceededException',
})

export type MaximumRepositoryNamesExceededException = Static<
  typeof MaximumRepositoryNamesExceededExceptionSchema
>

export const PathSchema = Type.String({ ref: 'Path' })

export type Path = Static<typeof PathSchema>

export const FileSizeSchema = Type.Integer({ ref: 'FileSize' })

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
  {
    ref: 'FileSizes',
    description: 'Information about the size of files in a merge or pull request.',
  },
)

export type FileSizes = Static<typeof FileSizesSchema>

export const FileModeTypeEnumSchema = Type.Union(
  [Type.Literal('EXECUTABLE'), Type.Literal('NORMAL'), Type.Literal('SYMLINK')],
  { ref: 'FileModeTypeEnum' },
)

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
  { ref: 'FileModes', description: 'Information about file modes in a merge or pull request.' },
)

export type FileModes = Static<typeof FileModesSchema>

export const ObjectTypeEnumSchema = Type.Union(
  [
    Type.Literal('FILE'),
    Type.Literal('DIRECTORY'),
    Type.Literal('GIT_LINK'),
    Type.Literal('SYMBOLIC_LINK'),
  ],
  { ref: 'ObjectTypeEnum' },
)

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
  {
    ref: 'ObjectTypes',
    description: 'Information about the type of an object in a merge operation.',
  },
)

export type ObjectTypes = Static<typeof ObjectTypesSchema>

export const NumberOfConflictsSchema = Type.Integer({ ref: 'NumberOfConflicts' })

export type NumberOfConflicts = Static<typeof NumberOfConflictsSchema>

export const CapitalBooleanSchema = Type.Boolean({ ref: 'CapitalBoolean' })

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
    ref: 'IsBinaryFile',
    description:
      'Information about whether a file is binary or textual in a merge or pull request operation.',
  },
)

export type IsBinaryFile = Static<typeof IsBinaryFileSchema>

export const IsContentConflictSchema = Type.Boolean({ ref: 'IsContentConflict' })

export type IsContentConflict = Static<typeof IsContentConflictSchema>

export const IsFileModeConflictSchema = Type.Boolean({ ref: 'IsFileModeConflict' })

export type IsFileModeConflict = Static<typeof IsFileModeConflictSchema>

export const IsObjectTypeConflictSchema = Type.Boolean({ ref: 'IsObjectTypeConflict' })

export type IsObjectTypeConflict = Static<typeof IsObjectTypeConflictSchema>

export const ChangeTypeEnumSchema = Type.Union(
  [Type.Literal('A'), Type.Literal('M'), Type.Literal('D')],
  { ref: 'ChangeTypeEnum' },
)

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
  {
    ref: 'MergeOperations',
    description: 'Information about the file operation conflicts in a merge operation.',
  },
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
  {
    ref: 'ConflictMetadata',
    description: 'Information about the metadata for a conflict in a merge operation.',
  },
)

export type ConflictMetadata = Static<typeof ConflictMetadataSchema>

export const IsHunkConflictSchema = Type.Boolean({ ref: 'IsHunkConflict' })

export type IsHunkConflict = Static<typeof IsHunkConflictSchema>

export const LineNumberSchema = Type.Integer({ ref: 'LineNumber' })

export type LineNumber = Static<typeof LineNumberSchema>

export const HunkContentSchema = Type.String({ ref: 'HunkContent' })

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
    ref: 'MergeHunkDetail',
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
  {
    ref: 'MergeHunk',
    description: 'Information about merge hunks in a merge or pull request operation.',
  },
)

export type MergeHunk = Static<typeof MergeHunkSchema>

export const MergeHunksSchema = Type.Array(MergeHunkSchema, { ref: 'MergeHunks' })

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
  { ref: 'Conflict', description: 'Information about conflicts in a merge operation.' },
)

export type Conflict = Static<typeof ConflictSchema>

export const ConflictsSchema = Type.Array(ConflictSchema, { ref: 'Conflicts' })

export type Conflicts = Static<typeof ConflictsSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const ExceptionNameSchema = Type.String({ ref: 'ExceptionName' })

export type ExceptionName = Static<typeof ExceptionNameSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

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
  {
    ref: 'BatchDescribeMergeConflictsError',
    description: 'Returns information about errors in a BatchDescribeMergeConflicts operation.',
  },
)

export type BatchDescribeMergeConflictsError = Static<typeof BatchDescribeMergeConflictsErrorSchema>

export const BatchDescribeMergeConflictsErrorsSchema = Type.Array(
  BatchDescribeMergeConflictsErrorSchema,
  { ref: 'BatchDescribeMergeConflictsErrors' },
)

export type BatchDescribeMergeConflictsErrors = Static<
  typeof BatchDescribeMergeConflictsErrorsSchema
>

export const ObjectIdSchema = Type.String({ ref: 'ObjectId' })

export type ObjectId = Static<typeof ObjectIdSchema>

export const BatchDescribeMergeConflictsOutputSchema = Type.Object(
  {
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
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The commit ID of the merge base.' }),
      ]),
    ),
  },
  { ref: 'BatchDescribeMergeConflictsOutput' },
)

export type BatchDescribeMergeConflictsOutput = Static<
  typeof BatchDescribeMergeConflictsOutputSchema
>

export const CommitNameSchema = Type.String({ ref: 'CommitName' })

export type CommitName = Static<typeof CommitNameSchema>

export const MergeOptionTypeEnumSchema = Type.Union(
  [
    Type.Literal('FAST_FORWARD_MERGE'),
    Type.Literal('SQUASH_MERGE'),
    Type.Literal('THREE_WAY_MERGE'),
  ],
  { ref: 'MergeOptionTypeEnum' },
)

export type MergeOptionTypeEnum = Static<typeof MergeOptionTypeEnumSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const FilePathsSchema = Type.Array(PathSchema, { ref: 'FilePaths' })

export type FilePaths = Static<typeof FilePathsSchema>

export const ConflictDetailLevelTypeEnumSchema = Type.Union(
  [Type.Literal('FILE_LEVEL'), Type.Literal('LINE_LEVEL')],
  { ref: 'ConflictDetailLevelTypeEnum' },
)

export type ConflictDetailLevelTypeEnum = Static<typeof ConflictDetailLevelTypeEnumSchema>

export const ConflictResolutionStrategyTypeEnumSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('ACCEPT_SOURCE'),
    Type.Literal('ACCEPT_DESTINATION'),
    Type.Literal('AUTOMERGE'),
  ],
  { ref: 'ConflictResolutionStrategyTypeEnum' },
)

export type ConflictResolutionStrategyTypeEnum = Static<
  typeof ConflictResolutionStrategyTypeEnumSchema
>

export const BatchDescribeMergeConflictsInputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchDescribeMergeConflictsInput' },
)

export type BatchDescribeMergeConflictsInput = Static<typeof BatchDescribeMergeConflictsInputSchema>

export const MergeOptionRequiredExceptionSchema = Type.Any({ ref: 'MergeOptionRequiredException' })

export type MergeOptionRequiredException = Static<typeof MergeOptionRequiredExceptionSchema>

export const InvalidMergeOptionExceptionSchema = Type.Any({ ref: 'InvalidMergeOptionException' })

export type InvalidMergeOptionException = Static<typeof InvalidMergeOptionExceptionSchema>

export const InvalidContinuationTokenExceptionSchema = Type.Any({
  ref: 'InvalidContinuationTokenException',
})

export type InvalidContinuationTokenException = Static<
  typeof InvalidContinuationTokenExceptionSchema
>

export const CommitRequiredExceptionSchema = Type.Any({ ref: 'CommitRequiredException' })

export type CommitRequiredException = Static<typeof CommitRequiredExceptionSchema>

export const CommitDoesNotExistExceptionSchema = Type.Any({ ref: 'CommitDoesNotExistException' })

export type CommitDoesNotExistException = Static<typeof CommitDoesNotExistExceptionSchema>

export const InvalidCommitExceptionSchema = Type.Any({ ref: 'InvalidCommitException' })

export type InvalidCommitException = Static<typeof InvalidCommitExceptionSchema>

export const TipsDivergenceExceededExceptionSchema = Type.Any({
  ref: 'TipsDivergenceExceededException',
})

export type TipsDivergenceExceededException = Static<typeof TipsDivergenceExceededExceptionSchema>

export const InvalidMaxConflictFilesExceptionSchema = Type.Any({
  ref: 'InvalidMaxConflictFilesException',
})

export type InvalidMaxConflictFilesException = Static<typeof InvalidMaxConflictFilesExceptionSchema>

export const InvalidMaxMergeHunksExceptionSchema = Type.Any({
  ref: 'InvalidMaxMergeHunksException',
})

export type InvalidMaxMergeHunksException = Static<typeof InvalidMaxMergeHunksExceptionSchema>

export const InvalidConflictDetailLevelExceptionSchema = Type.Any({
  ref: 'InvalidConflictDetailLevelException',
})

export type InvalidConflictDetailLevelException = Static<
  typeof InvalidConflictDetailLevelExceptionSchema
>

export const InvalidConflictResolutionStrategyExceptionSchema = Type.Any({
  ref: 'InvalidConflictResolutionStrategyException',
})

export type InvalidConflictResolutionStrategyException = Static<
  typeof InvalidConflictResolutionStrategyExceptionSchema
>

export const MaximumFileContentToLoadExceededExceptionSchema = Type.Any({
  ref: 'MaximumFileContentToLoadExceededException',
})

export type MaximumFileContentToLoadExceededException = Static<
  typeof MaximumFileContentToLoadExceededExceptionSchema
>

export const MaximumItemsToCompareExceededExceptionSchema = Type.Any({
  ref: 'MaximumItemsToCompareExceededException',
})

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
    ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesError',
    description:
      'Returns information about errors in a BatchDisassociateApprovalRuleTemplateFromRepositories operation.',
  },
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesError = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema = Type.Array(
  BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorSchema,
  { ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList' },
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsList = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesErrorsListSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput' },
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesOutput = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema
>

export const BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchDisassociateApprovalRuleTemplateFromRepositoriesInput' },
)

export type BatchDisassociateApprovalRuleTemplateFromRepositoriesInput = Static<
  typeof BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema
>

export const ParentListSchema = Type.Array(ObjectIdSchema, { ref: 'ParentList' })

export type ParentList = Static<typeof ParentListSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const EmailSchema = Type.String({ ref: 'Email' })

export type Email = Static<typeof EmailSchema>

export const DateSchema = Type.String({ ref: 'Date' })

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
  { ref: 'UserInfo', description: 'Information about the user who made a specified commit.' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AdditionalDataSchema = Type.String({ ref: 'AdditionalData' })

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
  { ref: 'Commit', description: 'Returns information about a specific commit.' },
)

export type Commit = Static<typeof CommitSchema>

export const CommitObjectsListSchema = Type.Array(CommitSchema, { ref: 'CommitObjectsList' })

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
  {
    ref: 'BatchGetCommitsError',
    description: 'Returns information about errors in a BatchGetCommits operation.',
  },
)

export type BatchGetCommitsError = Static<typeof BatchGetCommitsErrorSchema>

export const BatchGetCommitsErrorsListSchema = Type.Array(BatchGetCommitsErrorSchema, {
  ref: 'BatchGetCommitsErrorsList',
})

export type BatchGetCommitsErrorsList = Static<typeof BatchGetCommitsErrorsListSchema>

export const BatchGetCommitsOutputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchGetCommitsOutput' },
)

export type BatchGetCommitsOutput = Static<typeof BatchGetCommitsOutputSchema>

export const CommitIdsInputListSchema = Type.Array(ObjectIdSchema, { ref: 'CommitIdsInputList' })

export type CommitIdsInputList = Static<typeof CommitIdsInputListSchema>

export const BatchGetCommitsInputSchema = Type.Object(
  {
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
  },
  { ref: 'BatchGetCommitsInput' },
)

export type BatchGetCommitsInput = Static<typeof BatchGetCommitsInputSchema>

export const CommitIdsListRequiredExceptionSchema = Type.Any({
  ref: 'CommitIdsListRequiredException',
})

export type CommitIdsListRequiredException = Static<typeof CommitIdsListRequiredExceptionSchema>

export const CommitIdsLimitExceededExceptionSchema = Type.Any({
  ref: 'CommitIdsLimitExceededException',
})

export type CommitIdsLimitExceededException = Static<typeof CommitIdsLimitExceededExceptionSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId' })

export type AccountId = Static<typeof AccountIdSchema>

export const RepositoryIdSchema = Type.String({ ref: 'RepositoryId' })

export type RepositoryId = Static<typeof RepositoryIdSchema>

export const RepositoryDescriptionSchema = Type.String({
  ref: 'RepositoryDescription',
  maxLength: 1000,
})

export type RepositoryDescription = Static<typeof RepositoryDescriptionSchema>

export const BranchNameSchema = Type.String({ ref: 'BranchName', minLength: 1, maxLength: 256 })

export type BranchName = Static<typeof BranchNameSchema>

export const LastModifiedDateSchema = Type.String({ ref: 'LastModifiedDate', format: 'date-time' })

export type LastModifiedDate = Static<typeof LastModifiedDateSchema>

export const CreationDateSchema = Type.String({ ref: 'CreationDate', format: 'date-time' })

export type CreationDate = Static<typeof CreationDateSchema>

export const CloneUrlHttpSchema = Type.String({ ref: 'CloneUrlHttp' })

export type CloneUrlHttp = Static<typeof CloneUrlHttpSchema>

export const CloneUrlSshSchema = Type.String({ ref: 'CloneUrlSsh' })

export type CloneUrlSsh = Static<typeof CloneUrlSshSchema>

export const ArnSchema = Type.String({ ref: 'Arn' })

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
  { ref: 'RepositoryMetadata', description: 'Information about a repository.' },
)

export type RepositoryMetadata = Static<typeof RepositoryMetadataSchema>

export const RepositoryMetadataListSchema = Type.Array(RepositoryMetadataSchema, {
  ref: 'RepositoryMetadataList',
})

export type RepositoryMetadataList = Static<typeof RepositoryMetadataListSchema>

export const RepositoryNotFoundListSchema = Type.Array(RepositoryNameSchema, {
  ref: 'RepositoryNotFoundList',
})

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
  {
    ref: 'BatchGetRepositoriesOutput',
    description: 'Represents the output of a batch get repositories operation.',
  },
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
  {
    ref: 'BatchGetRepositoriesInput',
    description: 'Represents the input of a batch get repositories operation.',
  },
)

export type BatchGetRepositoriesInput = Static<typeof BatchGetRepositoriesInputSchema>

export const ApprovalRuleTemplateIdSchema = Type.String({ ref: 'ApprovalRuleTemplateId' })

export type ApprovalRuleTemplateId = Static<typeof ApprovalRuleTemplateIdSchema>

export const ApprovalRuleTemplateDescriptionSchema = Type.String({
  ref: 'ApprovalRuleTemplateDescription',
  minLength: 0,
  maxLength: 1000,
})

export type ApprovalRuleTemplateDescription = Static<typeof ApprovalRuleTemplateDescriptionSchema>

export const ApprovalRuleTemplateContentSchema = Type.String({
  ref: 'ApprovalRuleTemplateContent',
  minLength: 1,
  maxLength: 3000,
})

export type ApprovalRuleTemplateContent = Static<typeof ApprovalRuleTemplateContentSchema>

export const RuleContentSha256Schema = Type.String({ ref: 'RuleContentSha256' })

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
  {
    ref: 'ApprovalRuleTemplate',
    description: 'Returns information about an approval rule template.',
  },
)

export type ApprovalRuleTemplate = Static<typeof ApprovalRuleTemplateSchema>

export const CreateApprovalRuleTemplateOutputSchema = Type.Object(
  {
    approvalRuleTemplate: Type.Intersect([
      ApprovalRuleTemplateSchema,
      Type.Any({ description: 'The content and structure of the created approval rule template.' }),
    ]),
  },
  { ref: 'CreateApprovalRuleTemplateOutput' },
)

export type CreateApprovalRuleTemplateOutput = Static<typeof CreateApprovalRuleTemplateOutputSchema>

export const CreateApprovalRuleTemplateInputSchema = Type.Object(
  {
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
  },
  { ref: 'CreateApprovalRuleTemplateInput' },
)

export type CreateApprovalRuleTemplateInput = Static<typeof CreateApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateNameAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ApprovalRuleTemplateNameAlreadyExistsException',
})

export type ApprovalRuleTemplateNameAlreadyExistsException = Static<
  typeof ApprovalRuleTemplateNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleTemplateContentRequiredExceptionSchema = Type.Any({
  ref: 'ApprovalRuleTemplateContentRequiredException',
})

export type ApprovalRuleTemplateContentRequiredException = Static<
  typeof ApprovalRuleTemplateContentRequiredExceptionSchema
>

export const InvalidApprovalRuleTemplateContentExceptionSchema = Type.Any({
  ref: 'InvalidApprovalRuleTemplateContentException',
})

export type InvalidApprovalRuleTemplateContentException = Static<
  typeof InvalidApprovalRuleTemplateContentExceptionSchema
>

export const InvalidApprovalRuleTemplateDescriptionExceptionSchema = Type.Any({
  ref: 'InvalidApprovalRuleTemplateDescriptionException',
})

export type InvalidApprovalRuleTemplateDescriptionException = Static<
  typeof InvalidApprovalRuleTemplateDescriptionExceptionSchema
>

export const NumberOfRuleTemplatesExceededExceptionSchema = Type.Any({
  ref: 'NumberOfRuleTemplatesExceededException',
})

export type NumberOfRuleTemplatesExceededException = Static<
  typeof NumberOfRuleTemplatesExceededExceptionSchema
>

export const CommitIdSchema = Type.String({ ref: 'CommitId' })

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
  { ref: 'CreateBranchInput', description: 'Represents the input of a create branch operation.' },
)

export type CreateBranchInput = Static<typeof CreateBranchInputSchema>

export const BranchNameRequiredExceptionSchema = Type.Any({ ref: 'BranchNameRequiredException' })

export type BranchNameRequiredException = Static<typeof BranchNameRequiredExceptionSchema>

export const BranchNameExistsExceptionSchema = Type.Any({ ref: 'BranchNameExistsException' })

export type BranchNameExistsException = Static<typeof BranchNameExistsExceptionSchema>

export const InvalidBranchNameExceptionSchema = Type.Any({ ref: 'InvalidBranchNameException' })

export type InvalidBranchNameException = Static<typeof InvalidBranchNameExceptionSchema>

export const CommitIdRequiredExceptionSchema = Type.Any({ ref: 'CommitIdRequiredException' })

export type CommitIdRequiredException = Static<typeof CommitIdRequiredExceptionSchema>

export const InvalidCommitIdExceptionSchema = Type.Any({ ref: 'InvalidCommitIdException' })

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
  {
    ref: 'FileMetadata',
    description: 'A file to be added, updated, or deleted as part of a commit.',
  },
)

export type FileMetadata = Static<typeof FileMetadataSchema>

export const FilesMetadataSchema = Type.Array(FileMetadataSchema, { ref: 'FilesMetadata' })

export type FilesMetadata = Static<typeof FilesMetadataSchema>

export const CreateCommitOutputSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description:
            'The full commit ID of the commit that contains your committed file changes.',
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
  },
  { ref: 'CreateCommitOutput' },
)

export type CreateCommitOutput = Static<typeof CreateCommitOutputSchema>

export const KeepEmptyFoldersSchema = Type.Boolean({ ref: 'KeepEmptyFolders' })

export type KeepEmptyFolders = Static<typeof KeepEmptyFoldersSchema>

export const FileContentSchema = Type.String({ ref: 'FileContent', maxLength: 6291456 })

export type FileContent = Static<typeof FileContentSchema>

export const IsMoveSchema = Type.Boolean({ ref: 'IsMove' })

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
  {
    ref: 'SourceFileSpecifier',
    description: 'Information about a source file that is part of changes made in a commit.',
  },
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
  {
    ref: 'PutFileEntry',
    description: 'Information about a file added or updated as part of a commit.',
  },
)

export type PutFileEntry = Static<typeof PutFileEntrySchema>

export const PutFileEntriesSchema = Type.Array(PutFileEntrySchema, { ref: 'PutFileEntries' })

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
  { ref: 'DeleteFileEntry', description: 'A file that is deleted as part of a commit.' },
)

export type DeleteFileEntry = Static<typeof DeleteFileEntrySchema>

export const DeleteFileEntriesSchema = Type.Array(DeleteFileEntrySchema, {
  ref: 'DeleteFileEntries',
})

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
  { ref: 'SetFileModeEntry', description: 'Information about the file mode changes.' },
)

export type SetFileModeEntry = Static<typeof SetFileModeEntrySchema>

export const SetFileModeEntriesSchema = Type.Array(SetFileModeEntrySchema, {
  ref: 'SetFileModeEntries',
})

export type SetFileModeEntries = Static<typeof SetFileModeEntriesSchema>

export const CreateCommitInputSchema = Type.Object(
  {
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
  },
  { ref: 'CreateCommitInput' },
)

export type CreateCommitInput = Static<typeof CreateCommitInputSchema>

export const ParentCommitIdRequiredExceptionSchema = Type.Any({
  ref: 'ParentCommitIdRequiredException',
})

export type ParentCommitIdRequiredException = Static<typeof ParentCommitIdRequiredExceptionSchema>

export const InvalidParentCommitIdExceptionSchema = Type.Any({
  ref: 'InvalidParentCommitIdException',
})

export type InvalidParentCommitIdException = Static<typeof InvalidParentCommitIdExceptionSchema>

export const ParentCommitDoesNotExistExceptionSchema = Type.Any({
  ref: 'ParentCommitDoesNotExistException',
})

export type ParentCommitDoesNotExistException = Static<
  typeof ParentCommitDoesNotExistExceptionSchema
>

export const ParentCommitIdOutdatedExceptionSchema = Type.Any({
  ref: 'ParentCommitIdOutdatedException',
})

export type ParentCommitIdOutdatedException = Static<typeof ParentCommitIdOutdatedExceptionSchema>

export const BranchDoesNotExistExceptionSchema = Type.Any({ ref: 'BranchDoesNotExistException' })

export type BranchDoesNotExistException = Static<typeof BranchDoesNotExistExceptionSchema>

export const BranchNameIsTagNameExceptionSchema = Type.Any({ ref: 'BranchNameIsTagNameException' })

export type BranchNameIsTagNameException = Static<typeof BranchNameIsTagNameExceptionSchema>

export const FileEntryRequiredExceptionSchema = Type.Any({ ref: 'FileEntryRequiredException' })

export type FileEntryRequiredException = Static<typeof FileEntryRequiredExceptionSchema>

export const MaximumFileEntriesExceededExceptionSchema = Type.Any({
  ref: 'MaximumFileEntriesExceededException',
})

export type MaximumFileEntriesExceededException = Static<
  typeof MaximumFileEntriesExceededExceptionSchema
>

export const PutFileEntryConflictExceptionSchema = Type.Any({
  ref: 'PutFileEntryConflictException',
})

export type PutFileEntryConflictException = Static<typeof PutFileEntryConflictExceptionSchema>

export const SourceFileOrContentRequiredExceptionSchema = Type.Any({
  ref: 'SourceFileOrContentRequiredException',
})

export type SourceFileOrContentRequiredException = Static<
  typeof SourceFileOrContentRequiredExceptionSchema
>

export const FileContentAndSourceFileSpecifiedExceptionSchema = Type.Any({
  ref: 'FileContentAndSourceFileSpecifiedException',
})

export type FileContentAndSourceFileSpecifiedException = Static<
  typeof FileContentAndSourceFileSpecifiedExceptionSchema
>

export const PathRequiredExceptionSchema = Type.Any({ ref: 'PathRequiredException' })

export type PathRequiredException = Static<typeof PathRequiredExceptionSchema>

export const InvalidPathExceptionSchema = Type.Any({ ref: 'InvalidPathException' })

export type InvalidPathException = Static<typeof InvalidPathExceptionSchema>

export const SamePathRequestExceptionSchema = Type.Any({ ref: 'SamePathRequestException' })

export type SamePathRequestException = Static<typeof SamePathRequestExceptionSchema>

export const FileDoesNotExistExceptionSchema = Type.Any({ ref: 'FileDoesNotExistException' })

export type FileDoesNotExistException = Static<typeof FileDoesNotExistExceptionSchema>

export const FileContentSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'FileContentSizeLimitExceededException',
})

export type FileContentSizeLimitExceededException = Static<
  typeof FileContentSizeLimitExceededExceptionSchema
>

export const FolderContentSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'FolderContentSizeLimitExceededException',
})

export type FolderContentSizeLimitExceededException = Static<
  typeof FolderContentSizeLimitExceededExceptionSchema
>

export const InvalidDeletionParameterExceptionSchema = Type.Any({
  ref: 'InvalidDeletionParameterException',
})

export type InvalidDeletionParameterException = Static<
  typeof InvalidDeletionParameterExceptionSchema
>

export const RestrictedSourceFileExceptionSchema = Type.Any({
  ref: 'RestrictedSourceFileException',
})

export type RestrictedSourceFileException = Static<typeof RestrictedSourceFileExceptionSchema>

export const FileModeRequiredExceptionSchema = Type.Any({ ref: 'FileModeRequiredException' })

export type FileModeRequiredException = Static<typeof FileModeRequiredExceptionSchema>

export const InvalidFileModeExceptionSchema = Type.Any({ ref: 'InvalidFileModeException' })

export type InvalidFileModeException = Static<typeof InvalidFileModeExceptionSchema>

export const NameLengthExceededExceptionSchema = Type.Any({ ref: 'NameLengthExceededException' })

export type NameLengthExceededException = Static<typeof NameLengthExceededExceptionSchema>

export const InvalidEmailExceptionSchema = Type.Any({ ref: 'InvalidEmailException' })

export type InvalidEmailException = Static<typeof InvalidEmailExceptionSchema>

export const CommitMessageLengthExceededExceptionSchema = Type.Any({
  ref: 'CommitMessageLengthExceededException',
})

export type CommitMessageLengthExceededException = Static<
  typeof CommitMessageLengthExceededExceptionSchema
>

export const NoChangeExceptionSchema = Type.Any({ ref: 'NoChangeException' })

export type NoChangeException = Static<typeof NoChangeExceptionSchema>

export const FileNameConflictsWithDirectoryNameExceptionSchema = Type.Any({
  ref: 'FileNameConflictsWithDirectoryNameException',
})

export type FileNameConflictsWithDirectoryNameException = Static<
  typeof FileNameConflictsWithDirectoryNameExceptionSchema
>

export const DirectoryNameConflictsWithFileNameExceptionSchema = Type.Any({
  ref: 'DirectoryNameConflictsWithFileNameException',
})

export type DirectoryNameConflictsWithFileNameException = Static<
  typeof DirectoryNameConflictsWithFileNameExceptionSchema
>

export const FilePathConflictsWithSubmodulePathExceptionSchema = Type.Any({
  ref: 'FilePathConflictsWithSubmodulePathException',
})

export type FilePathConflictsWithSubmodulePathException = Static<
  typeof FilePathConflictsWithSubmodulePathExceptionSchema
>

export const PullRequestIdSchema = Type.String({ ref: 'PullRequestId' })

export type PullRequestId = Static<typeof PullRequestIdSchema>

export const TitleSchema = Type.String({ ref: 'Title', maxLength: 150 })

export type Title = Static<typeof TitleSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', maxLength: 10240 })

export type Description = Static<typeof DescriptionSchema>

export const PullRequestStatusEnumSchema = Type.Union(
  [Type.Literal('OPEN'), Type.Literal('CLOSED')],
  { ref: 'PullRequestStatusEnum' },
)

export type PullRequestStatusEnum = Static<typeof PullRequestStatusEnumSchema>

export const ReferenceNameSchema = Type.String({ ref: 'ReferenceName' })

export type ReferenceName = Static<typeof ReferenceNameSchema>

export const IsMergedSchema = Type.Boolean({ ref: 'IsMerged' })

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
    ref: 'MergeMetadata',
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
  { ref: 'PullRequestTarget', description: 'Returns information about a pull request target.' },
)

export type PullRequestTarget = Static<typeof PullRequestTargetSchema>

export const PullRequestTargetListSchema = Type.Array(PullRequestTargetSchema, {
  ref: 'PullRequestTargetList',
})

export type PullRequestTargetList = Static<typeof PullRequestTargetListSchema>

export const ClientRequestTokenSchema = Type.String({ ref: 'ClientRequestToken' })

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const RevisionIdSchema = Type.String({ ref: 'RevisionId' })

export type RevisionId = Static<typeof RevisionIdSchema>

export const ApprovalRuleIdSchema = Type.String({ ref: 'ApprovalRuleId' })

export type ApprovalRuleId = Static<typeof ApprovalRuleIdSchema>

export const ApprovalRuleNameSchema = Type.String({
  ref: 'ApprovalRuleName',
  minLength: 1,
  maxLength: 100,
})

export type ApprovalRuleName = Static<typeof ApprovalRuleNameSchema>

export const ApprovalRuleContentSchema = Type.String({
  ref: 'ApprovalRuleContent',
  minLength: 1,
  maxLength: 3000,
})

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
    ref: 'OriginApprovalRuleTemplate',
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
  { ref: 'ApprovalRule', description: 'Returns information about an approval rule.' },
)

export type ApprovalRule = Static<typeof ApprovalRuleSchema>

export const ApprovalRulesListSchema = Type.Array(ApprovalRuleSchema, { ref: 'ApprovalRulesList' })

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
  { ref: 'PullRequest', description: 'Returns information about a pull request.' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const CreatePullRequestOutputSchema = Type.Object(
  {
    pullRequest: Type.Intersect([
      PullRequestSchema,
      Type.Any({ description: 'Information about the newly created pull request.' }),
    ]),
  },
  { ref: 'CreatePullRequestOutput' },
)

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
  { ref: 'Target', description: 'Returns information about a target for a pull request.' },
)

export type Target = Static<typeof TargetSchema>

export const TargetListSchema = Type.Array(TargetSchema, { ref: 'TargetList' })

export type TargetList = Static<typeof TargetListSchema>

export const CreatePullRequestInputSchema = Type.Object(
  {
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
  },
  { ref: 'CreatePullRequestInput' },
)

export type CreatePullRequestInput = Static<typeof CreatePullRequestInputSchema>

export const ClientRequestTokenRequiredExceptionSchema = Type.Any({
  ref: 'ClientRequestTokenRequiredException',
})

export type ClientRequestTokenRequiredException = Static<
  typeof ClientRequestTokenRequiredExceptionSchema
>

export const InvalidClientRequestTokenExceptionSchema = Type.Any({
  ref: 'InvalidClientRequestTokenException',
})

export type InvalidClientRequestTokenException = Static<
  typeof InvalidClientRequestTokenExceptionSchema
>

export const IdempotencyParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotencyParameterMismatchException',
})

export type IdempotencyParameterMismatchException = Static<
  typeof IdempotencyParameterMismatchExceptionSchema
>

export const ReferenceNameRequiredExceptionSchema = Type.Any({
  ref: 'ReferenceNameRequiredException',
})

export type ReferenceNameRequiredException = Static<typeof ReferenceNameRequiredExceptionSchema>

export const InvalidReferenceNameExceptionSchema = Type.Any({
  ref: 'InvalidReferenceNameException',
})

export type InvalidReferenceNameException = Static<typeof InvalidReferenceNameExceptionSchema>

export const ReferenceDoesNotExistExceptionSchema = Type.Any({
  ref: 'ReferenceDoesNotExistException',
})

export type ReferenceDoesNotExistException = Static<typeof ReferenceDoesNotExistExceptionSchema>

export const ReferenceTypeNotSupportedExceptionSchema = Type.Any({
  ref: 'ReferenceTypeNotSupportedException',
})

export type ReferenceTypeNotSupportedException = Static<
  typeof ReferenceTypeNotSupportedExceptionSchema
>

export const TitleRequiredExceptionSchema = Type.Any({ ref: 'TitleRequiredException' })

export type TitleRequiredException = Static<typeof TitleRequiredExceptionSchema>

export const InvalidTitleExceptionSchema = Type.Any({ ref: 'InvalidTitleException' })

export type InvalidTitleException = Static<typeof InvalidTitleExceptionSchema>

export const InvalidDescriptionExceptionSchema = Type.Any({ ref: 'InvalidDescriptionException' })

export type InvalidDescriptionException = Static<typeof InvalidDescriptionExceptionSchema>

export const TargetsRequiredExceptionSchema = Type.Any({ ref: 'TargetsRequiredException' })

export type TargetsRequiredException = Static<typeof TargetsRequiredExceptionSchema>

export const InvalidTargetsExceptionSchema = Type.Any({ ref: 'InvalidTargetsException' })

export type InvalidTargetsException = Static<typeof InvalidTargetsExceptionSchema>

export const TargetRequiredExceptionSchema = Type.Any({ ref: 'TargetRequiredException' })

export type TargetRequiredException = Static<typeof TargetRequiredExceptionSchema>

export const InvalidTargetExceptionSchema = Type.Any({ ref: 'InvalidTargetException' })

export type InvalidTargetException = Static<typeof InvalidTargetExceptionSchema>

export const MultipleRepositoriesInPullRequestExceptionSchema = Type.Any({
  ref: 'MultipleRepositoriesInPullRequestException',
})

export type MultipleRepositoriesInPullRequestException = Static<
  typeof MultipleRepositoriesInPullRequestExceptionSchema
>

export const MaximumOpenPullRequestsExceededExceptionSchema = Type.Any({
  ref: 'MaximumOpenPullRequestsExceededException',
})

export type MaximumOpenPullRequestsExceededException = Static<
  typeof MaximumOpenPullRequestsExceededExceptionSchema
>

export const SourceAndDestinationAreSameExceptionSchema = Type.Any({
  ref: 'SourceAndDestinationAreSameException',
})

export type SourceAndDestinationAreSameException = Static<
  typeof SourceAndDestinationAreSameExceptionSchema
>

export const CreatePullRequestApprovalRuleOutputSchema = Type.Object(
  {
    approvalRule: Type.Intersect([
      ApprovalRuleSchema,
      Type.Any({ description: 'Information about the created approval rule.' }),
    ]),
  },
  { ref: 'CreatePullRequestApprovalRuleOutput' },
)

export type CreatePullRequestApprovalRuleOutput = Static<
  typeof CreatePullRequestApprovalRuleOutputSchema
>

export const CreatePullRequestApprovalRuleInputSchema = Type.Object(
  {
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
  },
  { ref: 'CreatePullRequestApprovalRuleInput' },
)

export type CreatePullRequestApprovalRuleInput = Static<
  typeof CreatePullRequestApprovalRuleInputSchema
>

export const ApprovalRuleNameRequiredExceptionSchema = Type.Any({
  ref: 'ApprovalRuleNameRequiredException',
})

export type ApprovalRuleNameRequiredException = Static<
  typeof ApprovalRuleNameRequiredExceptionSchema
>

export const InvalidApprovalRuleNameExceptionSchema = Type.Any({
  ref: 'InvalidApprovalRuleNameException',
})

export type InvalidApprovalRuleNameException = Static<typeof InvalidApprovalRuleNameExceptionSchema>

export const ApprovalRuleNameAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ApprovalRuleNameAlreadyExistsException',
})

export type ApprovalRuleNameAlreadyExistsException = Static<
  typeof ApprovalRuleNameAlreadyExistsExceptionSchema
>

export const ApprovalRuleContentRequiredExceptionSchema = Type.Any({
  ref: 'ApprovalRuleContentRequiredException',
})

export type ApprovalRuleContentRequiredException = Static<
  typeof ApprovalRuleContentRequiredExceptionSchema
>

export const InvalidApprovalRuleContentExceptionSchema = Type.Any({
  ref: 'InvalidApprovalRuleContentException',
})

export type InvalidApprovalRuleContentException = Static<
  typeof InvalidApprovalRuleContentExceptionSchema
>

export const NumberOfRulesExceededExceptionSchema = Type.Any({
  ref: 'NumberOfRulesExceededException',
})

export type NumberOfRulesExceededException = Static<typeof NumberOfRulesExceededExceptionSchema>

export const PullRequestDoesNotExistExceptionSchema = Type.Any({
  ref: 'PullRequestDoesNotExistException',
})

export type PullRequestDoesNotExistException = Static<typeof PullRequestDoesNotExistExceptionSchema>

export const InvalidPullRequestIdExceptionSchema = Type.Any({
  ref: 'InvalidPullRequestIdException',
})

export type InvalidPullRequestIdException = Static<typeof InvalidPullRequestIdExceptionSchema>

export const PullRequestIdRequiredExceptionSchema = Type.Any({
  ref: 'PullRequestIdRequiredException',
})

export type PullRequestIdRequiredException = Static<typeof PullRequestIdRequiredExceptionSchema>

export const PullRequestAlreadyClosedExceptionSchema = Type.Any({
  ref: 'PullRequestAlreadyClosedException',
})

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
  {
    ref: 'CreateRepositoryOutput',
    description: 'Represents the output of a create repository operation.',
  },
)

export type CreateRepositoryOutput = Static<typeof CreateRepositoryOutputSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagsMapSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'TagsMap' })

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
  {
    ref: 'CreateRepositoryInput',
    description: 'Represents the input of a create repository operation.',
  },
)

export type CreateRepositoryInput = Static<typeof CreateRepositoryInputSchema>

export const RepositoryNameExistsExceptionSchema = Type.Any({
  ref: 'RepositoryNameExistsException',
})

export type RepositoryNameExistsException = Static<typeof RepositoryNameExistsExceptionSchema>

export const InvalidRepositoryDescriptionExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryDescriptionException',
})

export type InvalidRepositoryDescriptionException = Static<
  typeof InvalidRepositoryDescriptionExceptionSchema
>

export const RepositoryLimitExceededExceptionSchema = Type.Any({
  ref: 'RepositoryLimitExceededException',
})

export type RepositoryLimitExceededException = Static<typeof RepositoryLimitExceededExceptionSchema>

export const InvalidTagsMapExceptionSchema = Type.Any({ ref: 'InvalidTagsMapException' })

export type InvalidTagsMapException = Static<typeof InvalidTagsMapExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const InvalidSystemTagUsageExceptionSchema = Type.Any({
  ref: 'InvalidSystemTagUsageException',
})

export type InvalidSystemTagUsageException = Static<typeof InvalidSystemTagUsageExceptionSchema>

export const TagPolicyExceptionSchema = Type.Any({ ref: 'TagPolicyException' })

export type TagPolicyException = Static<typeof TagPolicyExceptionSchema>

export const CreateUnreferencedMergeCommitOutputSchema = Type.Object(
  {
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
  },
  { ref: 'CreateUnreferencedMergeCommitOutput' },
)

export type CreateUnreferencedMergeCommitOutput = Static<
  typeof CreateUnreferencedMergeCommitOutputSchema
>

export const ReplacementTypeEnumSchema = Type.Union(
  [
    Type.Literal('KEEP_BASE'),
    Type.Literal('KEEP_SOURCE'),
    Type.Literal('KEEP_DESTINATION'),
    Type.Literal('USE_NEW_CONTENT'),
  ],
  { ref: 'ReplacementTypeEnum' },
)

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
    ref: 'ReplaceContentEntry',
    description:
      'Information about a replacement content entry in the conflict of a merge or pull request operation.',
  },
)

export type ReplaceContentEntry = Static<typeof ReplaceContentEntrySchema>

export const ReplaceContentEntriesSchema = Type.Array(ReplaceContentEntrySchema, {
  ref: 'ReplaceContentEntries',
})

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
    ref: 'ConflictResolution',
    description:
      'If AUTOMERGE is the conflict resolution strategy, a list of inputs to use when resolving conflicts during a merge.',
  },
)

export type ConflictResolution = Static<typeof ConflictResolutionSchema>

export const CreateUnreferencedMergeCommitInputSchema = Type.Object(
  {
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
  },
  { ref: 'CreateUnreferencedMergeCommitInput' },
)

export type CreateUnreferencedMergeCommitInput = Static<
  typeof CreateUnreferencedMergeCommitInputSchema
>

export const InvalidConflictResolutionExceptionSchema = Type.Any({
  ref: 'InvalidConflictResolutionException',
})

export type InvalidConflictResolutionException = Static<
  typeof InvalidConflictResolutionExceptionSchema
>

export const ManualMergeRequiredExceptionSchema = Type.Any({ ref: 'ManualMergeRequiredException' })

export type ManualMergeRequiredException = Static<typeof ManualMergeRequiredExceptionSchema>

export const MaximumConflictResolutionEntriesExceededExceptionSchema = Type.Any({
  ref: 'MaximumConflictResolutionEntriesExceededException',
})

export type MaximumConflictResolutionEntriesExceededException = Static<
  typeof MaximumConflictResolutionEntriesExceededExceptionSchema
>

export const MultipleConflictResolutionEntriesExceptionSchema = Type.Any({
  ref: 'MultipleConflictResolutionEntriesException',
})

export type MultipleConflictResolutionEntriesException = Static<
  typeof MultipleConflictResolutionEntriesExceptionSchema
>

export const ReplacementTypeRequiredExceptionSchema = Type.Any({
  ref: 'ReplacementTypeRequiredException',
})

export type ReplacementTypeRequiredException = Static<typeof ReplacementTypeRequiredExceptionSchema>

export const InvalidReplacementTypeExceptionSchema = Type.Any({
  ref: 'InvalidReplacementTypeException',
})

export type InvalidReplacementTypeException = Static<typeof InvalidReplacementTypeExceptionSchema>

export const ReplacementContentRequiredExceptionSchema = Type.Any({
  ref: 'ReplacementContentRequiredException',
})

export type ReplacementContentRequiredException = Static<
  typeof ReplacementContentRequiredExceptionSchema
>

export const InvalidReplacementContentExceptionSchema = Type.Any({
  ref: 'InvalidReplacementContentException',
})

export type InvalidReplacementContentException = Static<
  typeof InvalidReplacementContentExceptionSchema
>

export const ConcurrentReferenceUpdateExceptionSchema = Type.Any({
  ref: 'ConcurrentReferenceUpdateException',
})

export type ConcurrentReferenceUpdateException = Static<
  typeof ConcurrentReferenceUpdateExceptionSchema
>

export const DeleteApprovalRuleTemplateOutputSchema = Type.Object(
  {
    approvalRuleTemplateId: Type.Intersect([
      ApprovalRuleTemplateIdSchema,
      Type.Any({
        description:
          'The system-generated ID of the deleted approval rule template. If the template has been previously deleted, the only response is a 200 OK.',
      }),
    ]),
  },
  { ref: 'DeleteApprovalRuleTemplateOutput' },
)

export type DeleteApprovalRuleTemplateOutput = Static<typeof DeleteApprovalRuleTemplateOutputSchema>

export const DeleteApprovalRuleTemplateInputSchema = Type.Object(
  {
    approvalRuleTemplateName: Type.Intersect([
      ApprovalRuleTemplateNameSchema,
      Type.Any({ description: 'The name of the approval rule template to delete.' }),
    ]),
  },
  { ref: 'DeleteApprovalRuleTemplateInput' },
)

export type DeleteApprovalRuleTemplateInput = Static<typeof DeleteApprovalRuleTemplateInputSchema>

export const ApprovalRuleTemplateInUseExceptionSchema = Type.Any({
  ref: 'ApprovalRuleTemplateInUseException',
})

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
  { ref: 'BranchInfo', description: 'Returns information about a branch.' },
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
  { ref: 'DeleteBranchOutput', description: 'Represents the output of a delete branch operation.' },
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
  { ref: 'DeleteBranchInput', description: 'Represents the input of a delete branch operation.' },
)

export type DeleteBranchInput = Static<typeof DeleteBranchInputSchema>

export const DefaultBranchCannotBeDeletedExceptionSchema = Type.Any({
  ref: 'DefaultBranchCannotBeDeletedException',
})

export type DefaultBranchCannotBeDeletedException = Static<
  typeof DefaultBranchCannotBeDeletedExceptionSchema
>

export const CommentIdSchema = Type.String({ ref: 'CommentId' })

export type CommentId = Static<typeof CommentIdSchema>

export const ContentSchema = Type.String({ ref: 'Content' })

export type Content = Static<typeof ContentSchema>

export const IsCommentDeletedSchema = Type.Boolean({ ref: 'IsCommentDeleted' })

export type IsCommentDeleted = Static<typeof IsCommentDeletedSchema>

export const ReactionValueSchema = Type.String({ ref: 'ReactionValue' })

export type ReactionValue = Static<typeof ReactionValueSchema>

export const CallerReactionsSchema = Type.Array(ReactionValueSchema, { ref: 'CallerReactions' })

export type CallerReactions = Static<typeof CallerReactionsSchema>

export const CountSchema = Type.Integer({ ref: 'Count' })

export type Count = Static<typeof CountSchema>

export const ReactionCountsMapSchema = Type.Record(Type.String(), CountSchema, {
  ref: 'ReactionCountsMap',
})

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
  { ref: 'Comment', description: 'Returns information about a specific comment.' },
)

export type Comment = Static<typeof CommentSchema>

export const DeleteCommentContentOutputSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'Information about the comment you just deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteCommentContentOutput' },
)

export type DeleteCommentContentOutput = Static<typeof DeleteCommentContentOutputSchema>

export const DeleteCommentContentInputSchema = Type.Object(
  {
    commentId: Type.Intersect([
      CommentIdSchema,
      Type.Any({
        description:
          'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      }),
    ]),
  },
  { ref: 'DeleteCommentContentInput' },
)

export type DeleteCommentContentInput = Static<typeof DeleteCommentContentInputSchema>

export const CommentDoesNotExistExceptionSchema = Type.Any({ ref: 'CommentDoesNotExistException' })

export type CommentDoesNotExistException = Static<typeof CommentDoesNotExistExceptionSchema>

export const CommentIdRequiredExceptionSchema = Type.Any({ ref: 'CommentIdRequiredException' })

export type CommentIdRequiredException = Static<typeof CommentIdRequiredExceptionSchema>

export const InvalidCommentIdExceptionSchema = Type.Any({ ref: 'InvalidCommentIdException' })

export type InvalidCommentIdException = Static<typeof InvalidCommentIdExceptionSchema>

export const CommentDeletedExceptionSchema = Type.Any({ ref: 'CommentDeletedException' })

export type CommentDeletedException = Static<typeof CommentDeletedExceptionSchema>

export const DeleteFileOutputSchema = Type.Object(
  {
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
  },
  { ref: 'DeleteFileOutput' },
)

export type DeleteFileOutput = Static<typeof DeleteFileOutputSchema>

export const DeleteFileInputSchema = Type.Object(
  {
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
  },
  { ref: 'DeleteFileInput' },
)

export type DeleteFileInput = Static<typeof DeleteFileInputSchema>

export const DeletePullRequestApprovalRuleOutputSchema = Type.Object(
  {
    approvalRuleId: Type.Intersect([
      ApprovalRuleIdSchema,
      Type.Any({
        description:
          '<p>The ID of the deleted approval rule. </p> <note> <p>If the approval rule was deleted in an earlier API call, the response is 200 OK without content.</p> </note>',
      }),
    ]),
  },
  { ref: 'DeletePullRequestApprovalRuleOutput' },
)

export type DeletePullRequestApprovalRuleOutput = Static<
  typeof DeletePullRequestApprovalRuleOutputSchema
>

export const DeletePullRequestApprovalRuleInputSchema = Type.Object(
  {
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
  },
  { ref: 'DeletePullRequestApprovalRuleInput' },
)

export type DeletePullRequestApprovalRuleInput = Static<
  typeof DeletePullRequestApprovalRuleInputSchema
>

export const CannotDeleteApprovalRuleFromTemplateExceptionSchema = Type.Any({
  ref: 'CannotDeleteApprovalRuleFromTemplateException',
})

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
  {
    ref: 'DeleteRepositoryOutput',
    description: 'Represents the output of a delete repository operation.',
  },
)

export type DeleteRepositoryOutput = Static<typeof DeleteRepositoryOutputSchema>

export const DeleteRepositoryInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to delete.' }),
    ]),
  },
  {
    ref: 'DeleteRepositoryInput',
    description: 'Represents the input of a delete repository operation.',
  },
)

export type DeleteRepositoryInput = Static<typeof DeleteRepositoryInputSchema>

export const DescribeMergeConflictsOutputSchema = Type.Object(
  {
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
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The commit ID of the merge base.' }),
      ]),
    ),
  },
  { ref: 'DescribeMergeConflictsOutput' },
)

export type DescribeMergeConflictsOutput = Static<typeof DescribeMergeConflictsOutputSchema>

export const DescribeMergeConflictsInputSchema = Type.Object(
  {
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
  },
  { ref: 'DescribeMergeConflictsInput' },
)

export type DescribeMergeConflictsInput = Static<typeof DescribeMergeConflictsInputSchema>

export const EventDateSchema = Type.String({ ref: 'EventDate', format: 'date-time' })

export type EventDate = Static<typeof EventDateSchema>

export const PullRequestEventTypeSchema = Type.Union(
  [
    Type.Literal('PULL_REQUEST_CREATED'),
    Type.Literal('PULL_REQUEST_STATUS_CHANGED'),
    Type.Literal('PULL_REQUEST_SOURCE_REFERENCE_UPDATED'),
    Type.Literal('PULL_REQUEST_MERGE_STATE_CHANGED'),
    Type.Literal('PULL_REQUEST_APPROVAL_RULE_CREATED'),
    Type.Literal('PULL_REQUEST_APPROVAL_RULE_UPDATED'),
    Type.Literal('PULL_REQUEST_APPROVAL_RULE_DELETED'),
    Type.Literal('PULL_REQUEST_APPROVAL_RULE_OVERRIDDEN'),
    Type.Literal('PULL_REQUEST_APPROVAL_STATE_CHANGED'),
  ],
  { ref: 'PullRequestEventType' },
)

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
    ref: 'PullRequestCreatedEventMetadata',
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
  {
    ref: 'PullRequestStatusChangedEventMetadata',
    description: 'Information about a change to the status of a pull request.',
  },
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
  {
    ref: 'PullRequestSourceReferenceUpdatedEventMetadata',
    description: 'Information about an update to the source branch of a pull request.',
  },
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
    ref: 'PullRequestMergedStateChangedEventMetadata',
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
  {
    ref: 'ApprovalRuleEventMetadata',
    description: 'Returns information about an event for an approval rule.',
  },
)

export type ApprovalRuleEventMetadata = Static<typeof ApprovalRuleEventMetadataSchema>

export const ApprovalStateSchema = Type.Union([Type.Literal('APPROVE'), Type.Literal('REVOKE')], {
  ref: 'ApprovalState',
})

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
  {
    ref: 'ApprovalStateChangedEventMetadata',
    description: 'Returns information about a change in the approval state for a pull request.',
  },
)

export type ApprovalStateChangedEventMetadata = Static<
  typeof ApprovalStateChangedEventMetadataSchema
>

export const OverrideStatusSchema = Type.Union([Type.Literal('OVERRIDE'), Type.Literal('REVOKE')], {
  ref: 'OverrideStatus',
})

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
    ref: 'ApprovalRuleOverriddenEventMetadata',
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
  { ref: 'PullRequestEvent', description: 'Returns information about a pull request event.' },
)

export type PullRequestEvent = Static<typeof PullRequestEventSchema>

export const PullRequestEventListSchema = Type.Array(PullRequestEventSchema, {
  ref: 'PullRequestEventList',
})

export type PullRequestEventList = Static<typeof PullRequestEventListSchema>

export const DescribePullRequestEventsOutputSchema = Type.Object(
  {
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
  },
  { ref: 'DescribePullRequestEventsOutput' },
)

export type DescribePullRequestEventsOutput = Static<typeof DescribePullRequestEventsOutputSchema>

export const DescribePullRequestEventsInputSchema = Type.Object(
  {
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
  },
  { ref: 'DescribePullRequestEventsInput' },
)

export type DescribePullRequestEventsInput = Static<typeof DescribePullRequestEventsInputSchema>

export const InvalidPullRequestEventTypeExceptionSchema = Type.Any({
  ref: 'InvalidPullRequestEventTypeException',
})

export type InvalidPullRequestEventTypeException = Static<
  typeof InvalidPullRequestEventTypeExceptionSchema
>

export const InvalidActorArnExceptionSchema = Type.Any({ ref: 'InvalidActorArnException' })

export type InvalidActorArnException = Static<typeof InvalidActorArnExceptionSchema>

export const ActorDoesNotExistExceptionSchema = Type.Any({ ref: 'ActorDoesNotExistException' })

export type ActorDoesNotExistException = Static<typeof ActorDoesNotExistExceptionSchema>

export const InvalidMaxResultsExceptionSchema = Type.Any({ ref: 'InvalidMaxResultsException' })

export type InvalidMaxResultsException = Static<typeof InvalidMaxResultsExceptionSchema>

export const DisassociateApprovalRuleTemplateFromRepositoryInputSchema = Type.Object(
  {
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
  },
  { ref: 'DisassociateApprovalRuleTemplateFromRepositoryInput' },
)

export type DisassociateApprovalRuleTemplateFromRepositoryInput = Static<
  typeof DisassociateApprovalRuleTemplateFromRepositoryInputSchema
>

export const ApprovedSchema = Type.Boolean({ ref: 'Approved' })

export type Approved = Static<typeof ApprovedSchema>

export const OverriddenSchema = Type.Boolean({ ref: 'Overridden' })

export type Overridden = Static<typeof OverriddenSchema>

export const ApprovalRulesSatisfiedListSchema = Type.Array(ApprovalRuleNameSchema, {
  ref: 'ApprovalRulesSatisfiedList',
})

export type ApprovalRulesSatisfiedList = Static<typeof ApprovalRulesSatisfiedListSchema>

export const ApprovalRulesNotSatisfiedListSchema = Type.Array(ApprovalRuleNameSchema, {
  ref: 'ApprovalRulesNotSatisfiedList',
})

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
    ref: 'Evaluation',
    description:
      'Returns information about the approval rules applied to a pull request and whether conditions have been met.',
  },
)

export type Evaluation = Static<typeof EvaluationSchema>

export const EvaluatePullRequestApprovalRulesOutputSchema = Type.Object(
  {
    evaluation: Type.Intersect([
      EvaluationSchema,
      Type.Any({
        description:
          'The result of the evaluation, including the names of the rules whose conditions have been met (if any), the names of the rules whose conditions have not been met (if any), whether the pull request is in the approved state, and whether the pull request approval rule has been set aside by an override. ',
      }),
    ]),
  },
  { ref: 'EvaluatePullRequestApprovalRulesOutput' },
)

export type EvaluatePullRequestApprovalRulesOutput = Static<
  typeof EvaluatePullRequestApprovalRulesOutputSchema
>

export const EvaluatePullRequestApprovalRulesInputSchema = Type.Object(
  {
    pullRequestId: Type.Intersect([
      PullRequestIdSchema,
      Type.Any({
        description: 'The system-generated ID of the pull request you want to evaluate.',
      }),
    ]),
    revisionId: Type.Intersect([
      RevisionIdSchema,
      Type.Any({
        description:
          'The system-generated ID for the pull request revision. To retrieve the most recent revision ID for a pull request, use <a>GetPullRequest</a>.',
      }),
    ]),
  },
  { ref: 'EvaluatePullRequestApprovalRulesInput' },
)

export type EvaluatePullRequestApprovalRulesInput = Static<
  typeof EvaluatePullRequestApprovalRulesInputSchema
>

export const InvalidRevisionIdExceptionSchema = Type.Any({ ref: 'InvalidRevisionIdException' })

export type InvalidRevisionIdException = Static<typeof InvalidRevisionIdExceptionSchema>

export const RevisionIdRequiredExceptionSchema = Type.Any({ ref: 'RevisionIdRequiredException' })

export type RevisionIdRequiredException = Static<typeof RevisionIdRequiredExceptionSchema>

export const RevisionNotCurrentExceptionSchema = Type.Any({ ref: 'RevisionNotCurrentException' })

export type RevisionNotCurrentException = Static<typeof RevisionNotCurrentExceptionSchema>

export const GetApprovalRuleTemplateOutputSchema = Type.Object(
  {
    approvalRuleTemplate: Type.Intersect([
      ApprovalRuleTemplateSchema,
      Type.Any({ description: 'The content and structure of the approval rule template.' }),
    ]),
  },
  { ref: 'GetApprovalRuleTemplateOutput' },
)

export type GetApprovalRuleTemplateOutput = Static<typeof GetApprovalRuleTemplateOutputSchema>

export const GetApprovalRuleTemplateInputSchema = Type.Object(
  {
    approvalRuleTemplateName: Type.Intersect([
      ApprovalRuleTemplateNameSchema,
      Type.Any({
        description:
          'The name of the approval rule template for which you want to get information.',
      }),
    ]),
  },
  { ref: 'GetApprovalRuleTemplateInput' },
)

export type GetApprovalRuleTemplateInput = Static<typeof GetApprovalRuleTemplateInputSchema>

export const BlobSchema = Type.String({ ref: 'blob' })

export type Blob = Static<typeof BlobSchema>

export const GetBlobOutputSchema = Type.Object(
  {
    content: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'The content of the blob, usually a file.' }),
    ]),
  },
  { ref: 'GetBlobOutput', description: 'Represents the output of a get blob operation.' },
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
  { ref: 'GetBlobInput', description: 'Represents the input of a get blob operation.' },
)

export type GetBlobInput = Static<typeof GetBlobInputSchema>

export const BlobIdRequiredExceptionSchema = Type.Any({ ref: 'BlobIdRequiredException' })

export type BlobIdRequiredException = Static<typeof BlobIdRequiredExceptionSchema>

export const InvalidBlobIdExceptionSchema = Type.Any({ ref: 'InvalidBlobIdException' })

export type InvalidBlobIdException = Static<typeof InvalidBlobIdExceptionSchema>

export const BlobIdDoesNotExistExceptionSchema = Type.Any({ ref: 'BlobIdDoesNotExistException' })

export type BlobIdDoesNotExistException = Static<typeof BlobIdDoesNotExistExceptionSchema>

export const FileTooLargeExceptionSchema = Type.Any({ ref: 'FileTooLargeException' })

export type FileTooLargeException = Static<typeof FileTooLargeExceptionSchema>

export const GetBranchOutputSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.Intersect([BranchInfoSchema, Type.Any({ description: 'The name of the branch.' })]),
    ),
  },
  { ref: 'GetBranchOutput', description: 'Represents the output of a get branch operation.' },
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
  { ref: 'GetBranchInput', description: 'Represents the input of a get branch operation.' },
)

export type GetBranchInput = Static<typeof GetBranchInputSchema>

export const GetCommentOutputSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([CommentSchema, Type.Any({ description: 'The contents of the comment.' })]),
    ),
  },
  { ref: 'GetCommentOutput' },
)

export type GetCommentOutput = Static<typeof GetCommentOutputSchema>

export const GetCommentInputSchema = Type.Object(
  {
    commentId: Type.Intersect([
      CommentIdSchema,
      Type.Any({
        description:
          'The unique, system-generated ID of the comment. To get this ID, use <a>GetCommentsForComparedCommit</a> or <a>GetCommentsForPullRequest</a>.',
      }),
    ]),
  },
  { ref: 'GetCommentInput' },
)

export type GetCommentInput = Static<typeof GetCommentInputSchema>

export const ReactionEmojiSchema = Type.String({ ref: 'ReactionEmoji' })

export type ReactionEmoji = Static<typeof ReactionEmojiSchema>

export const ReactionShortCodeSchema = Type.String({ ref: 'ReactionShortCode' })

export type ReactionShortCode = Static<typeof ReactionShortCodeSchema>

export const ReactionUnicodeSchema = Type.String({ ref: 'ReactionUnicode' })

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
    ref: 'ReactionValueFormats',
    description:
      'Information about the values for reactions to a comment. AWS CodeCommit supports a limited set of reactions.',
  },
)

export type ReactionValueFormats = Static<typeof ReactionValueFormatsSchema>

export const ReactionUsersListSchema = Type.Array(ArnSchema, { ref: 'ReactionUsersList' })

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
  {
    ref: 'ReactionForComment',
    description: 'Information about the reaction values provided by users on a comment.',
  },
)

export type ReactionForComment = Static<typeof ReactionForCommentSchema>

export const ReactionsForCommentListSchema = Type.Array(ReactionForCommentSchema, {
  ref: 'ReactionsForCommentList',
})

export type ReactionsForCommentList = Static<typeof ReactionsForCommentListSchema>

export const GetCommentReactionsOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentReactionsOutput' },
)

export type GetCommentReactionsOutput = Static<typeof GetCommentReactionsOutputSchema>

export const GetCommentReactionsInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentReactionsInput' },
)

export type GetCommentReactionsInput = Static<typeof GetCommentReactionsInputSchema>

export const InvalidReactionUserArnExceptionSchema = Type.Any({
  ref: 'InvalidReactionUserArnException',
})

export type InvalidReactionUserArnException = Static<typeof InvalidReactionUserArnExceptionSchema>

export const PositionSchema = Type.Integer({ ref: 'Position' })

export type Position = Static<typeof PositionSchema>

export const RelativeFileVersionEnumSchema = Type.Union(
  [Type.Literal('BEFORE'), Type.Literal('AFTER')],
  { ref: 'RelativeFileVersionEnum' },
)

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
    ref: 'Location',
    description:
      'Returns information about the location of a change or comment in the comparison between two commits or a pull request.',
  },
)

export type Location = Static<typeof LocationSchema>

export const CommentsSchema = Type.Array(CommentSchema, { ref: 'Comments' })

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
  {
    ref: 'CommentsForComparedCommit',
    description: 'Returns information about comments on the comparison between two commits.',
  },
)

export type CommentsForComparedCommit = Static<typeof CommentsForComparedCommitSchema>

export const CommentsForComparedCommitDataSchema = Type.Array(CommentsForComparedCommitSchema, {
  ref: 'CommentsForComparedCommitData',
})

export type CommentsForComparedCommitData = Static<typeof CommentsForComparedCommitDataSchema>

export const GetCommentsForComparedCommitOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentsForComparedCommitOutput' },
)

export type GetCommentsForComparedCommitOutput = Static<
  typeof GetCommentsForComparedCommitOutputSchema
>

export const GetCommentsForComparedCommitInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentsForComparedCommitInput' },
)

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
  {
    ref: 'CommentsForPullRequest',
    description: 'Returns information about comments on a pull request.',
  },
)

export type CommentsForPullRequest = Static<typeof CommentsForPullRequestSchema>

export const CommentsForPullRequestDataSchema = Type.Array(CommentsForPullRequestSchema, {
  ref: 'CommentsForPullRequestData',
})

export type CommentsForPullRequestData = Static<typeof CommentsForPullRequestDataSchema>

export const GetCommentsForPullRequestOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentsForPullRequestOutput' },
)

export type GetCommentsForPullRequestOutput = Static<typeof GetCommentsForPullRequestOutputSchema>

export const GetCommentsForPullRequestInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetCommentsForPullRequestInput' },
)

export type GetCommentsForPullRequestInput = Static<typeof GetCommentsForPullRequestInputSchema>

export const RepositoryNotAssociatedWithPullRequestExceptionSchema = Type.Any({
  ref: 'RepositoryNotAssociatedWithPullRequestException',
})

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
  { ref: 'GetCommitOutput', description: 'Represents the output of a get commit operation.' },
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
  { ref: 'GetCommitInput', description: 'Represents the input of a get commit operation.' },
)

export type GetCommitInput = Static<typeof GetCommitInputSchema>

export const CommitIdDoesNotExistExceptionSchema = Type.Any({
  ref: 'CommitIdDoesNotExistException',
})

export type CommitIdDoesNotExistException = Static<typeof CommitIdDoesNotExistExceptionSchema>

export const ModeSchema = Type.String({ ref: 'Mode' })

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
  { ref: 'BlobMetadata', description: 'Returns information about a specific Git blob object.' },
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
  {
    ref: 'Difference',
    description: 'Returns information about a set of differences for a commit specifier.',
  },
)

export type Difference = Static<typeof DifferenceSchema>

export const DifferenceListSchema = Type.Array(DifferenceSchema, { ref: 'DifferenceList' })

export type DifferenceList = Static<typeof DifferenceListSchema>

export const GetDifferencesOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetDifferencesOutput' },
)

export type GetDifferencesOutput = Static<typeof GetDifferencesOutputSchema>

export const LimitSchema = Type.Integer({ ref: 'Limit' })

export type Limit = Static<typeof LimitSchema>

export const GetDifferencesInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetDifferencesInput' },
)

export type GetDifferencesInput = Static<typeof GetDifferencesInputSchema>

export const PathDoesNotExistExceptionSchema = Type.Any({ ref: 'PathDoesNotExistException' })

export type PathDoesNotExistException = Static<typeof PathDoesNotExistExceptionSchema>

export const ObjectSizeSchema = Type.Integer({ ref: 'ObjectSize' })

export type ObjectSize = Static<typeof ObjectSizeSchema>

export const GetFileOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetFileOutput' },
)

export type GetFileOutput = Static<typeof GetFileOutputSchema>

export const GetFileInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetFileInput' },
)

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
  { ref: 'Folder', description: 'Returns information about a folder in a repository.' },
)

export type Folder = Static<typeof FolderSchema>

export const FolderListSchema = Type.Array(FolderSchema, { ref: 'FolderList' })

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
  { ref: 'File', description: 'Returns information about a file in a repository.' },
)

export type File = Static<typeof FileSchema>

export const FileListSchema = Type.Array(FileSchema, { ref: 'FileList' })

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
  {
    ref: 'SymbolicLink',
    description: 'Returns information about a symbolic link in a repository folder.',
  },
)

export type SymbolicLink = Static<typeof SymbolicLinkSchema>

export const SymbolicLinkListSchema = Type.Array(SymbolicLinkSchema, { ref: 'SymbolicLinkList' })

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
  {
    ref: 'SubModule',
    description: 'Returns information about a submodule reference in a repository folder.',
  },
)

export type SubModule = Static<typeof SubModuleSchema>

export const SubModuleListSchema = Type.Array(SubModuleSchema, { ref: 'SubModuleList' })

export type SubModuleList = Static<typeof SubModuleListSchema>

export const GetFolderOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetFolderOutput' },
)

export type GetFolderOutput = Static<typeof GetFolderOutputSchema>

export const GetFolderInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetFolderInput' },
)

export type GetFolderInput = Static<typeof GetFolderInputSchema>

export const FolderDoesNotExistExceptionSchema = Type.Any({ ref: 'FolderDoesNotExistException' })

export type FolderDoesNotExistException = Static<typeof FolderDoesNotExistExceptionSchema>

export const GetMergeCommitOutputSchema = Type.Object(
  {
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
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The commit ID of the merge base.' }),
      ]),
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
  },
  { ref: 'GetMergeCommitOutput' },
)

export type GetMergeCommitOutput = Static<typeof GetMergeCommitOutputSchema>

export const GetMergeCommitInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetMergeCommitInput' },
)

export type GetMergeCommitInput = Static<typeof GetMergeCommitInputSchema>

export const IsMergeableSchema = Type.Boolean({ ref: 'IsMergeable' })

export type IsMergeable = Static<typeof IsMergeableSchema>

export const ConflictMetadataListSchema = Type.Array(ConflictMetadataSchema, {
  ref: 'ConflictMetadataList',
})

export type ConflictMetadataList = Static<typeof ConflictMetadataListSchema>

export const GetMergeConflictsOutputSchema = Type.Object(
  {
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
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The commit ID of the merge base.' }),
      ]),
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
  },
  { ref: 'GetMergeConflictsOutput' },
)

export type GetMergeConflictsOutput = Static<typeof GetMergeConflictsOutputSchema>

export const GetMergeConflictsInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetMergeConflictsInput' },
)

export type GetMergeConflictsInput = Static<typeof GetMergeConflictsInputSchema>

export const InvalidDestinationCommitSpecifierExceptionSchema = Type.Any({
  ref: 'InvalidDestinationCommitSpecifierException',
})

export type InvalidDestinationCommitSpecifierException = Static<
  typeof InvalidDestinationCommitSpecifierExceptionSchema
>

export const InvalidSourceCommitSpecifierExceptionSchema = Type.Any({
  ref: 'InvalidSourceCommitSpecifierException',
})

export type InvalidSourceCommitSpecifierException = Static<
  typeof InvalidSourceCommitSpecifierExceptionSchema
>

export const MergeOptionsSchema = Type.Array(MergeOptionTypeEnumSchema, { ref: 'MergeOptions' })

export type MergeOptions = Static<typeof MergeOptionsSchema>

export const GetMergeOptionsOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetMergeOptionsOutput' },
)

export type GetMergeOptionsOutput = Static<typeof GetMergeOptionsOutputSchema>

export const GetMergeOptionsInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetMergeOptionsInput' },
)

export type GetMergeOptionsInput = Static<typeof GetMergeOptionsInputSchema>

export const GetPullRequestOutputSchema = Type.Object(
  {
    pullRequest: Type.Intersect([
      PullRequestSchema,
      Type.Any({ description: 'Information about the specified pull request.' }),
    ]),
  },
  { ref: 'GetPullRequestOutput' },
)

export type GetPullRequestOutput = Static<typeof GetPullRequestOutputSchema>

export const GetPullRequestInputSchema = Type.Object(
  {
    pullRequestId: Type.Intersect([
      PullRequestIdSchema,
      Type.Any({
        description:
          'The system-generated ID of the pull request. To get this ID, use <a>ListPullRequests</a>.',
      }),
    ]),
  },
  { ref: 'GetPullRequestInput' },
)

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
  {
    ref: 'Approval',
    description: 'Returns information about a specific approval on a pull request.',
  },
)

export type Approval = Static<typeof ApprovalSchema>

export const ApprovalListSchema = Type.Array(ApprovalSchema, { ref: 'ApprovalList' })

export type ApprovalList = Static<typeof ApprovalListSchema>

export const GetPullRequestApprovalStatesOutputSchema = Type.Object(
  {
    approvals: Type.Optional(
      Type.Intersect([
        ApprovalListSchema,
        Type.Any({ description: 'Information about users who have approved the pull request.' }),
      ]),
    ),
  },
  { ref: 'GetPullRequestApprovalStatesOutput' },
)

export type GetPullRequestApprovalStatesOutput = Static<
  typeof GetPullRequestApprovalStatesOutputSchema
>

export const GetPullRequestApprovalStatesInputSchema = Type.Object(
  {
    pullRequestId: Type.Intersect([
      PullRequestIdSchema,
      Type.Any({ description: 'The system-generated ID for the pull request.' }),
    ]),
    revisionId: Type.Intersect([
      RevisionIdSchema,
      Type.Any({ description: 'The system-generated ID for the pull request revision.' }),
    ]),
  },
  { ref: 'GetPullRequestApprovalStatesInput' },
)

export type GetPullRequestApprovalStatesInput = Static<
  typeof GetPullRequestApprovalStatesInputSchema
>

export const GetPullRequestOverrideStateOutputSchema = Type.Object(
  {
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
  },
  { ref: 'GetPullRequestOverrideStateOutput' },
)

export type GetPullRequestOverrideStateOutput = Static<
  typeof GetPullRequestOverrideStateOutputSchema
>

export const GetPullRequestOverrideStateInputSchema = Type.Object(
  {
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
  },
  { ref: 'GetPullRequestOverrideStateInput' },
)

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
  {
    ref: 'GetRepositoryOutput',
    description: 'Represents the output of a get repository operation.',
  },
)

export type GetRepositoryOutput = Static<typeof GetRepositoryOutputSchema>

export const GetRepositoryInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository to get information about.' }),
    ]),
  },
  { ref: 'GetRepositoryInput', description: 'Represents the input of a get repository operation.' },
)

export type GetRepositoryInput = Static<typeof GetRepositoryInputSchema>

export const RepositoryTriggersConfigurationIdSchema = Type.String({
  ref: 'RepositoryTriggersConfigurationId',
})

export type RepositoryTriggersConfigurationId = Static<
  typeof RepositoryTriggersConfigurationIdSchema
>

export const RepositoryTriggerNameSchema = Type.String({ ref: 'RepositoryTriggerName' })

export type RepositoryTriggerName = Static<typeof RepositoryTriggerNameSchema>

export const RepositoryTriggerCustomDataSchema = Type.String({ ref: 'RepositoryTriggerCustomData' })

export type RepositoryTriggerCustomData = Static<typeof RepositoryTriggerCustomDataSchema>

export const BranchNameListSchema = Type.Array(BranchNameSchema, { ref: 'BranchNameList' })

export type BranchNameList = Static<typeof BranchNameListSchema>

export const RepositoryTriggerEventEnumSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('updateReference'),
    Type.Literal('createReference'),
    Type.Literal('deleteReference'),
  ],
  { ref: 'RepositoryTriggerEventEnum' },
)

export type RepositoryTriggerEventEnum = Static<typeof RepositoryTriggerEventEnumSchema>

export const RepositoryTriggerEventListSchema = Type.Array(RepositoryTriggerEventEnumSchema, {
  ref: 'RepositoryTriggerEventList',
})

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
  { ref: 'RepositoryTrigger', description: 'Information about a trigger for a repository.' },
)

export type RepositoryTrigger = Static<typeof RepositoryTriggerSchema>

export const RepositoryTriggersListSchema = Type.Array(RepositoryTriggerSchema, {
  ref: 'RepositoryTriggersList',
})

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
  {
    ref: 'GetRepositoryTriggersOutput',
    description: 'Represents the output of a get repository triggers operation.',
  },
)

export type GetRepositoryTriggersOutput = Static<typeof GetRepositoryTriggersOutputSchema>

export const GetRepositoryTriggersInputSchema = Type.Object(
  {
    repositoryName: Type.Intersect([
      RepositoryNameSchema,
      Type.Any({ description: 'The name of the repository for which the trigger is configured.' }),
    ]),
  },
  {
    ref: 'GetRepositoryTriggersInput',
    description: 'Represents the input of a get repository triggers operation.',
  },
)

export type GetRepositoryTriggersInput = Static<typeof GetRepositoryTriggersInputSchema>

export const ApprovalRuleTemplateNameListSchema = Type.Array(ApprovalRuleTemplateNameSchema, {
  ref: 'ApprovalRuleTemplateNameList',
})

export type ApprovalRuleTemplateNameList = Static<typeof ApprovalRuleTemplateNameListSchema>

export const ListApprovalRuleTemplatesOutputSchema = Type.Object(
  {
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
  },
  { ref: 'ListApprovalRuleTemplatesOutput' },
)

export type ListApprovalRuleTemplatesOutput = Static<typeof ListApprovalRuleTemplatesOutputSchema>

export const ListApprovalRuleTemplatesInputSchema = Type.Object(
  {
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
  },
  { ref: 'ListApprovalRuleTemplatesInput' },
)

export type ListApprovalRuleTemplatesInput = Static<typeof ListApprovalRuleTemplatesInputSchema>

export const ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema = Type.Object(
  {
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
  },
  { ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryOutput' },
)

export type ListAssociatedApprovalRuleTemplatesForRepositoryOutput = Static<
  typeof ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema
>

export const ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema = Type.Object(
  {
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
  },
  { ref: 'ListAssociatedApprovalRuleTemplatesForRepositoryInput' },
)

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
  { ref: 'ListBranchesOutput', description: 'Represents the output of a list branches operation.' },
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
  { ref: 'ListBranchesInput', description: 'Represents the input of a list branches operation.' },
)

export type ListBranchesInput = Static<typeof ListBranchesInputSchema>

export const PullRequestIdListSchema = Type.Array(PullRequestIdSchema, { ref: 'PullRequestIdList' })

export type PullRequestIdList = Static<typeof PullRequestIdListSchema>

export const ListPullRequestsOutputSchema = Type.Object(
  {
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
  },
  { ref: 'ListPullRequestsOutput' },
)

export type ListPullRequestsOutput = Static<typeof ListPullRequestsOutputSchema>

export const ListPullRequestsInputSchema = Type.Object(
  {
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
  },
  { ref: 'ListPullRequestsInput' },
)

export type ListPullRequestsInput = Static<typeof ListPullRequestsInputSchema>

export const InvalidPullRequestStatusExceptionSchema = Type.Any({
  ref: 'InvalidPullRequestStatusException',
})

export type InvalidPullRequestStatusException = Static<
  typeof InvalidPullRequestStatusExceptionSchema
>

export const InvalidAuthorArnExceptionSchema = Type.Any({ ref: 'InvalidAuthorArnException' })

export type InvalidAuthorArnException = Static<typeof InvalidAuthorArnExceptionSchema>

export const AuthorDoesNotExistExceptionSchema = Type.Any({ ref: 'AuthorDoesNotExistException' })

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
  { ref: 'RepositoryNameIdPair', description: 'Information about a repository name and ID.' },
)

export type RepositoryNameIdPair = Static<typeof RepositoryNameIdPairSchema>

export const RepositoryNameIdPairListSchema = Type.Array(RepositoryNameIdPairSchema, {
  ref: 'RepositoryNameIdPairList',
})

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
  {
    ref: 'ListRepositoriesOutput',
    description: 'Represents the output of a list repositories operation.',
  },
)

export type ListRepositoriesOutput = Static<typeof ListRepositoriesOutputSchema>

export const SortByEnumSchema = Type.Union(
  [Type.Literal('repositoryName'), Type.Literal('lastModifiedDate')],
  { ref: 'SortByEnum' },
)

export type SortByEnum = Static<typeof SortByEnumSchema>

export const OrderEnumSchema = Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
  ref: 'OrderEnum',
})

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
  {
    ref: 'ListRepositoriesInput',
    description: 'Represents the input of a list repositories operation.',
  },
)

export type ListRepositoriesInput = Static<typeof ListRepositoriesInputSchema>

export const InvalidSortByExceptionSchema = Type.Any({ ref: 'InvalidSortByException' })

export type InvalidSortByException = Static<typeof InvalidSortByExceptionSchema>

export const InvalidOrderExceptionSchema = Type.Any({ ref: 'InvalidOrderException' })

export type InvalidOrderException = Static<typeof InvalidOrderExceptionSchema>

export const ListRepositoriesForApprovalRuleTemplateOutputSchema = Type.Object(
  {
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
  },
  { ref: 'ListRepositoriesForApprovalRuleTemplateOutput' },
)

export type ListRepositoriesForApprovalRuleTemplateOutput = Static<
  typeof ListRepositoriesForApprovalRuleTemplateOutputSchema
>

export const ListRepositoriesForApprovalRuleTemplateInputSchema = Type.Object(
  {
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
  },
  { ref: 'ListRepositoriesForApprovalRuleTemplateInput' },
)

export type ListRepositoriesForApprovalRuleTemplateInput = Static<
  typeof ListRepositoriesForApprovalRuleTemplateInputSchema
>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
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
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn' })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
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
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ResourceArnRequiredExceptionSchema = Type.Any({ ref: 'ResourceArnRequiredException' })

export type ResourceArnRequiredException = Static<typeof ResourceArnRequiredExceptionSchema>

export const InvalidResourceArnExceptionSchema = Type.Any({ ref: 'InvalidResourceArnException' })

export type InvalidResourceArnException = Static<typeof InvalidResourceArnExceptionSchema>

export const MergeBranchesByFastForwardOutputSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description: 'The commit ID of the merge in the destination or target branch.',
        }),
      ]),
    ),
    treeId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
      ]),
    ),
  },
  { ref: 'MergeBranchesByFastForwardOutput' },
)

export type MergeBranchesByFastForwardOutput = Static<typeof MergeBranchesByFastForwardOutputSchema>

export const MergeBranchesByFastForwardInputSchema = Type.Object(
  {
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
  },
  { ref: 'MergeBranchesByFastForwardInput' },
)

export type MergeBranchesByFastForwardInput = Static<typeof MergeBranchesByFastForwardInputSchema>

export const InvalidTargetBranchExceptionSchema = Type.Any({ ref: 'InvalidTargetBranchException' })

export type InvalidTargetBranchException = Static<typeof InvalidTargetBranchExceptionSchema>

export const MergeBranchesBySquashOutputSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description: 'The commit ID of the merge in the destination or target branch.',
        }),
      ]),
    ),
    treeId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
      ]),
    ),
  },
  { ref: 'MergeBranchesBySquashOutput' },
)

export type MergeBranchesBySquashOutput = Static<typeof MergeBranchesBySquashOutputSchema>

export const MergeBranchesBySquashInputSchema = Type.Object(
  {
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
        Type.Any({ description: 'The commit message for the merge.' }),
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
  },
  { ref: 'MergeBranchesBySquashInput' },
)

export type MergeBranchesBySquashInput = Static<typeof MergeBranchesBySquashInputSchema>

export const MergeBranchesByThreeWayOutputSchema = Type.Object(
  {
    commitId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({
          description: 'The commit ID of the merge in the destination or target branch.',
        }),
      ]),
    ),
    treeId: Type.Optional(
      Type.Intersect([
        ObjectIdSchema,
        Type.Any({ description: 'The tree ID of the merge in the destination or target branch.' }),
      ]),
    ),
  },
  { ref: 'MergeBranchesByThreeWayOutput' },
)

export type MergeBranchesByThreeWayOutput = Static<typeof MergeBranchesByThreeWayOutputSchema>

export const MergeBranchesByThreeWayInputSchema = Type.Object(
  {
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
  },
  { ref: 'MergeBranchesByThreeWayInput' },
)

export type MergeBranchesByThreeWayInput = Static<typeof MergeBranchesByThreeWayInputSchema>

export const MergePullRequestByFastForwardOutputSchema = Type.Object(
  {
    pullRequest: Type.Optional(
      Type.Intersect([
        PullRequestSchema,
        Type.Any({
          description: 'Information about the specified pull request, including the merge.',
        }),
      ]),
    ),
  },
  { ref: 'MergePullRequestByFastForwardOutput' },
)

export type MergePullRequestByFastForwardOutput = Static<
  typeof MergePullRequestByFastForwardOutputSchema
>

export const MergePullRequestByFastForwardInputSchema = Type.Object(
  {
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
  },
  { ref: 'MergePullRequestByFastForwardInput' },
)

export type MergePullRequestByFastForwardInput = Static<
  typeof MergePullRequestByFastForwardInputSchema
>

export const TipOfSourceReferenceIsDifferentExceptionSchema = Type.Any({
  ref: 'TipOfSourceReferenceIsDifferentException',
})

export type TipOfSourceReferenceIsDifferentException = Static<
  typeof TipOfSourceReferenceIsDifferentExceptionSchema
>

export const PullRequestApprovalRulesNotSatisfiedExceptionSchema = Type.Any({
  ref: 'PullRequestApprovalRulesNotSatisfiedException',
})

export type PullRequestApprovalRulesNotSatisfiedException = Static<
  typeof PullRequestApprovalRulesNotSatisfiedExceptionSchema
>

export const MergePullRequestBySquashOutputSchema = Type.Object(
  { pullRequest: Type.Optional(PullRequestSchema) },
  { ref: 'MergePullRequestBySquashOutput' },
)

export type MergePullRequestBySquashOutput = Static<typeof MergePullRequestBySquashOutputSchema>

export const MergePullRequestBySquashInputSchema = Type.Object(
  {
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
  },
  { ref: 'MergePullRequestBySquashInput' },
)

export type MergePullRequestBySquashInput = Static<typeof MergePullRequestBySquashInputSchema>

export const MergePullRequestByThreeWayOutputSchema = Type.Object(
  { pullRequest: Type.Optional(PullRequestSchema) },
  { ref: 'MergePullRequestByThreeWayOutput' },
)

export type MergePullRequestByThreeWayOutput = Static<typeof MergePullRequestByThreeWayOutputSchema>

export const MergePullRequestByThreeWayInputSchema = Type.Object(
  {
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
  },
  { ref: 'MergePullRequestByThreeWayInput' },
)

export type MergePullRequestByThreeWayInput = Static<typeof MergePullRequestByThreeWayInputSchema>

export const OverridePullRequestApprovalRulesInputSchema = Type.Object(
  {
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
  },
  { ref: 'OverridePullRequestApprovalRulesInput' },
)

export type OverridePullRequestApprovalRulesInput = Static<
  typeof OverridePullRequestApprovalRulesInputSchema
>

export const InvalidOverrideStatusExceptionSchema = Type.Any({
  ref: 'InvalidOverrideStatusException',
})

export type InvalidOverrideStatusException = Static<typeof InvalidOverrideStatusExceptionSchema>

export const OverrideStatusRequiredExceptionSchema = Type.Any({
  ref: 'OverrideStatusRequiredException',
})

export type OverrideStatusRequiredException = Static<typeof OverrideStatusRequiredExceptionSchema>

export const OverrideAlreadySetExceptionSchema = Type.Any({ ref: 'OverrideAlreadySetException' })

export type OverrideAlreadySetException = Static<typeof OverrideAlreadySetExceptionSchema>

export const PostCommentForComparedCommitOutputSchema = Type.Object(
  {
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
  },
  { ref: 'PostCommentForComparedCommitOutput' },
)

export type PostCommentForComparedCommitOutput = Static<
  typeof PostCommentForComparedCommitOutputSchema
>

export const PostCommentForComparedCommitInputSchema = Type.Object(
  {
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
  },
  { ref: 'PostCommentForComparedCommitInput' },
)

export type PostCommentForComparedCommitInput = Static<
  typeof PostCommentForComparedCommitInputSchema
>

export const CommentContentRequiredExceptionSchema = Type.Any({
  ref: 'CommentContentRequiredException',
})

export type CommentContentRequiredException = Static<typeof CommentContentRequiredExceptionSchema>

export const CommentContentSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'CommentContentSizeLimitExceededException',
})

export type CommentContentSizeLimitExceededException = Static<
  typeof CommentContentSizeLimitExceededExceptionSchema
>

export const InvalidFileLocationExceptionSchema = Type.Any({ ref: 'InvalidFileLocationException' })

export type InvalidFileLocationException = Static<typeof InvalidFileLocationExceptionSchema>

export const InvalidRelativeFileVersionEnumExceptionSchema = Type.Any({
  ref: 'InvalidRelativeFileVersionEnumException',
})

export type InvalidRelativeFileVersionEnumException = Static<
  typeof InvalidRelativeFileVersionEnumExceptionSchema
>

export const InvalidFilePositionExceptionSchema = Type.Any({ ref: 'InvalidFilePositionException' })

export type InvalidFilePositionException = Static<typeof InvalidFilePositionExceptionSchema>

export const BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema = Type.Any({
  ref: 'BeforeCommitIdAndAfterCommitIdAreSameException',
})

export type BeforeCommitIdAndAfterCommitIdAreSameException = Static<
  typeof BeforeCommitIdAndAfterCommitIdAreSameExceptionSchema
>

export const PostCommentForPullRequestOutputSchema = Type.Object(
  {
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
  },
  { ref: 'PostCommentForPullRequestOutput' },
)

export type PostCommentForPullRequestOutput = Static<typeof PostCommentForPullRequestOutputSchema>

export const PostCommentForPullRequestInputSchema = Type.Object(
  {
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
        description:
          'The name of the repository where you want to post a comment on a pull request.',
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
  },
  { ref: 'PostCommentForPullRequestInput' },
)

export type PostCommentForPullRequestInput = Static<typeof PostCommentForPullRequestInputSchema>

export const PostCommentReplyOutputSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'Information about the reply to a comment.' }),
      ]),
    ),
  },
  { ref: 'PostCommentReplyOutput' },
)

export type PostCommentReplyOutput = Static<typeof PostCommentReplyOutputSchema>

export const PostCommentReplyInputSchema = Type.Object(
  {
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
  },
  { ref: 'PostCommentReplyInput' },
)

export type PostCommentReplyInput = Static<typeof PostCommentReplyInputSchema>

export const PutCommentReactionInputSchema = Type.Object(
  {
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
  },
  { ref: 'PutCommentReactionInput' },
)

export type PutCommentReactionInput = Static<typeof PutCommentReactionInputSchema>

export const InvalidReactionValueExceptionSchema = Type.Any({
  ref: 'InvalidReactionValueException',
})

export type InvalidReactionValueException = Static<typeof InvalidReactionValueExceptionSchema>

export const ReactionValueRequiredExceptionSchema = Type.Any({
  ref: 'ReactionValueRequiredException',
})

export type ReactionValueRequiredException = Static<typeof ReactionValueRequiredExceptionSchema>

export const ReactionLimitExceededExceptionSchema = Type.Any({
  ref: 'ReactionLimitExceededException',
})

export type ReactionLimitExceededException = Static<typeof ReactionLimitExceededExceptionSchema>

export const PutFileOutputSchema = Type.Object(
  {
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
  },
  { ref: 'PutFileOutput' },
)

export type PutFileOutput = Static<typeof PutFileOutputSchema>

export const PutFileInputSchema = Type.Object(
  {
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
  },
  { ref: 'PutFileInput' },
)

export type PutFileInput = Static<typeof PutFileInputSchema>

export const FileContentRequiredExceptionSchema = Type.Any({ ref: 'FileContentRequiredException' })

export type FileContentRequiredException = Static<typeof FileContentRequiredExceptionSchema>

export const SameFileContentExceptionSchema = Type.Any({ ref: 'SameFileContentException' })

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
  {
    ref: 'PutRepositoryTriggersOutput',
    description: 'Represents the output of a put repository triggers operation.',
  },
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
  {
    ref: 'PutRepositoryTriggersInput',
    description: 'Represents the input of a put repository triggers operation.',
  },
)

export type PutRepositoryTriggersInput = Static<typeof PutRepositoryTriggersInputSchema>

export const RepositoryTriggersListRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryTriggersListRequiredException',
})

export type RepositoryTriggersListRequiredException = Static<
  typeof RepositoryTriggersListRequiredExceptionSchema
>

export const MaximumRepositoryTriggersExceededExceptionSchema = Type.Any({
  ref: 'MaximumRepositoryTriggersExceededException',
})

export type MaximumRepositoryTriggersExceededException = Static<
  typeof MaximumRepositoryTriggersExceededExceptionSchema
>

export const InvalidRepositoryTriggerNameExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerNameException',
})

export type InvalidRepositoryTriggerNameException = Static<
  typeof InvalidRepositoryTriggerNameExceptionSchema
>

export const InvalidRepositoryTriggerDestinationArnExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerDestinationArnException',
})

export type InvalidRepositoryTriggerDestinationArnException = Static<
  typeof InvalidRepositoryTriggerDestinationArnExceptionSchema
>

export const InvalidRepositoryTriggerRegionExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerRegionException',
})

export type InvalidRepositoryTriggerRegionException = Static<
  typeof InvalidRepositoryTriggerRegionExceptionSchema
>

export const InvalidRepositoryTriggerCustomDataExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerCustomDataException',
})

export type InvalidRepositoryTriggerCustomDataException = Static<
  typeof InvalidRepositoryTriggerCustomDataExceptionSchema
>

export const MaximumBranchesExceededExceptionSchema = Type.Any({
  ref: 'MaximumBranchesExceededException',
})

export type MaximumBranchesExceededException = Static<typeof MaximumBranchesExceededExceptionSchema>

export const InvalidRepositoryTriggerBranchNameExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerBranchNameException',
})

export type InvalidRepositoryTriggerBranchNameException = Static<
  typeof InvalidRepositoryTriggerBranchNameExceptionSchema
>

export const InvalidRepositoryTriggerEventsExceptionSchema = Type.Any({
  ref: 'InvalidRepositoryTriggerEventsException',
})

export type InvalidRepositoryTriggerEventsException = Static<
  typeof InvalidRepositoryTriggerEventsExceptionSchema
>

export const RepositoryTriggerNameRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryTriggerNameRequiredException',
})

export type RepositoryTriggerNameRequiredException = Static<
  typeof RepositoryTriggerNameRequiredExceptionSchema
>

export const RepositoryTriggerDestinationArnRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryTriggerDestinationArnRequiredException',
})

export type RepositoryTriggerDestinationArnRequiredException = Static<
  typeof RepositoryTriggerDestinationArnRequiredExceptionSchema
>

export const RepositoryTriggerBranchNameListRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryTriggerBranchNameListRequiredException',
})

export type RepositoryTriggerBranchNameListRequiredException = Static<
  typeof RepositoryTriggerBranchNameListRequiredExceptionSchema
>

export const RepositoryTriggerEventsListRequiredExceptionSchema = Type.Any({
  ref: 'RepositoryTriggerEventsListRequiredException',
})

export type RepositoryTriggerEventsListRequiredException = Static<
  typeof RepositoryTriggerEventsListRequiredExceptionSchema
>

export const TagResourceInputSchema = Type.Object(
  {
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
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TagsMapRequiredExceptionSchema = Type.Any({ ref: 'TagsMapRequiredException' })

export type TagsMapRequiredException = Static<typeof TagsMapRequiredExceptionSchema>

export const RepositoryTriggerNameListSchema = Type.Array(RepositoryTriggerNameSchema, {
  ref: 'RepositoryTriggerNameList',
})

export type RepositoryTriggerNameList = Static<typeof RepositoryTriggerNameListSchema>

export const RepositoryTriggerExecutionFailureMessageSchema = Type.String({
  ref: 'RepositoryTriggerExecutionFailureMessage',
})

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
  { ref: 'RepositoryTriggerExecutionFailure', description: 'A trigger failed to run.' },
)

export type RepositoryTriggerExecutionFailure = Static<
  typeof RepositoryTriggerExecutionFailureSchema
>

export const RepositoryTriggerExecutionFailureListSchema = Type.Array(
  RepositoryTriggerExecutionFailureSchema,
  { ref: 'RepositoryTriggerExecutionFailureList' },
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
  {
    ref: 'TestRepositoryTriggersOutput',
    description: 'Represents the output of a test repository triggers operation.',
  },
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
  {
    ref: 'TestRepositoryTriggersInput',
    description: 'Represents the input of a test repository triggers operation.',
  },
)

export type TestRepositoryTriggersInput = Static<typeof TestRepositoryTriggersInputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeysListSchema = Type.Array(TagKeySchema, { ref: 'TagKeysList' })

export type TagKeysList = Static<typeof TagKeysListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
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
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const TagKeysListRequiredExceptionSchema = Type.Any({ ref: 'TagKeysListRequiredException' })

export type TagKeysListRequiredException = Static<typeof TagKeysListRequiredExceptionSchema>

export const InvalidTagKeysListExceptionSchema = Type.Any({ ref: 'InvalidTagKeysListException' })

export type InvalidTagKeysListException = Static<typeof InvalidTagKeysListExceptionSchema>

export const UpdateApprovalRuleTemplateContentOutputSchema = Type.Object(
  { approvalRuleTemplate: ApprovalRuleTemplateSchema },
  { ref: 'UpdateApprovalRuleTemplateContentOutput' },
)

export type UpdateApprovalRuleTemplateContentOutput = Static<
  typeof UpdateApprovalRuleTemplateContentOutputSchema
>

export const UpdateApprovalRuleTemplateContentInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateApprovalRuleTemplateContentInput' },
)

export type UpdateApprovalRuleTemplateContentInput = Static<
  typeof UpdateApprovalRuleTemplateContentInputSchema
>

export const InvalidRuleContentSha256ExceptionSchema = Type.Any({
  ref: 'InvalidRuleContentSha256Exception',
})

export type InvalidRuleContentSha256Exception = Static<
  typeof InvalidRuleContentSha256ExceptionSchema
>

export const UpdateApprovalRuleTemplateDescriptionOutputSchema = Type.Object(
  {
    approvalRuleTemplate: Type.Intersect([
      ApprovalRuleTemplateSchema,
      Type.Any({ description: 'The structure and content of the updated approval rule template.' }),
    ]),
  },
  { ref: 'UpdateApprovalRuleTemplateDescriptionOutput' },
)

export type UpdateApprovalRuleTemplateDescriptionOutput = Static<
  typeof UpdateApprovalRuleTemplateDescriptionOutputSchema
>

export const UpdateApprovalRuleTemplateDescriptionInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateApprovalRuleTemplateDescriptionInput' },
)

export type UpdateApprovalRuleTemplateDescriptionInput = Static<
  typeof UpdateApprovalRuleTemplateDescriptionInputSchema
>

export const UpdateApprovalRuleTemplateNameOutputSchema = Type.Object(
  {
    approvalRuleTemplate: Type.Intersect([
      ApprovalRuleTemplateSchema,
      Type.Any({ description: 'The structure and content of the updated approval rule template.' }),
    ]),
  },
  { ref: 'UpdateApprovalRuleTemplateNameOutput' },
)

export type UpdateApprovalRuleTemplateNameOutput = Static<
  typeof UpdateApprovalRuleTemplateNameOutputSchema
>

export const UpdateApprovalRuleTemplateNameInputSchema = Type.Object(
  {
    oldApprovalRuleTemplateName: Type.Intersect([
      ApprovalRuleTemplateNameSchema,
      Type.Any({ description: 'The current name of the approval rule template.' }),
    ]),
    newApprovalRuleTemplateName: Type.Intersect([
      ApprovalRuleTemplateNameSchema,
      Type.Any({ description: 'The new name you want to apply to the approval rule template.' }),
    ]),
  },
  { ref: 'UpdateApprovalRuleTemplateNameInput' },
)

export type UpdateApprovalRuleTemplateNameInput = Static<
  typeof UpdateApprovalRuleTemplateNameInputSchema
>

export const UpdateCommentOutputSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([
        CommentSchema,
        Type.Any({ description: 'Information about the updated comment.' }),
      ]),
    ),
  },
  { ref: 'UpdateCommentOutput' },
)

export type UpdateCommentOutput = Static<typeof UpdateCommentOutputSchema>

export const UpdateCommentInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdateCommentInput' },
)

export type UpdateCommentInput = Static<typeof UpdateCommentInputSchema>

export const CommentNotCreatedByCallerExceptionSchema = Type.Any({
  ref: 'CommentNotCreatedByCallerException',
})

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
  {
    ref: 'UpdateDefaultBranchInput',
    description: 'Represents the input of an update default branch operation.',
  },
)

export type UpdateDefaultBranchInput = Static<typeof UpdateDefaultBranchInputSchema>

export const UpdatePullRequestApprovalRuleContentOutputSchema = Type.Object(
  {
    approvalRule: Type.Intersect([
      ApprovalRuleSchema,
      Type.Any({ description: 'Information about the updated approval rule.' }),
    ]),
  },
  { ref: 'UpdatePullRequestApprovalRuleContentOutput' },
)

export type UpdatePullRequestApprovalRuleContentOutput = Static<
  typeof UpdatePullRequestApprovalRuleContentOutputSchema
>

export const UpdatePullRequestApprovalRuleContentInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdatePullRequestApprovalRuleContentInput' },
)

export type UpdatePullRequestApprovalRuleContentInput = Static<
  typeof UpdatePullRequestApprovalRuleContentInputSchema
>

export const ApprovalRuleDoesNotExistExceptionSchema = Type.Any({
  ref: 'ApprovalRuleDoesNotExistException',
})

export type ApprovalRuleDoesNotExistException = Static<
  typeof ApprovalRuleDoesNotExistExceptionSchema
>

export const CannotModifyApprovalRuleFromTemplateExceptionSchema = Type.Any({
  ref: 'CannotModifyApprovalRuleFromTemplateException',
})

export type CannotModifyApprovalRuleFromTemplateException = Static<
  typeof CannotModifyApprovalRuleFromTemplateExceptionSchema
>

export const UpdatePullRequestApprovalStateInputSchema = Type.Object(
  {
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
      Type.Any({
        description: 'The approval state to associate with the user on the pull request.',
      }),
    ]),
  },
  { ref: 'UpdatePullRequestApprovalStateInput' },
)

export type UpdatePullRequestApprovalStateInput = Static<
  typeof UpdatePullRequestApprovalStateInputSchema
>

export const InvalidApprovalStateExceptionSchema = Type.Any({
  ref: 'InvalidApprovalStateException',
})

export type InvalidApprovalStateException = Static<typeof InvalidApprovalStateExceptionSchema>

export const ApprovalStateRequiredExceptionSchema = Type.Any({
  ref: 'ApprovalStateRequiredException',
})

export type ApprovalStateRequiredException = Static<typeof ApprovalStateRequiredExceptionSchema>

export const PullRequestCannotBeApprovedByAuthorExceptionSchema = Type.Any({
  ref: 'PullRequestCannotBeApprovedByAuthorException',
})

export type PullRequestCannotBeApprovedByAuthorException = Static<
  typeof PullRequestCannotBeApprovedByAuthorExceptionSchema
>

export const MaximumNumberOfApprovalsExceededExceptionSchema = Type.Any({
  ref: 'MaximumNumberOfApprovalsExceededException',
})

export type MaximumNumberOfApprovalsExceededException = Static<
  typeof MaximumNumberOfApprovalsExceededExceptionSchema
>

export const UpdatePullRequestDescriptionOutputSchema = Type.Object(
  {
    pullRequest: Type.Intersect([
      PullRequestSchema,
      Type.Any({ description: 'Information about the updated pull request.' }),
    ]),
  },
  { ref: 'UpdatePullRequestDescriptionOutput' },
)

export type UpdatePullRequestDescriptionOutput = Static<
  typeof UpdatePullRequestDescriptionOutputSchema
>

export const UpdatePullRequestDescriptionInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdatePullRequestDescriptionInput' },
)

export type UpdatePullRequestDescriptionInput = Static<
  typeof UpdatePullRequestDescriptionInputSchema
>

export const UpdatePullRequestStatusOutputSchema = Type.Object(
  {
    pullRequest: Type.Intersect([
      PullRequestSchema,
      Type.Any({ description: 'Information about the pull request.' }),
    ]),
  },
  { ref: 'UpdatePullRequestStatusOutput' },
)

export type UpdatePullRequestStatusOutput = Static<typeof UpdatePullRequestStatusOutputSchema>

export const UpdatePullRequestStatusInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdatePullRequestStatusInput' },
)

export type UpdatePullRequestStatusInput = Static<typeof UpdatePullRequestStatusInputSchema>

export const InvalidPullRequestStatusUpdateExceptionSchema = Type.Any({
  ref: 'InvalidPullRequestStatusUpdateException',
})

export type InvalidPullRequestStatusUpdateException = Static<
  typeof InvalidPullRequestStatusUpdateExceptionSchema
>

export const PullRequestStatusRequiredExceptionSchema = Type.Any({
  ref: 'PullRequestStatusRequiredException',
})

export type PullRequestStatusRequiredException = Static<
  typeof PullRequestStatusRequiredExceptionSchema
>

export const UpdatePullRequestTitleOutputSchema = Type.Object(
  {
    pullRequest: Type.Intersect([
      PullRequestSchema,
      Type.Any({ description: 'Information about the updated pull request.' }),
    ]),
  },
  { ref: 'UpdatePullRequestTitleOutput' },
)

export type UpdatePullRequestTitleOutput = Static<typeof UpdatePullRequestTitleOutputSchema>

export const UpdatePullRequestTitleInputSchema = Type.Object(
  {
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
  },
  { ref: 'UpdatePullRequestTitleInput' },
)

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
  {
    ref: 'UpdateRepositoryDescriptionInput',
    description: 'Represents the input of an update repository description operation.',
  },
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
  {
    ref: 'UpdateRepositoryNameInput',
    description: 'Represents the input of an update repository description operation.',
  },
)

export type UpdateRepositoryNameInput = Static<typeof UpdateRepositoryNameInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
