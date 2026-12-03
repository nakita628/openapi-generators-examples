import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  DisabledExceptionSchema,
  InvalidGrantTokenExceptionSchema,
  DryRunOperationExceptionSchema,
  KeyUnavailableExceptionSchema,
  InvalidKeyUsageExceptionSchema,
  GenerateMacResponseSchema,
  GenerateMacRequestSchema,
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

export const xAmzTargetTrentServiceGenerateMacHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateMac',
  describeRoute({
    operationId: 'GenerateMac',
    description:
      '<p>Generates a hash-based message authentication code (HMAC) for a message using an HMAC KMS key and a MAC algorithm that the key supports. HMAC KMS keys and the HMAC algorithms that KMS uses conform to industry standards defined in <a href="https://datatracker.ietf.org/doc/html/rfc2104">RFC 2104</a>.</p> <p>You can use value that GenerateMac returns in the <a>VerifyMac</a> operation to demonstrate that the original message has not changed. Also, because a secret key is used to create the hash, you can verify that the party that generated the hash has the required secret key. You can also use the raw result to implement HMAC-based algorithms such as key derivation functions. This operation is part of KMS support for HMAC KMS keys. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/hmac.html">HMAC keys in KMS</a> in the <i> <i>Key Management Service Developer Guide</i> </i>.</p> <note> <p>Best practices recommend that you limit the time during which any signing mechanism, including an HMAC, is effective. This deters an attack where the actor uses a signed message to establish validity repeatedly or long after the message is superseded. HMAC tags do not include a timestamp, but you can include a timestamp in the token or message to help you detect when its time to refresh the HMAC. </p> </note> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: Yes. To perform this operation with a KMS key in a different Amazon Web Services account, specify the key ARN or alias ARN in the value of the <code>KeyId</code> parameter. </p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:GenerateMac</a> (key policy)</p> <p> <b>Related operations</b>: <a>VerifyMac</a> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenerateMacResponseSchema)) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '481': {
        description: 'DisabledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DisabledExceptionSchema)) },
        },
      },
      '482': {
        description: 'KeyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KeyUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidKeyUsageException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidKeyUsageExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidGrantTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidGrantTokenExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'KMSInternalException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSInternalExceptionSchema)) },
        },
      },
      '486': {
        description: 'KMSInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'DryRunOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DryRunOperationExceptionSchema)),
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
        'x-amz-target': Type.Literal('TrentService.GenerateMac'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GenerateMacRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
