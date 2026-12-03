import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  CopyOptionGroupResultSchema,
  OptionGroupAlreadyExistsFaultSchema,
  OptionGroupNotFoundFaultSchema,
  OptionGroupQuotaExceededFaultSchema,
} from '../components'

export const actionCopyOptionGroupHandler = new Hono()
  .get(
    '/#Action=CopyOptionGroup',
    describeRoute({
      operationId: 'GET_CopyOptionGroup',
      description: 'Copies the specified option group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyOptionGroupResultSchema) } },
        },
        '480': {
          description: 'OptionGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(OptionGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'OptionGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(OptionGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        SourceOptionGroupIdentifier: z.string(),
        TargetOptionGroupIdentifier: z.string(),
        TargetOptionGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CopyOptionGroup'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=CopyOptionGroup',
    describeRoute({
      operationId: 'POST_CopyOptionGroup',
      description: 'Copies the specified option group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyOptionGroupResultSchema) } },
        },
        '480': {
          description: 'OptionGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(OptionGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(OptionGroupNotFoundFaultSchema) } },
        },
        '482': {
          description: 'OptionGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(OptionGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CopyOptionGroup'), Version: z.literal('2014-10-31') }),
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
