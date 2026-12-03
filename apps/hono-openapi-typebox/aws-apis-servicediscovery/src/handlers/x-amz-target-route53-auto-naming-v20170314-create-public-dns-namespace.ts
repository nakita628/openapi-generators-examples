import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  NamespaceAlreadyExistsSchema,
  ResourceLimitExceededSchema,
  DuplicateRequestSchema,
  TooManyTagsExceptionSchema,
  CreatePublicDnsNamespaceResponseSchema,
  CreatePublicDnsNamespaceRequestSchema,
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

export const xAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
  describeRoute({
    operationId: 'CreatePublicDnsNamespace',
    description:
      '<p>Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. You can discover instances that were registered with a public DNS namespace by using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p> <important> <p>The <code>CreatePublicDnsNamespace</code> API operation is not supported in the Amazon Web Services GovCloud (US) Regions.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreatePublicDnsNamespaceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'NamespaceAlreadyExists',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NamespaceAlreadyExistsSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceLimitExceededSchema)) },
        },
      },
      '483': {
        description: 'DuplicateRequest',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateRequestSchema)) },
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
        'x-amz-target': Type.Literal('Route53AutoNaming_v20170314.CreatePublicDnsNamespace'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreatePublicDnsNamespaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
