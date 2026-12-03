import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NoSuchDomainSchema, StringSchema, GetAttributesResultSchema } from '../components'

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

export const actionGetAttributesHandler = new Hono()
  .get(
    '/#Action=GetAttributes',
    describeRoute({
      operationId: 'GET_GetAttributes',
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetAttributesResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchDomainSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('GetAttributes'),
          SignatureMethod: Type.String(),
          SignatureVersion: Type.String(),
          Timestamp: Type.String(),
          Version: Type.Literal('2009-04-15'),
          Signature: Type.String(),
          DomainName: Type.String(),
          ItemName: Type.String(),
          AttributeNames: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          ConsistentRead: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=GetAttributes',
    describeRoute({
      operationId: 'POST_GetAttributes',
      description:
        '<p> Returns all of the attributes associated with the specified item. Optionally, the attributes returned can be limited to one or more attributes by specifying an attribute name parameter. </p> <p> If the item does not exist on the replica that was accessed for this operation, an empty set is returned. The system does not return an error as it cannot guarantee the item does not exist on other replicas. </p> <note> If GetAttributes is called without being passed any attribute names, all the attributes for the item are returned. </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(GetAttributesResultSchema)) },
          },
        },
        '400': {
          description: 'NoSuchDomain',
          'x-aws-exception': true,
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoSuchDomainSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          AWSAccessKeyId: Type.String(),
          Action: Type.Literal('GetAttributes'),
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
