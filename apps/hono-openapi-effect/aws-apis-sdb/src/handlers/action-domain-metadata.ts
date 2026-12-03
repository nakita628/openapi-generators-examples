import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { NoSuchDomainSchema, DomainMetadataResultSchema } from '../components'

export const actionDomainMetadataHandler = new Hono()
  .get(
    '/#Action=DomainMetadata',
    describeRoute({
      operationId: 'GET_DomainMetadata',
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainMetadataResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NoSuchDomainSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('DomainMetadata'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
          DomainName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DomainMetadata',
    describeRoute({
      operationId: 'POST_DomainMetadata',
      description:
        ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(DomainMetadataResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NoSuchDomainSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('DomainMetadata'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
