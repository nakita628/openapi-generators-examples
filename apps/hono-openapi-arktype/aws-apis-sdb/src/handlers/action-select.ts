import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SelectResultSchema,
  RequestTimeoutSchema,
  TooManyRequestedAttributesSchema,
} from '../components'

export const actionSelectHandler = new Hono()
  .get(
    '/#Action=Select',
    describeRoute({
      operationId: 'GET_Select',
      description:
        '<p> The <code>Select</code> operation returns a set of attributes for <code>ItemNames</code> that match the select expression. <code>Select</code> is similar to the standard SQL SELECT statement. </p> <p> The total size of the response cannot exceed 1 MB in total size. Amazon SimpleDB automatically adjusts the number of items returned per page to enforce this limit. For example, if the client asks to retrieve 2500 items, but each individual item is 10 kB in size, the system returns 100 items and an appropriate <code>NextToken</code> so the client can access the next page of results. </p> <p> For information on how to construct select expressions, see Using Select to Create Amazon SimpleDB Queries in the Developer Guide. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SelectResultSchema) } },
        },
        '400': {
          description: 'TooManyRequestedAttributes',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(TooManyRequestedAttributesSchema) } },
        },
        '408': {
          description: 'RequestTimeout',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(RequestTimeoutSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        SelectExpression: 'string',
        'NextToken?': 'string',
        'ConsistentRead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=Select',
    describeRoute({
      operationId: 'POST_Select',
      description:
        '<p> The <code>Select</code> operation returns a set of attributes for <code>ItemNames</code> that match the select expression. <code>Select</code> is similar to the standard SQL SELECT statement. </p> <p> The total size of the response cannot exceed 1 MB in total size. Amazon SimpleDB automatically adjusts the number of items returned per page to enforce this limit. For example, if the client asks to retrieve 2500 items, but each individual item is 10 kB in size, the system returns 100 items and an appropriate <code>NextToken</code> so the client can access the next page of results. </p> <p> For information on how to construct select expressions, see Using Select to Create Amazon SimpleDB Queries in the Developer Guide. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SelectResultSchema) } },
        },
        '400': {
          description: 'TooManyRequestedAttributes',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(TooManyRequestedAttributesSchema) } },
        },
        '408': {
          description: 'RequestTimeout',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(RequestTimeoutSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'NextToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
