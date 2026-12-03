import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListDomainsResultSchema, InvalidNextTokenSchema } from '../components'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    describeRoute({
      operationId: 'GET_ListDomains',
      description:
        ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDomainsResultSchema) } },
        },
        '400': {
          description: 'InvalidNextToken',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListDomains',
    describeRoute({
      operationId: 'POST_ListDomains',
      description:
        ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListDomainsResultSchema) } },
        },
        '400': {
          description: 'InvalidNextToken',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': 'string',
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
