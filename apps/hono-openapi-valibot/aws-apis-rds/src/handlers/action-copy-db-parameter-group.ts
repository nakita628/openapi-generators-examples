import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  DBParameterGroupNotFoundFaultSchema,
  DBParameterGroupQuotaExceededFaultSchema,
  DBParameterGroupAlreadyExistsFaultSchema,
  CopyDBParameterGroupResultSchema,
} from '../components'

export const actionCopyDbParameterGroupHandler = new Hono()
  .get(
    '/#Action=CopyDBParameterGroup',
    describeRoute({
      operationId: 'GET_CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBParameterGroupResultSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SourceDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupDescription: v.string(),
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
        Action: v.literal('CopyDBParameterGroup'),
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
    '/#Action=CopyDBParameterGroup',
    describeRoute({
      operationId: 'POST_CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CopyDBParameterGroupResultSchema) } },
        },
        '480': {
          description: 'DBParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBParameterGroupAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'DBParameterGroupQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBParameterGroupQuotaExceededFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CopyDBParameterGroup'), Version: v.literal('2014-10-31') }),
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
