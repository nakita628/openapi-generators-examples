import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WarninglistIdSchema,
  WarninglistsIdFilterSchema,
  WarninglistsNameFilterSchema,
  WarninglistListResponseResponse,
  WarninglistToggleEnabledResponseResponse,
  WarninglistResponseResponse,
  WarninglistMatchListResponseResponse,
  UpdateWarninglistsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const warninglistsHandler = new Hono()
  .get(
    '/warninglists',
    describeRoute({
      summary: 'Get a list of warninglists',
      operationId: 'getWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists',
    describeRoute({
      summary: 'Search warninglists',
      operationId: 'searchWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Search term to be used to match warninglists name, description or type.',
              }),
              Type.Null(),
            ]),
          ),
          enabled: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    describeRoute({
      summary: 'Enable/disable warninglists',
      operationId: 'toggleEnableWarninglist',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistToggleEnabledResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(WarninglistsIdFilterSchema),
          name: Type.Optional(WarninglistsNameFilterSchema),
          enabled: Type.Optional(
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
  .get(
    '/warninglists/view/:warninglistId',
    describeRoute({
      summary: 'Get warninglist by ID',
      operationId: 'getWarninglistById',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ warninglistId: WarninglistIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    describeRoute({
      summary: 'Check if a list of values matches any warninglists',
      operationId: 'checkValueWarninglistsMatches',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistMatchListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(Type.Array(Type.String({ examples: ['10.128.0.2'] })))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/update',
    describeRoute({
      summary: 'Update warninglists',
      operationId: 'updateWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': UpdateWarninglistsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
