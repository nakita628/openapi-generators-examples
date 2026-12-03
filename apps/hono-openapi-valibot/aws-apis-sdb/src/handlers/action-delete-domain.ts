import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MissingParameterSchema } from '../components'

export const actionDeleteDomainHandler = new Hono()
  .get(
    '/#Action=DeleteDomain',
    describeRoute({
      operationId: 'GET_DeleteDomain',
      description:
        '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'MissingParameter',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingParameterSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('DeleteDomain'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
        DomainName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteDomain',
    describeRoute({
      operationId: 'POST_DeleteDomain',
      description:
        '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'MissingParameter',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(MissingParameterSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('DeleteDomain'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
