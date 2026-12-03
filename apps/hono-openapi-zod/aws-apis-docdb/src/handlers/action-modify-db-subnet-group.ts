import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidSubnetSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  DBSubnetQuotaExceededFaultSchema,
  ModifyDBSubnetGroupResultSchema,
  SubnetAlreadyInUseSchema,
} from '../components'

export const actionModifyDbSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyDBSubnetGroup',
    describeRoute({
      operationId: 'GET_ModifyDBSubnetGroup',
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetAlreadyInUse',
          content: { 'text/xml': { schema: resolver(SubnetAlreadyInUseSchema) } },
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
        DBSubnetGroupDescription: z.string().exactOptional(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('ModifyDBSubnetGroup'),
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
    '/#Action=ModifyDBSubnetGroup',
    describeRoute({
      operationId: 'POST_ModifyDBSubnetGroup',
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyDBSubnetGroupResultSchema) } },
        },
        '480': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'DBSubnetQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBSubnetQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'SubnetAlreadyInUse',
          content: { 'text/xml': { schema: resolver(SubnetAlreadyInUseSchema) } },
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
      z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }),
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
