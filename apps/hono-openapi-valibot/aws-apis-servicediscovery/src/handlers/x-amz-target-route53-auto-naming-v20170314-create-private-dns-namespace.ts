import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  NamespaceAlreadyExistsSchema,
  ResourceLimitExceededSchema,
  DuplicateRequestSchema,
  TooManyTagsExceptionSchema,
  CreatePrivateDnsNamespaceResponseSchema,
  CreatePrivateDnsNamespaceRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespaceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
  describeRoute({
    operationId: 'CreatePrivateDnsNamespace',
    description:
      'Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. Service instances that are registered using a private DNS namespace can be discovered using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreatePrivateDnsNamespaceResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '481': {
        description: 'NamespaceAlreadyExists',
        content: { 'application/json': { schema: resolver(NamespaceAlreadyExistsSchema) } },
      },
      '482': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '483': {
        description: 'DuplicateRequest',
        content: { 'application/json': { schema: resolver(DuplicateRequestSchema) } },
      },
      '484': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.CreatePrivateDnsNamespace'),
    }),
  ),
  validator('json', CreatePrivateDnsNamespaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
