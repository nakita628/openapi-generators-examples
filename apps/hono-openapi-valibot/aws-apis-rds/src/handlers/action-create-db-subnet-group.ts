import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBSubnetGroupName: v.string(),
        DBSubnetGroupDescription: v.string(),
        SubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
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
        Action: v.literal('CreateDBSubnetGroup'),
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
      v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }),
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
