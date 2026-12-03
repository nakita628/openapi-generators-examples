import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  OptionGroupAlreadyExistsFaultSchema,
  OptionGroupQuotaExceededFaultSchema,
  CreateOptionGroupResultSchema,
} from '../components'

export const actionCreateOptionGroupHandler = new Hono()
  .get(
    '/#Action=CreateOptionGroup',
    describeRoute({
      operationId: 'GET_CreateOptionGroup',
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateOptionGroupResultSchema) } },
        },
        '480': {
          description: 'OptionGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(OptionGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(OptionGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        OptionGroupName: v.string(),
        EngineName: v.string(),
        MajorEngineVersion: v.string(),
        OptionGroupDescription: v.string(),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        Action: v.literal('CreateOptionGroup'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=CreateOptionGroup',
    describeRoute({
      operationId: 'POST_CreateOptionGroup',
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateOptionGroupResultSchema) } },
        },
        '480': {
          description: 'OptionGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(OptionGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'OptionGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(OptionGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateOptionGroup'), Version: v.literal('2014-10-31') }),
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
