import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/xml': { schema: resolver(MissingParameterSchema) } },
        },
        '409': {
          description: 'NumberDomainsExceeded',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NumberDomainsExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateDomain'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
      }),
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
          content: { 'text/xml': { schema: resolver(MissingParameterSchema) } },
        },
        '409': {
          description: 'NumberDomainsExceeded',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NumberDomainsExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'CreateDomain'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
