import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MissingParameterSchema, NumberDomainsExceededSchema } from '../components'

export const actionCreateDomainHandler = new Hono()
  .get(
    '/#Action=CreateDomain',
    describeRoute({
      operationId: 'GET_CreateDomain',
      description:
        '<p> The <code>CreateDomain</code> operation creates a new domain. The domain name should be unique among the domains associated with the Access Key ID provided in the request. The <code>CreateDomain</code> operation may take 10 or more seconds to complete. </p> <note> CreateDomain is an idempotent operation; running it multiple times using the same domain name will not result in an error response. </note> <p> The client can create up to 100 domains per account. </p> <p> If the client requires additional domains, go to <a href="http://aws.amazon.com/contact-us/simpledb-limit-request/"> http://aws.amazon.com/contact-us/simpledb-limit-request/</a>. </p>',
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'MissingParameter',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MissingParameterSchema)) },
          },
        },
        '409': {
          description: 'NumberDomainsExceeded',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NumberDomainsExceededSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateDomain'),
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
    '/#Action=CreateDomain',
    describeRoute({
      operationId: 'POST_CreateDomain',
      description:
        '<p> The <code>CreateDomain</code> operation creates a new domain. The domain name should be unique among the domains associated with the Access Key ID provided in the request. The <code>CreateDomain</code> operation may take 10 or more seconds to complete. </p> <note> CreateDomain is an idempotent operation; running it multiple times using the same domain name will not result in an error response. </note> <p> The client can create up to 100 domains per account. </p> <p> If the client requires additional domains, go to <a href="http://aws.amazon.com/contact-us/simpledb-limit-request/"> http://aws.amazon.com/contact-us/simpledb-limit-request/</a>. </p>',
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'MissingParameter',
          'x-aws-exception': true,
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MissingParameterSchema)) },
          },
        },
        '409': {
          description: 'NumberDomainsExceeded',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NumberDomainsExceededSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateDomain'),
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
