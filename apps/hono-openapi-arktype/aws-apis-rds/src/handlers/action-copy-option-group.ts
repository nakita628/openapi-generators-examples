import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        SourceOptionGroupIdentifier: 'string',
        TargetOptionGroupIdentifier: 'string',
        TargetOptionGroupDescription: 'string',
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CopyOptionGroup'",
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
    validator('query', type({ Action: "'CopyOptionGroup'", Version: "'2014-10-31'" })),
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
