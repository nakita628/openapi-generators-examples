import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema } from '../components'

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('BatchPutAttributes'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
        DomainName: Type.String(),
        Items: Type.Array(
          Type.Intersect([
            Type.Object(
              {
                Name: Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The name of the replaceable item.' }),
                ]),
                Attributes: Type.Intersect([
                  Type.Array(
                    Type.Intersect([
                      Type.Object(
                        {
                          Name: Type.Intersect([
                            StringSchema,
                            Type.Any({ description: 'The name of the replaceable attribute.' }),
                          ]),
                          Value: Type.Intersect([
                            StringSchema,
                            Type.Any({ description: 'The value of the replaceable attribute.' }),
                          ]),
                          Replace: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                              Type.Any({
                                description:
                                  'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                              }),
                            ]),
                          ),
                        },
                        { description: '' },
                      ),
                      Type.Any(),
                    ]),
                  ),
                  Type.Any({ description: 'The list of attributes for a replaceable item.' }),
                ]),
              },
              { description: '' },
            ),
            Type.Any(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchPutAttributes',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('BatchPutAttributes'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
