import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  StringSchema,
  InvalidSubnetSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  CreateDBSubnetGroupResultSchema,
  DBSubnetGroupAlreadyExistsFaultSchema,
  DBSubnetGroupQuotaExceededFaultSchema,
  DBSubnetQuotaExceededFaultSchema,
} from '../components'

export const actionCreateDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBSubnetGroup',
    describeRoute({
      operationId: 'GET_CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'DBSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        DBSubnetGroupName: 'string',
        DBSubnetGroupDescription: 'string',
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CreateDBSubnetGroup'",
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
    '/#Action=CreateDBSubnetGroup',
    describeRoute({
      operationId: 'POST_CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'DBSubnetGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBSubnetGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '484': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateDBSubnetGroup'", Version: "'2014-10-31'" })),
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
