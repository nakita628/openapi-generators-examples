import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema } from '../components'

export const actionPutAttributesHandler = new Hono()
  .get(
    '/#Action=PutAttributes',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('PutAttributes'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
        DomainName: Type.String(),
        ItemName: Type.String(),
        Attributes: Type.Array(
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
        Expected: Type.Optional(
          Type.Object(
            {
              Name: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The name of the attribute involved in the condition.' }),
                ]),
              ),
              Value: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description:
                      'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
                  }),
                ]),
              ),
              Exists: Type.Optional(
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
                      'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
                  }),
                ]),
              ),
            },
            {
              description:
                " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutAttributes',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('PutAttributes'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
