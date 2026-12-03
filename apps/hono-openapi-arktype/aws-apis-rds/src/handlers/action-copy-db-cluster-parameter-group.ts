import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  CopyDBClusterParameterGroupResultSchema,
  DBParameterGroupNotFoundFaultSchema,
  DBParameterGroupQuotaExceededFaultSchema,
  DBParameterGroupAlreadyExistsFaultSchema,
} from '../components'

export const actionCopyDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CopyDBClusterParameterGroup',
    describeRoute({
      operationId: 'GET_CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBClusterParameterGroupResultSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        SourceDBClusterParameterGroupIdentifier: 'string',
        TargetDBClusterParameterGroupIdentifier: 'string',
        TargetDBClusterParameterGroupDescription: 'string',
        'Tags?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(TagSchema).and('unknown')).array(),
          )
          .describe(
            'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          ),
        Action: "'CopyDBClusterParameterGroup'",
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
    '/#Action=CopyDBClusterParameterGroup',
    describeRoute({
      operationId: 'POST_CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBClusterParameterGroupResultSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupAlreadyExistsFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CopyDBClusterParameterGroup'", Version: "'2014-10-31'" })),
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
