import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceContentionFaultSchema,
  XmlStringSchema,
  ResourceInUseFaultSchema,
  TagKeySchema,
  TagValueSchema,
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

export const actionDeleteTagsHandler = new Hono()
  .get(
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'GET_DeleteTags',
      description: 'Deletes the specified tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceContentionFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceInUseFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceInUseFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Tags: Type.Array(
            Type.Object(
              {
                ResourceId: Type.Optional(
                  Type.Intersect([
                    XmlStringSchema,
                    Type.Any({ description: 'The name of the Auto Scaling group.' }),
                  ]),
                ),
                ResourceType: Type.Optional(
                  Type.Intersect([
                    XmlStringSchema,
                    Type.Any({
                      description:
                        'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                    }),
                  ]),
                ),
                Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
                Value: Type.Optional(
                  Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
                ),
                PropagateAtLaunch: Type.Optional(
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
                        'Determines whether the tag is added to new instances as they are launched in the group.',
                    }),
                  ]),
                ),
              },
              { description: 'Describes a tag for an Auto Scaling group.' },
            ),
          ),
          Action: Type.Literal('DeleteTags'),
          Version: Type.Literal('2011-01-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteTags',
    describeRoute({
      operationId: 'POST_DeleteTags',
      description: 'Deletes the specified tags.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceContentionFaultSchema)) },
          },
        },
        '481': {
          description: 'ResourceInUseFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ResourceInUseFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('DeleteTags'), Version: Type.Literal('2011-01-01') }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
