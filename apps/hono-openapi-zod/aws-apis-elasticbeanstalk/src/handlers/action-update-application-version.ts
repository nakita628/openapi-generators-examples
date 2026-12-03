import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApplicationVersionDescriptionMessageSchema } from '../components'

export const actionUpdateApplicationVersionHandler = new Hono()
  .get(
    '/#Action=UpdateApplicationVersion',
    describeRoute({
      operationId: 'GET_UpdateApplicationVersion',
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationVersionDescriptionMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        VersionLabel: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        Action: z.literal('UpdateApplicationVersion'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateApplicationVersion',
    describeRoute({
      operationId: 'POST_UpdateApplicationVersion',
      description:
        '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ApplicationVersionDescriptionMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('UpdateApplicationVersion'), Version: z.literal('2010-12-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
