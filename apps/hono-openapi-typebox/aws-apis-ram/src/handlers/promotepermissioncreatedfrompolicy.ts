import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  PromotePermissionCreatedFromPolicyResponseSchema,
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

export const promotepermissioncreatedfrompolicyHandler = new Hono().post(
  '/promotepermissioncreatedfrompolicy',
  describeRoute({
    operationId: 'PromotePermissionCreatedFromPolicy',
    description:
      "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation creates a separate, fully manageable customer managed permission that has the same IAM permissions as the original resource-based policy. You can associate this customer managed permission to any resource shares.</p> <p>Before you use <a>PromoteResourceShareCreatedFromPolicy</a>, you should first run this operation to ensure that you have an appropriate customer managed permission that can be associated with the promoted resource share.</p> <note> <ul> <li> <p>The original <code>CREATED_FROM_POLICY</code> policy isn't deleted, and resource shares using that original policy aren't automatically updated.</p> </li> <li> <p>You can't modify a <code>CREATED_FROM_POLICY</code> resource share so you can't associate the new customer managed permission by using <code>ReplacePermsissionAssociations</code>. However, if you use <a>PromoteResourceShareCreatedFromPolicy</a>, that operation automatically associates the fully manageable customer managed permission to the newly promoted <code>STANDARD</code> resource share.</p> </li> <li> <p>After you promote a resource share, if the original <code>CREATED_FROM_POLICY</code> managed permission has no other associations to A resource share, then RAM automatically deletes it.</p> </li> </ul> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PromotePermissionCreatedFromPolicyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MalformedArnExceptionSchema)) },
        },
      },
      '481': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'UnknownResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnknownResourceExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        permissionArn: Type.String({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the <code>CREATED_FROM_POLICY</code> permission that you want to promote. You can get this <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> by calling the <a>ListResourceSharePermissions</a> operation.',
        }),
        name: Type.String({
          description: 'Specifies a name for the promoted customer managed permission.',
        }),
        clientToken: Type.Optional(
          Type.String({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
