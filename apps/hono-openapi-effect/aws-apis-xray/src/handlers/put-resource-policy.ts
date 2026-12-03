import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ThrottledExceptionSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  PutResourcePolicyResultSchema,
  MalformedPolicyDocumentExceptionSchema,
  LockoutPreventionExceptionSchema,
  PolicySizeLimitExceededExceptionSchema,
  PolicyCountLimitExceededExceptionSchema,
} from '../components'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      ' Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutResourcePolicyResultSchema)),
          },
        },
      },
      '480': {
        description: 'MalformedPolicyDocumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MalformedPolicyDocumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LockoutPreventionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LockoutPreventionExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPolicyRevisionIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPolicyRevisionIdExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PolicySizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PolicySizeLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'PolicyCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PolicyCountLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ThrottledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        PolicyName: Schema.String.check(
          Schema.isPattern(/[\w+=,.@-]+/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        }),
        PolicyDocument: Schema.String.annotate({
          description: 'The resource policy document, which can be up to 5kb in size.',
        }),
        PolicyRevisionId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
          }),
        ),
        BypassPolicyLockoutCheck: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
