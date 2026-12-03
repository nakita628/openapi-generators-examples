import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        DBSubnetGroupName: 'string',
        'DBSubnetGroupDescription?': 'string',
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: "'ModifyDBSubnetGroup'",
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
    validator('query', type({ Action: "'ModifyDBSubnetGroup'", Version: "'2014-10-31'" })),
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
