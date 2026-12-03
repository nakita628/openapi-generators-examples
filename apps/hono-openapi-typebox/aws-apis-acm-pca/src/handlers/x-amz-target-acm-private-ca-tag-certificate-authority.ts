import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidTagExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  TagCertificateAuthorityRequestSchema,
  TooManyTagsExceptionSchema,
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

export const xAmzTargetAcmPrivateCaTagCertificateAuthorityHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.TagCertificateAuthority',
  describeRoute({
    operationId: 'TagCertificateAuthority',
    description:
      '<p>Adds one or more tags to your private CA. Tags are labels that you can use to identify and organize your Amazon Web Services resources. Each tag consists of a key and an optional value. You specify the private CA on input by its Amazon Resource Name (ARN). You specify the tag by using a key-value pair. You can apply a tag to just one private CA if you want to identify a specific characteristic of that CA, or you can apply the same tag to multiple private CAs if you want to filter for a common relationship among those CAs. To remove one or more tags, use the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_UntagCertificateAuthority.html">UntagCertificateAuthority</a> action. Call the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListTags.html">ListTags</a> action to see what tags are associated with your CA. </p> <note> <p>To attach tags to a private CA during the creation procedure, a CA administrator must first associate an inline IAM policy with the <code>CreateCertificateAuthority</code> action and explicitly allow tagging. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/auth-InlinePolicies.html#policy-tag-ca">Attaching tags to a CA at the time of creation</a>.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArnException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidArnExceptionSchema)) },
        },
      },
      '482': {
        description: 'InvalidStateException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidStateExceptionSchema)) },
        },
      },
      '483': {
        description: 'InvalidTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagExceptionSchema)) },
        },
      },
      '484': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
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
        'x-amz-target': Type.Literal('ACMPrivateCA.TagCertificateAuthority'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TagCertificateAuthorityRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
