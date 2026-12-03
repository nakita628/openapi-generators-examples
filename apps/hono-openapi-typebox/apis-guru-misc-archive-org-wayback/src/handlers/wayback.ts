import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AvailabilityRequestsSchema, ErrorSchema, AvailabilityResultsResponse } from '../components'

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

export const waybackHandler = new Hono()
  .get(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String(),
          timestamp: Type.Optional(Type.String()),
          callback: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '5',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          closest: Type.Optional(
            Type.Union([Type.Literal('either'), Type.Literal('before'), Type.Literal('after')], {
              default: 'either',
            }),
          ),
          status_code: Type.Optional(
            Type.Union([
              Type.Literal(200),
              Type.Literal(201),
              Type.Literal(202),
              Type.Literal(203),
              Type.Literal(204),
              Type.Literal(205),
              Type.Literal(206),
              Type.Literal(300),
              Type.Literal(301),
              Type.Literal(302),
              Type.Literal(303),
              Type.Literal(304),
              Type.Literal(305),
              Type.Literal(306),
              Type.Literal(307),
              Type.Literal(308),
              Type.Literal(400),
              Type.Literal(401),
              Type.Literal(402),
              Type.Literal(403),
              Type.Literal(404),
              Type.Literal(405),
              Type.Literal(406),
              Type.Literal(407),
              Type.Literal(408),
              Type.Literal(409),
              Type.Literal(410),
              Type.Literal(411),
              Type.Literal(412),
              Type.Literal(413),
              Type.Literal(414),
              Type.Literal(415),
              Type.Literal(416),
              Type.Literal(417),
              Type.Literal(418),
              Type.Literal(421),
              Type.Literal(426),
              Type.Literal(428),
              Type.Literal(429),
              Type.Literal(431),
              Type.Literal(500),
              Type.Literal(501),
              Type.Literal(502),
              Type.Literal(503),
              Type.Literal(504),
              Type.Literal(505),
              Type.Literal(506),
              Type.Literal(507),
              Type.Literal(511),
            ]),
          ),
          tag: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wayback/v1/available',
    describeRoute({
      responses: {
        '200': AvailabilityResultsResponse,
        default: {
          content: {
            'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String(),
          timestamp: Type.Optional(Type.String()),
          callback: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '5',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          closest: Type.Optional(
            Type.Union([Type.Literal('either'), Type.Literal('before'), Type.Literal('after')], {
              default: 'either',
            }),
          ),
          status_code: Type.Optional(
            Type.Union([
              Type.Literal(200),
              Type.Literal(201),
              Type.Literal(202),
              Type.Literal(203),
              Type.Literal(204),
              Type.Literal(205),
              Type.Literal(206),
              Type.Literal(300),
              Type.Literal(301),
              Type.Literal(302),
              Type.Literal(303),
              Type.Literal(304),
              Type.Literal(305),
              Type.Literal(306),
              Type.Literal(307),
              Type.Literal(308),
              Type.Literal(400),
              Type.Literal(401),
              Type.Literal(402),
              Type.Literal(403),
              Type.Literal(404),
              Type.Literal(405),
              Type.Literal(406),
              Type.Literal(407),
              Type.Literal(408),
              Type.Literal(409),
              Type.Literal(410),
              Type.Literal(411),
              Type.Literal(412),
              Type.Literal(413),
              Type.Literal(414),
              Type.Literal(415),
              Type.Literal(416),
              Type.Literal(417),
              Type.Literal(418),
              Type.Literal(421),
              Type.Literal(426),
              Type.Literal(428),
              Type.Literal(429),
              Type.Literal(431),
              Type.Literal(500),
              Type.Literal(501),
              Type.Literal(502),
              Type.Literal(503),
              Type.Literal(504),
              Type.Literal(505),
              Type.Literal(506),
              Type.Literal(507),
              Type.Literal(511),
            ]),
          ),
          tag: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AvailabilityRequestsSchema)),
    validator('form', toStandardSchemaV1(AvailabilityRequestsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
