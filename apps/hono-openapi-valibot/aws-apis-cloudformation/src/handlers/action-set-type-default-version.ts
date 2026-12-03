import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CFNRegistryExceptionSchema,
  TypeNotFoundExceptionSchema,
  SetTypeDefaultVersionOutputSchema,
} from '../components'

export const actionSetTypeDefaultVersionHandler = new Hono()
  .get(
    '/#Action=SetTypeDefaultVersion',
    describeRoute({
      operationId: 'GET_SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetTypeDefaultVersionOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        Action: v.literal('SetTypeDefaultVersion'),
        Version: v.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetTypeDefaultVersion',
    describeRoute({
      operationId: 'POST_SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SetTypeDefaultVersionOutputSchema) } },
        },
        '480': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SetTypeDefaultVersion'), Version: v.literal('2010-05-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
