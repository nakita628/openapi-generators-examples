import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchPutAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        Items: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                Name: type(StringSchema).and(
                  type('unknown').describe('The name of the replaceable item.'),
                ),
                Attributes: type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type(
                        type({
                          Name: type(StringSchema).and(
                            type('unknown').describe('The name of the replaceable attribute.'),
                          ),
                          Value: type(StringSchema).and(
                            type('unknown').describe('The value of the replaceable attribute.'),
                          ),
                          'Replace?': type(
                            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                            ),
                          ).and(
                            type('unknown').describe(
                              'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                            ),
                          ),
                        }).describe(''),
                      ).and('unknown'),
                    ).array(),
                  ),
                ).and(type('unknown').describe('The list of attributes for a replaceable item.')),
              }).describe(''),
            ).and('unknown'),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchPutAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchPutAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
