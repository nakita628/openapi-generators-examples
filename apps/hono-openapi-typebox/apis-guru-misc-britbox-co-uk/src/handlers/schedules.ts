import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ItemScheduleListSchema, ServiceErrorSchema } from '../components'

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

export const schedulesHandler = new Hono().get(
  '/schedules',
  describeRoute({
    description:
      "Returns schedules for a defined set of channels over a requested period.\n\nSchedules are requested in hour blocks and returned grouped by the channel\nthey belong to.\n\nFor example, to load 12 hours of schedules for channels `4343` and `5234`,\non 21/2/2017 starting from 08:00.\n\n```\nchannels=4343,5234\ndate=2017-02-21\nhour=8\nduration=12\n```\n\nPlease remember that `date` and `hour` combined represent a normal datetime, \nso they should be converted to UTC on the client - this will help to avoid \nissues with EPG schedules near midnight.\n\nIf a channel id is passed which doesn't exist then this endpoint will\nreturn an empty schedule list for it. If instead we returned 404,\nthis would invalidate all other channel schedules in the same request\nwhich would be unfriendly for clients presenting these channel schedules.\n",
    operationId: 'getSchedules',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(ItemScheduleListSchema))),
          },
        },
        description:
          'An array of schedule lists for each channel requested.\n\nThe order of the channels will match the order of channel ids passed during the request.\n',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad request.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Not found.',
      },
      '415': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal server error.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Service error.',
      },
    },
    tags: ['content'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        channels: Type.Array(Type.String()),
        date: Type.String({ format: 'date' }),
        hour: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 23,
            () => 'must be <= 23',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        duration: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -24,
              () => 'must be >= -24',
            ),
            (value) => Number(value) <= 24,
            () => 'must be <= 24',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        intersect: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        device: Type.Optional(Type.String({ default: 'web_browser' })),
        sub: Type.Optional(Type.String()),
        segments: Type.Optional(Type.Array(Type.String())),
        ff: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('all'),
              Type.Literal('idp'),
              Type.Literal('ldp'),
              Type.Literal('hb'),
              Type.Literal('rpt'),
              Type.Literal('cas'),
              Type.Literal('lrl'),
              Type.Literal('cd'),
            ]),
          ),
        ),
        lang: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
