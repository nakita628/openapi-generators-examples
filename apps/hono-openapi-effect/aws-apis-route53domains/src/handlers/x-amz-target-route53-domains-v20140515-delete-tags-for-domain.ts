import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputSchema,
  OperationLimitExceededSchema,
  UnsupportedTLDSchema,
  DeleteTagsForDomainResponseSchema,
  DeleteTagsForDomainRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.DeleteTagsForDomain',
  describeRoute({
    operationId: 'DeleteTagsForDomain',
    description:
      '<p>This operation deletes the specified tags for a domain.</p> <p>All tag operations are eventually consistent; subsequent operations might not immediately represent all issued operations.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteTagsForDomainResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '481': {
        description: 'OperationLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationLimitExceededSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedTLD',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedTLDSchema)) },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Route53Domains_v20140515.DeleteTagsForDomain'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteTagsForDomainRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
