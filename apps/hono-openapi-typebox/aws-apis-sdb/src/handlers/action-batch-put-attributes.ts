import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NoSuchDomainSchema,
  NumberSubmittedAttributesExceededSchema,
  StringSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionBatchPutAttributesHandler = new Hono()
  .get(
    '/#Action=BatchPutAttributes',
    describeRoute({
      operationId: 'GET_BatchPutAttributes',
      description:
        "<p> The <code>BatchPutAttributes</code> operation creates or replaces attributes within one or more items. By using this operation, the client can perform multiple <a>PutAttribute</a> operation with a single call. This helps yield savings in round trips and latencies, enabling Amazon SimpleDB to optimize requests and generally produce better throughput. </p> <p> The client may specify the item name with the <code>Item.X.ItemName</code> parameter. The client may specify new attributes using a combination of the <code>Item.X.Attribute.Y.Name</code> and <code>Item.X.Attribute.Y.Value</code> parameters. The client may specify the first attribute for the first item using the parameters <code>Item.0.Attribute.0.Name</code> and <code>Item.0.Attribute.0.Value</code>, and for the second attribute for the first item by the parameters <code>Item.0.Attribute.1.Name</code> and <code>Item.0.Attribute.1.Value</code>, and so on. </p> <p> Attributes are uniquely identified within an item by their name/value combination. For example, a single item can have the attributes <code>{ \"first_name\", \"first_value\" }</code> and <code>{ \"first_name\", \"second_value\" }</code>. However, it cannot have two attribute instances where both the <code>Item.X.Attribute.Y.Name</code> and <code>Item.X.Attribute.Y.Value</code> are the same. </p> <p> Optionally, the requester can supply the <code>Replace</code> parameter for each individual value. Setting this value to <code>true</code> will cause the new attribute values to replace the existing attribute values. For example, if an item <code>I</code> has the attributes <code>{ 'a', '1' }, { 'b', '2'}</code> and <code>{ 'b', '3' }</code> and the requester does a BatchPutAttributes of <code>{'I', 'b', '4' }</code> with the Replace parameter set to true, the final attributes of the item will be <code>{ 'a', '1' }</code> and <code>{ 'b', '4' }</code>, replacing the previous values of the 'b' attribute with the new value. </p> <note> You cannot specify an empty string as an item or as an attribute name. The <code>BatchPutAttributes</code> operation succeeds or fails in its entirety. There are no partial puts. </note> <important> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. This operation does not support conditions using <code>Expected.X.Name</code>, <code>Expected.X.Value</code>, or <code>Expected.X.Exists</code>. </important> <p> You can execute multiple <code>BatchPutAttributes</code> operations and other operations in parallel. However, large numbers of concurrent <code>BatchPutAttributes</code> calls can result in Service Unavailable (503) responses. </p> <p> The following limitations are enforced for this operation: <ul> <li>256 attribute name-value pairs per item</li> <li>1 MB request size</li> <li>1 billion attributes per domain</li> <li>10 GB of total user data storage per domain</li> <li>25 item limit per <code>BatchPutAttributes</code> operation</li> </ul> </p>",
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchDomainSchema)) } },
        },
        '409': {
          description: 'NumberSubmittedAttributesExceeded',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberSubmittedAttributesExceededSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchPutAttributes',
    describeRoute({
      operationId: 'POST_BatchPutAttributes',
      description:
        "<p> The <code>BatchPutAttributes</code> operation creates or replaces attributes within one or more items. By using this operation, the client can perform multiple <a>PutAttribute</a> operation with a single call. This helps yield savings in round trips and latencies, enabling Amazon SimpleDB to optimize requests and generally produce better throughput. </p> <p> The client may specify the item name with the <code>Item.X.ItemName</code> parameter. The client may specify new attributes using a combination of the <code>Item.X.Attribute.Y.Name</code> and <code>Item.X.Attribute.Y.Value</code> parameters. The client may specify the first attribute for the first item using the parameters <code>Item.0.Attribute.0.Name</code> and <code>Item.0.Attribute.0.Value</code>, and for the second attribute for the first item by the parameters <code>Item.0.Attribute.1.Name</code> and <code>Item.0.Attribute.1.Value</code>, and so on. </p> <p> Attributes are uniquely identified within an item by their name/value combination. For example, a single item can have the attributes <code>{ \"first_name\", \"first_value\" }</code> and <code>{ \"first_name\", \"second_value\" }</code>. However, it cannot have two attribute instances where both the <code>Item.X.Attribute.Y.Name</code> and <code>Item.X.Attribute.Y.Value</code> are the same. </p> <p> Optionally, the requester can supply the <code>Replace</code> parameter for each individual value. Setting this value to <code>true</code> will cause the new attribute values to replace the existing attribute values. For example, if an item <code>I</code> has the attributes <code>{ 'a', '1' }, { 'b', '2'}</code> and <code>{ 'b', '3' }</code> and the requester does a BatchPutAttributes of <code>{'I', 'b', '4' }</code> with the Replace parameter set to true, the final attributes of the item will be <code>{ 'a', '1' }</code> and <code>{ 'b', '4' }</code>, replacing the previous values of the 'b' attribute with the new value. </p> <note> You cannot specify an empty string as an item or as an attribute name. The <code>BatchPutAttributes</code> operation succeeds or fails in its entirety. There are no partial puts. </note> <important> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. This operation does not support conditions using <code>Expected.X.Name</code>, <code>Expected.X.Value</code>, or <code>Expected.X.Exists</code>. </important> <p> You can execute multiple <code>BatchPutAttributes</code> operations and other operations in parallel. However, large numbers of concurrent <code>BatchPutAttributes</code> calls can result in Service Unavailable (503) responses. </p> <p> The following limitations are enforced for this operation: <ul> <li>256 attribute name-value pairs per item</li> <li>1 MB request size</li> <li>1 billion attributes per domain</li> <li>10 GB of total user data storage per domain</li> <li>25 item limit per <code>BatchPutAttributes</code> operation</li> </ul> </p>",
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchDomainSchema)) } },
        },
        '409': {
          description: 'NumberSubmittedAttributesExceeded',
          'x-aws-exception': true,
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberSubmittedAttributesExceededSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
