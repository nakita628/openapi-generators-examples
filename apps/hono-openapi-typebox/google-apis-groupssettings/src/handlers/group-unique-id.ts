import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GroupsSchema } from '../components'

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

export const groupUniqueIdHandler = new Hono()
  .get(
    '/:groupUniqueId',
    describeRoute({
      description: 'Gets one resource by id.',
      operationId: 'groupsSettings.groups.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupUniqueId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('atom'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:groupUniqueId',
    describeRoute({
      description: 'Updates an existing resource.',
      operationId: 'groupsSettings.groups.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupUniqueId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('atom'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:groupUniqueId',
    describeRoute({
      description: 'Updates an existing resource. This method supports patch semantics.',
      operationId: 'groupsSettings.groups.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupsSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.groups.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.groups.settings'],
        },
      ],
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupUniqueId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Union([Type.Literal('atom'), Type.Literal('json')])),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
