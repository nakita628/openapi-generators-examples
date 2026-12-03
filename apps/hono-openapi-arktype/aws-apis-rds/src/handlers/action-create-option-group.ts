import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        OptionGroupName: 'string',
        EngineName: 'string',
        MajorEngineVersion: 'string',
        OptionGroupDescription: 'string',
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateOptionGroup'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
    validator('query', type({ Action: "'CreateOptionGroup'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
