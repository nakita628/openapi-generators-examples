import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ThrottledExceptionSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  PutResourcePolicyResultSchema,
  MalformedPolicyDocumentExceptionSchema,
  LockoutPreventionExceptionSchema,
  PolicySizeLimitExceededExceptionSchema,
  PolicyCountLimitExceededExceptionSchema,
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
            schema: resolver(toStandardSchemaV1(PutResourcePolicyResultSchema)),
          },
        },
      },
      '480': {
        description: 'MalformedPolicyDocumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MalformedPolicyDocumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LockoutPreventionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LockoutPreventionExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidPolicyRevisionIdException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidPolicyRevisionIdExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PolicySizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PolicySizeLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'PolicyCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PolicyCountLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        PolicyName: Type.String({
          pattern: '[\\w+=,.@-]+',
          minLength: 1,
          maxLength: 128,
          description:
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        }),
        PolicyDocument: Type.String({
          description: 'The resource policy document, which can be up to 5kb in size.',
        }),
        PolicyRevisionId: Type.Optional(
          Type.String({
            description:
              '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
          }),
        ),
        BypassPolicyLockoutCheck: Type.Optional(
          Type.Boolean({
            description:
              '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
