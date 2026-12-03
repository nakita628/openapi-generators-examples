import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceExceptionSchema,
  ClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InvalidRequestExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ForbiddenExceptionSchema,
  CallRateLimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  TagValueSchema,
  InvalidVersionNumberExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ImportComponentResponseSchema,
} from '../components'

export const importComponentHandler = new Hono().put(
  '/ImportComponent',
  describeRoute({
    operationId: 'ImportComponent',
    description: 'Imports a component and transforms its data into a component document.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportComponentResponseSchema) } },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'ClientException',
        content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
      },
      '482': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '483': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '486': {
        description: 'CallRateLimitExceededException',
        content: { 'application/json': { schema: resolver(CallRateLimitExceededExceptionSchema) } },
      },
      '487': {
        description: 'InvalidVersionNumberException',
        content: { 'application/json': { schema: resolver(InvalidVersionNumberExceptionSchema) } },
      },
      '488': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '489': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      name: z
        .string()
        .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .meta({ description: 'The name of the component.' }),
      semanticVersion: z
        .string()
        .regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)
        .meta({
          description:
            '<p>The semantic version of the component. This version follows the semantic version syntax.</p> <note> <p>The semantic version has four nodes: &lt;major&gt;.&lt;minor&gt;.&lt;patch&gt;/&lt;build&gt;. You can assign values for the first three, and can filter on all of them.</p> <p> <b>Filtering:</b> With semantic versioning, you have the flexibility to use wildcards (x) to specify the most recent versions or nodes when selecting the base image or components for your recipe. When you use a wildcard in any node, all nodes to the right of the first wildcard must also be wildcards.</p> </note>',
        }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description: 'The description of the component. Describes the contents of the component.',
        })
        .exactOptional(),
      changeDescription: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description:
            'The change description of the component. This description indicates the change that has been made in this version, or what makes this version different from other versions of this component.',
        })
        .exactOptional(),
      type: z
        .enum(['BUILD', 'TEST'])
        .meta({
          description:
            'The type of the component denotes whether the component is used to build the image, or only to test it.',
        }),
      format: z
        .literal('SHELL')
        .meta({
          description: 'The format of the resource that you want to import as a component.',
        }),
      platform: z
        .enum(['Windows', 'Linux'])
        .meta({ description: 'The platform of the component.' }),
      data: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description:
            'The data of the component. Used to specify the data inline. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        })
        .exactOptional(),
      uri: z
        .string()
        .meta({
          description:
            'The uri of the component. Must be an Amazon S3 URL and the requester must have permission to access the Amazon S3 bucket. If you use Amazon S3, you can specify component content up to your service quota. Either <code>data</code> or <code>uri</code> can be used to specify the data within the component.',
        })
        .exactOptional(),
      kmsKeyId: z
        .string()
        .min(1)
        .max(1024)
        .meta({
          description: 'The ID of the KMS key that should be used to encrypt this component.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags of the component.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token of the component.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
