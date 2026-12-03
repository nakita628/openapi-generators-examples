import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GHErrorSchema,
  InfoResponseSchema,
  RouteRequestSchema,
  RouteResponseSchema,
  VehicleProfileIdSchema,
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

export const routeHandler = new Hono()
  .get(
    '/route',
    describeRoute({
      description:
        'The GET request is the most simple one: just specify the parameter in the URL and you are done.\nCan be tried directly in every browser.\n',
      operationId: 'getRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteResponseSchema)) },
          },
          description: 'Routing Result',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description:
            'Your request is not valid. For example, you specified too few or too many points.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Authentication necessary',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'API limit reached.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Internal server error. We get notified automatically and fix this asap.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '501': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Only a special list of vehicles is supported.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'GET Route Endpoint',
      tags: ['Routing API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          point: Type.Array(Type.String()),
          point_hint: Type.Optional(Type.Array(Type.String())),
          snap_prevention: Type.Optional(Type.Array(Type.String())),
          vehicle: Type.Optional(VehicleProfileIdSchema),
          curbside: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
            ),
          ),
          turn_costs: Type.Optional(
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
          locale: Type.Optional(Type.String({ default: 'en' })),
          elevation: Type.Optional(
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
          details: Type.Optional(Type.Array(Type.String())),
          optimize: Type.Optional(Type.String({ default: 'false' })),
          instructions: Type.Optional(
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
          calc_points: Type.Optional(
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
          debug: Type.Optional(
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
          points_encoded: Type.Optional(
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
          'ch.disable': Type.Optional(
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
          weighting: Type.Optional(Type.String({ default: 'fastest' })),
          heading: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          heading_penalty: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '120' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pass_through: Type.Optional(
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
          block_area: Type.Optional(Type.String()),
          avoid: Type.Optional(Type.String()),
          algorithm: Type.Optional(
            Type.Union([Type.Literal('round_trip'), Type.Literal('alternative_route')]),
          ),
          'round_trip.distance': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'round_trip.seed': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alternative_route.max_paths': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alternative_route.max_weight_factor': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1.4',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'alternative_route.max_share_factor': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0.6',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route',
    describeRoute({
      description:
        'Please see the [GET endpoint](#operation/getRoute) for a simpler method on how to get started.\nIf you are familiar with POST requests and JSON then do not hesitate to continue here.\n\nEspecially when you use many locations you should get familiar with this POST endpoint as the GET endpoint\nhas an URL length limitation. Additionally the request of this POST endpoint can be compressed and can slightly\nspeed up the request.\n\nTo do a request you send JSON data. Both request scenarios GET and POST are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `point_hints` and `snap_preventions`.\n\n**Please note that in opposite to the GET endpoint, points are specified in the order of `longitude, latitude`**.\n\nFor example `point=10,11&point=20,22` will be converted to the `points` array (plural):\n```json\n{ "points": [[11,10], [22,20]] }\n```\nNote again that also the order changes from `[latitude,longitude]` to `[longitude,latitude]`\nsimilar to [GeoJson](http://geojson.org/geojson-spec.html#examples).\n\nExample:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/route?key=[YOUR_KEY]" -d \'{"elevation":false,"points":[[-0.087891,51.534377],[-0.090637,51.467697]],"vehicle":"car"}\'\n```\n',
      operationId: 'postRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RouteResponseSchema)) },
          },
          description: 'Routing Result',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description:
            'Your request is not valid. For example, you specified too few or too many points.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Authentication necessary',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'API limit reached.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Internal server error. We get notified automatically and fix this asap.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        '501': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Only a special list of vehicles is supported.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'POST Route Endpoint',
      tags: ['Routing API'],
    }),
    validator('json', toStandardSchemaV1(RouteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route/info',
    describeRoute({
      description:
        'Use this to find out details about the supported vehicle profiles and features, or if you just need to ping the server.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InfoResponseSchema)) },
          },
          description: 'Coverage Information',
        },
      },
      summary: 'Coverage information',
      tags: ['Routing API'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
