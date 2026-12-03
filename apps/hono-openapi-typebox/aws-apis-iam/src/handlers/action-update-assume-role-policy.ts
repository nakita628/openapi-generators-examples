import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  UnmodifiableEntityExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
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

export const actionUpdateAssumeRolePolicyHandler = new Hono()
  .get(
    '/#Action=UpdateAssumeRolePolicy',
    describeRoute({
      operationId: 'GET_UpdateAssumeRolePolicy',
      description:
        'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '481': {
          description: 'MalformedPolicyDocumentException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MalformedPolicyDocumentExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnmodifiableEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnmodifiableEntityExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RoleName: Type.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 }),
          PolicyDocument: Type.String({
            pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
            minLength: 1,
            maxLength: 131072,
          }),
          Action: Type.Literal('UpdateAssumeRolePolicy'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateAssumeRolePolicy',
    describeRoute({
      operationId: 'POST_UpdateAssumeRolePolicy',
      description:
        'Updates the policy that grants an IAM entity permission to assume a role. This is typically referred to as the "role trust policy". For more information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/roles-toplevel.html">Using roles to delegate permissions and federate identities</a>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
          },
        },
        '481': {
          description: 'MalformedPolicyDocumentException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(MalformedPolicyDocumentExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnmodifiableEntityException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnmodifiableEntityExceptionSchema)) },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('UpdateAssumeRolePolicy'),
          Version: Type.Literal('2010-05-08'),
        }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
