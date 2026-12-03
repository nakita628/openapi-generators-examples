import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidClientTokenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  StringSchema,
  UnknownResourceExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  ResourceShareLimitExceededExceptionSchema,
  InvalidParameterExceptionSchema,
  DisassociateResourceShareResponseSchema,
} from '../components'

export const disassociateresourceshareHandler = new Hono().post(
  '/disassociateresourceshare',
  describeRoute({
    operationId: 'DisassociateResourceShare',
    description:
      'Removes the specified principals or resources from participating in the specified resource share.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateResourceShareResponseSchema)),
          },
        },
      },
      '480': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IdempotentParameterMismatchExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceShareLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceShareLimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'MalformedArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MalformedArnExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidStateTransitionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidStateTransitionExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidClientTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientTokenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OperationNotPermittedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ServerInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServerInternalExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ServiceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'UnknownResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownResourceExceptionSchema)),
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
        resourceShareArn: Schema.String.annotate({
          description:
            'Specifies <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove resources or principals from.',
        }),
        resourceArns: Schema.optionalKey(
          Schema.Array(StringSchema).annotate({
            description:
              'Specifies a list of <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> for one or more resources that you want to remove from the resource share. After the operation runs, these resources are no longer shared with principals associated with the resource share.',
          }),
        ),
        principals: Schema.optionalKey(
          Schema.Array(StringSchema).annotate({
            description:
              '<p>Specifies a list of one or more principals that no longer are to have access to the resources in this resource share.</p> <p>You can include the following values:</p> <ul> <li> <p>An Amazon Web Services account ID, for example: <code>123456789012</code> </p> </li> <li> <p>An <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an organization in Organizations, for example: <code>organizations::123456789012:organization/o-exampleorgid</code> </p> </li> <li> <p>An ARN of an organizational unit (OU) in Organizations, for example: <code>organizations::123456789012:ou/o-exampleorgid/ou-examplerootid-exampleouid123</code> </p> </li> <li> <p>An ARN of an IAM role, for example: <code>iam::123456789012:role/rolename</code> </p> </li> <li> <p>An ARN of an IAM user, for example: <code>iam::123456789012user/username</code> </p> </li> </ul> <note> <p>Not all resource types can be shared with IAM roles and users. For more information, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/permissions.html#permissions-rbp-supported-resource-types">Sharing with IAM roles and users</a> in the <i>Resource Access Manager User Guide</i>.</p> </note>',
          }),
        ),
        clientToken: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
