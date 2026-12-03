import { t } from 'elysia'

export const ActionResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the action was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp indicating when the action was requested.',
      }),
    ),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the action was started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the action, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const AssetFileMetadataSchema = t.Object(
  {
    archivedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'Timestamp of when the object was archived (deleted).',
      }),
    ),
    children: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'If the object is a folder, contains the filenames of the files within the folder.',
      }),
    ),
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp of when the object was first created.',
    }),
    folder: t.Boolean({
      example: null,
      description: 'Determines whether or not this path points to a folder.',
    }),
    hash: t.Optional(
      t.String({
        example: null,
        description: "A unique identifier for the file's content, used to verify data integrity.",
      }),
    ),
    id: t.String({
      example: null,
      description: 'The path of the file in the CMS Developer File System.',
    }),
    name: t.String({ example: null, description: 'The name of the file.' }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Timestamp of when the object was last updated.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const FileExtractRequestSchema = t.Object(
  {
    path: t.String({
      example: null,
      description: 'The file system location where the zip file is to be extracted.',
    }),
  },
  { example: null },
)

export const TaskLocatorSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The unique identifier for the task.' }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
  },
  { example: null },
)
