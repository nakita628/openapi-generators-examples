import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  CommentDoesNotExistExceptionSchema,
  CommentIdRequiredExceptionSchema,
  InvalidCommentIdExceptionSchema,
  CommentDeletedExceptionSchema,
  GetCommentOutputSchema,
  GetCommentInputSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413GetCommentHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetComment',
  describeRoute({
    operationId: 'GetComment',
    description:
      '<p>Returns the content of a comment made on a change, file, or commit in a repository. </p> <note> <p>Reaction counts might include numbers from user identities who were deleted after the reaction was made. For a count of reactions from active identities, use GetCommentReactions.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCommentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'CommentDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CommentDeletedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentDeletedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CommentIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CommentIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidCommentIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommentIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeCommit_20150413.GetComment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCommentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
