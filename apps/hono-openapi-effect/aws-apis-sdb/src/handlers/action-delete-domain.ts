import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MissingParameterSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('DeleteDomain'),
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
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MissingParameterSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('DeleteDomain'),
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
