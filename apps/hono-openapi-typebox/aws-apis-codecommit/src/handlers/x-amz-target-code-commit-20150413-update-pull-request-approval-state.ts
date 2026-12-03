import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EncryptionIntegrityChecksFailedExceptionSchema,
  EncryptionKeyAccessDeniedExceptionSchema,
  EncryptionKeyDisabledExceptionSchema,
  EncryptionKeyNotFoundExceptionSchema,
  EncryptionKeyUnavailableExceptionSchema,
  PullRequestDoesNotExistExceptionSchema,
  InvalidPullRequestIdExceptionSchema,
  PullRequestIdRequiredExceptionSchema,
  PullRequestAlreadyClosedExceptionSchema,
  InvalidRevisionIdExceptionSchema,
  RevisionIdRequiredExceptionSchema,
  RevisionNotCurrentExceptionSchema,
  UpdatePullRequestApprovalStateInputSchema,
  InvalidApprovalStateExceptionSchema,
  ApprovalStateRequiredExceptionSchema,
  PullRequestCannotBeApprovedByAuthorExceptionSchema,
  MaximumNumberOfApprovalsExceededExceptionSchema,
} from '../components'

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

export const xAmzTargetCodeCommit20150413UpdatePullRequestApprovalStateHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
  describeRoute({
    operationId: 'UpdatePullRequestApprovalState',
    description:
      "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'PullRequestDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidPullRequestIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPullRequestIdExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'PullRequestIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestIdRequiredExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidRevisionIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRevisionIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RevisionIdRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RevisionIdRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidApprovalStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApprovalStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ApprovalStateRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApprovalStateRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'PullRequestCannotBeApprovedByAuthorException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(PullRequestCannotBeApprovedByAuthorExceptionSchema),
            ),
          },
        },
      },
      '488': {
        description: 'RevisionNotCurrentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RevisionNotCurrentExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'PullRequestAlreadyClosedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PullRequestAlreadyClosedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'MaximumNumberOfApprovalsExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaximumNumberOfApprovalsExceededExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EncryptionIntegrityChecksFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionIntegrityChecksFailedExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EncryptionKeyAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyAccessDeniedExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EncryptionKeyDisabledException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyDisabledExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'EncryptionKeyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyNotFoundExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'EncryptionKeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EncryptionKeyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('CodeCommit_20150413.UpdatePullRequestApprovalState'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdatePullRequestApprovalStateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
