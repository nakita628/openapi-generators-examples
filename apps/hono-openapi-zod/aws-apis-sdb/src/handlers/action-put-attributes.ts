import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchDomainSchema,
  NumberItemAttributesExceededSchema,
  StringSchema,
  AttributeDoesNotExistSchema,
} from '../components'

export const actionPutAttributesHandler = new Hono()
  .get(
    '/#Action=PutAttributes',
    describeRoute({
      operationId: 'GET_PutAttributes',
      description:
        "<p> The PutAttributes operation creates or replaces attributes in an item. The client may specify new attributes using a combination of the <code>Attribute.X.Name</code> and <code>Attribute.X.Value</code> parameters. The client specifies the first attribute by the parameters <code>Attribute.0.Name</code> and <code>Attribute.0.Value</code>, the second attribute by the parameters <code>Attribute.1.Name</code> and <code>Attribute.1.Value</code>, and so on. </p> <p> Attributes are uniquely identified in an item by their name/value combination. For example, a single item can have the attributes <code>{ \"first_name\", \"first_value\" }</code> and <code>{ \"first_name\", second_value\" }</code>. However, it cannot have two attribute instances where both the <code>Attribute.X.Name</code> and <code>Attribute.X.Value</code> are the same. </p> <p> Optionally, the requestor can supply the <code>Replace</code> parameter for each individual attribute. Setting this value to <code>true</code> causes the new attribute value to replace the existing attribute value(s). For example, if an item has the attributes <code>{ 'a', '1' }</code>, <code>{ 'b', '2'}</code> and <code>{ 'b', '3' }</code> and the requestor calls <code>PutAttributes</code> using the attributes <code>{ 'b', '4' }</code> with the <code>Replace</code> parameter set to true, the final attributes of the item are changed to <code>{ 'a', '1' }</code> and <code>{ 'b', '4' }</code>, which replaces the previous values of the 'b' attribute with the new value. </p> <note> Using <code>PutAttributes</code> to replace attribute values that do not exist will not result in an error response. </note> <p> You cannot specify an empty string as an attribute name. </p> <p> Because Amazon SimpleDB makes multiple copies of client data and uses an eventual consistency update model, an immediate <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <a>PutAttributes</a> or <a>DeleteAttributes</a> operation (write) might not return the updated data. </p> <p> The following limitations are enforced for this operation: <ul> <li>256 total attribute name-value pairs per item</li> <li>One billion attributes per domain</li> <li>10 GB of total user data storage per domain</li> </ul> </p>",
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchDomainSchema) } },
        },
        '404': {
          description: 'AttributeDoesNotExist',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(AttributeDoesNotExistSchema) } },
        },
        '409': {
          description: 'NumberItemAttributesExceeded',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NumberItemAttributesExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('PutAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
        ItemName: z.string(),
        Attributes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  Name: z.intersection(
                    StringSchema,
                    z.any().meta({ description: 'The name of the replaceable attribute.' }),
                  ),
                  Value: z.intersection(
                    StringSchema,
                    z.any().meta({ description: 'The value of the replaceable attribute.' }),
                  ),
                  Replace: z
                    .intersection(
                      z.stringbool(),
                      z
                        .any()
                        .meta({
                          description:
                            'A flag specifying whether or not to replace the attribute/value pair or to add a new attribute/value pair. The default setting is <code>false</code>.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: '' }),
              z.any(),
            ),
          ),
        ),
        Expected: z
          .object({
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The name of the attribute involved in the condition.' }),
              )
              .exactOptional(),
            Value: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of an attribute. This value can only be specified when the <code>Exists</code> parameter is equal to <code>true</code>.',
                  }),
              )
              .exactOptional(),
            Exists: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'A value specifying whether or not the specified attribute must exist with the specified value in order for the update condition to be satisfied. Specify <code>true</code> if the attribute must exist for the update condition to be satisfied. Specify <code>false</code> if the attribute should not exist in order for the update condition to be satisfied.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PutAttributes',
    describeRoute({
      operationId: 'POST_PutAttributes',
      description:
        "<p> The PutAttributes operation creates or replaces attributes in an item. The client may specify new attributes using a combination of the <code>Attribute.X.Name</code> and <code>Attribute.X.Value</code> parameters. The client specifies the first attribute by the parameters <code>Attribute.0.Name</code> and <code>Attribute.0.Value</code>, the second attribute by the parameters <code>Attribute.1.Name</code> and <code>Attribute.1.Value</code>, and so on. </p> <p> Attributes are uniquely identified in an item by their name/value combination. For example, a single item can have the attributes <code>{ \"first_name\", \"first_value\" }</code> and <code>{ \"first_name\", second_value\" }</code>. However, it cannot have two attribute instances where both the <code>Attribute.X.Name</code> and <code>Attribute.X.Value</code> are the same. </p> <p> Optionally, the requestor can supply the <code>Replace</code> parameter for each individual attribute. Setting this value to <code>true</code> causes the new attribute value to replace the existing attribute value(s). For example, if an item has the attributes <code>{ 'a', '1' }</code>, <code>{ 'b', '2'}</code> and <code>{ 'b', '3' }</code> and the requestor calls <code>PutAttributes</code> using the attributes <code>{ 'b', '4' }</code> with the <code>Replace</code> parameter set to true, the final attributes of the item are changed to <code>{ 'a', '1' }</code> and <code>{ 'b', '4' }</code>, which replaces the previous values of the 'b' attribute with the new value. </p> <note> Using <code>PutAttributes</code> to replace attribute values that do not exist will not result in an error response. </note> <p> You cannot specify an empty string as an attribute name. </p> <p> Because Amazon SimpleDB makes multiple copies of client data and uses an eventual consistency update model, an immediate <a>GetAttributes</a> or <a>Select</a> operation (read) immediately after a <a>PutAttributes</a> or <a>DeleteAttributes</a> operation (write) might not return the updated data. </p> <p> The following limitations are enforced for this operation: <ul> <li>256 total attribute name-value pairs per item</li> <li>One billion attributes per domain</li> <li>10 GB of total user data storage per domain</li> </ul> </p>",
      responses: {
        '200': { description: 'Success' },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NoSuchDomainSchema) } },
        },
        '404': {
          description: 'AttributeDoesNotExist',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(AttributeDoesNotExistSchema) } },
        },
        '409': {
          description: 'NumberItemAttributesExceeded',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(NumberItemAttributesExceededSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('PutAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
