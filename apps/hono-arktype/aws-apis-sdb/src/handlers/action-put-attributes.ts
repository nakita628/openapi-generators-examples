import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const actionPutAttributesHandler = new Hono()
  .get(
    '/#Action=PutAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'PutAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        ItemName: 'string',
        Attributes: type('unknown').pipe(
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
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        'Expected?': type({
          'Name?': type(StringSchema).and(
            type('unknown').describe('The name of the attribute involved in the condition.'),
          ),
          'Value?': type(StringSchema).and(
            type('unknown').describe(
              'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
            ),
          ),
          'Exists?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
            ),
          ),
        }).describe(
          " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutAttributes',
    sValidator(
      'query',
      type({
        AWSAccessKeyId: 'string',
        Action: "'PutAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
