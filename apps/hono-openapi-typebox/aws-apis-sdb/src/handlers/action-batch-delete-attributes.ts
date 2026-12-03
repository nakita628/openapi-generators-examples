import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeletableItemSchema } from '../components'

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

export const actionBatchDeleteAttributesHandler = new Hono()
  .get(
    '/#Action=BatchDeleteAttributes',
    describeRoute({
      operationId: 'GET_BatchDeleteAttributes',
      description:
        "<p> Performs multiple DeleteAttributes operations in a single call, which reduces round trips and latencies. This enables Amazon SimpleDB to optimize requests, which generally yields better throughput. </p> <note> <p> If you specify BatchDeleteAttributes without attributes or values, all the attributes for the item are deleted. </p> <p> BatchDeleteAttributes is an idempotent operation; running it multiple times on the same item or attribute doesn't result in an error. </p> <p> The BatchDeleteAttributes operation succeeds or fails in its entirety. There are no partial deletes. You can execute multiple BatchDeleteAttributes operations and other operations in parallel. However, large numbers of concurrent BatchDeleteAttributes calls can result in Service Unavailable (503) responses. </p> <p> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. </p> <p> This operation does not support conditions using Expected.X.Name, Expected.X.Value, or Expected.X.Exists. </p> </note> <p> The following limitations are enforced for this operation: <ul> <li>1 MB request size</li> <li>25 item limit per BatchDeleteAttributes operation</li> </ul> </p>",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('BatchDeleteAttributes'),
          SignatureMethod: Type.String(),
          SignatureVersion: Type.String(),
          Timestamp: Type.String(),
          Version: Type.Literal('2009-04-15'),
          Signature: Type.String(),
          DomainName: Type.String(),
          Items: Type.Array(Type.Intersect([DeletableItemSchema, Type.Any()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchDeleteAttributes',
    describeRoute({
      operationId: 'POST_BatchDeleteAttributes',
      description:
        "<p> Performs multiple DeleteAttributes operations in a single call, which reduces round trips and latencies. This enables Amazon SimpleDB to optimize requests, which generally yields better throughput. </p> <note> <p> If you specify BatchDeleteAttributes without attributes or values, all the attributes for the item are deleted. </p> <p> BatchDeleteAttributes is an idempotent operation; running it multiple times on the same item or attribute doesn't result in an error. </p> <p> The BatchDeleteAttributes operation succeeds or fails in its entirety. There are no partial deletes. You can execute multiple BatchDeleteAttributes operations and other operations in parallel. However, large numbers of concurrent BatchDeleteAttributes calls can result in Service Unavailable (503) responses. </p> <p> This operation is vulnerable to exceeding the maximum URL size when making a REST request using the HTTP GET method. </p> <p> This operation does not support conditions using Expected.X.Name, Expected.X.Value, or Expected.X.Exists. </p> </note> <p> The following limitations are enforced for this operation: <ul> <li>1 MB request size</li> <li>25 item limit per BatchDeleteAttributes operation</li> </ul> </p>",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('BatchDeleteAttributes'),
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
