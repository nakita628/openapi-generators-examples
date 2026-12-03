import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StringSchema, InvalidTagFaultSchema, ResourceNotFoundFaultSchema } from '../components'

export const actionDeleteTagsHandler = new Hono()
  .get(
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'GET_DeleteTags',
      description:
        'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ResourceName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Action: v.literal('DeleteTags'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'POST_DeleteTags',
      description:
        'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DeleteTags'), Version: v.literal('2012-12-01') }),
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
