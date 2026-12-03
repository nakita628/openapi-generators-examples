import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        SourceDBClusterParameterGroupIdentifier: z.string(),
        TargetDBClusterParameterGroupIdentifier: z.string(),
        TargetDBClusterParameterGroupDescription: z.string(),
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
        Action: z.literal('CopyDBClusterParameterGroup'),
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
    validator(
      'query',
      z.object({
        Action: z.literal('CopyDBClusterParameterGroup'),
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
