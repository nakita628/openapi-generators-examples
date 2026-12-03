import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  DependencyTimeoutExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  DryRunOperationExceptionSchema,
  InvalidGrantIdExceptionSchema,
  RevokeGrantRequestSchema,
} from '../components'

export const xAmzTargetTrentServiceRevokeGrantHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.RevokeGrant',
  describeRoute({
    operationId: 'RevokeGrant',
    description:
      '<p>Deletes the specified grant. You revoke a grant to terminate the permissions that the grant allows. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/managing-grants.html#grant-delete">Retiring and revoking grants</a> in the <i> <i>Key Management Service Developer Guide</i> </i>.</p> <p>When you create, retire, or revoke a grant, there might be a brief delay, usually less than five minutes, until the grant is available throughout KMS. This state is known as <i>eventual consistency</i>. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/grants.html#terms-eventual-consistency">Eventual consistency</a> in the <i> <i>Key Management Service Developer Guide</i> </i>. </p> <p>For detailed information about grants, including grant terminology, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/grants.html">Grants in KMS</a> in the <i> <i>Key Management Service Developer Guide</i> </i>. For examples of working with grants in several programming languages, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/programming-grants.html">Programming grants</a>. </p> <p> <b>Cross-account use</b>: Yes. To perform this operation on a KMS key in a different Amazon Web Services account, specify the key ARN in the value of the <code>KeyId</code> parameter.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:RevokeGrant</a> (key policy).</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateGrant</a> </p> </li> <li> <p> <a>ListGrants</a> </p> </li> <li> <p> <a>ListRetirableGrants</a> </p> </li> <li> <p> <a>RetireGrant</a> </p> </li> </ul>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DependencyTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DependencyTimeoutExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArnExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidGrantIdException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidGrantIdExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'KMSInternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInternalExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'KMSInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'DryRunOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DryRunOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('TrentService.RevokeGrant'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RevokeGrantRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
