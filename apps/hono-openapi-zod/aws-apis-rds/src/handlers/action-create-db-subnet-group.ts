import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        DBSubnetGroupName: z.string(),
        DBSubnetGroupDescription: z.string(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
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
        Action: z.literal('CreateDBSubnetGroup'),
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
    validator(
      'query',
      z.object({ Action: z.literal('CreateDBSubnetGroup'), Version: z.literal('2014-10-31') }),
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
