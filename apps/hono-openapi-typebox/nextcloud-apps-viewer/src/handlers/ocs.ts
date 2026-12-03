import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OCSMetaSchema } from '../components'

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

export const ocsHandler = new Hono().put(
  '/ocs/v2.php/apps/viewer/api/v1/config/:key',
  describeRoute({
    operationId: 'config-set-config',
    summary: "Set one of the user's viewer settings",
    tags: ['config'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Setting saved',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ocs: Type.Object({
                    meta: OCSMetaSchema,
                    data: Type.Object({
                      key: Type.String(),
                      value: Type.Union([Type.Integer(), Type.Boolean()]),
                    }),
                  }),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'Unknown setting, or a value it does not accept',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ocs: Type.Object({
                    meta: OCSMetaSchema,
                    data: Type.Object({ message: Type.String() }),
                  }),
                }),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'ocs-apirequest': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        value: Type.Union([Type.Integer(), Type.Boolean()], {
          description:
            'Its new value: a number for a setting with a range, true or false for a toggle',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
