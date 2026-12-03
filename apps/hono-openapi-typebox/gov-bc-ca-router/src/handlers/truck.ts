import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const truckHandler = new Hono()
  .get(
    '/truck/directions.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points for a commercial vehicle',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
        },
      },
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points for a commercial vehicle',
      tags: ['directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/directions.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between given start and end points',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route',
        },
      },
      summary:
        'Get the directions, path, distance and travel time between a series of geographic points',
      tags: ['directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      responses: { '200': { description: 'Distance and time of the shortest or fastest route' } },
      summary:
        'Get distance and travel time between two geographic points for a commercial vehicle',
      tags: ['distance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest path between given start and end points.',
      responses: { '200': { description: 'Distance and time of the shortest or fastest route' } },
      summary: 'Get distance and travel time between two geographic points',
      tags: ['distance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints for a commercial vehicle. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary:
        'Get distance and travel time between each pair of geographic points for a commercial vehicle',
      tags: ['distance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('html')], { default: 'json' }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromPoints: Type.String(),
          toPoints: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
          maxPairs: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/distance/betweenPairs.:outputFormat',
    describeRoute({
      description:
        'Represents the distance and time of the shortest or fastest paths between all pairs of fromPoints and toPoints. The number of fromPoints times the number of toPoints should not exceed 100 or the request will time out.',
      responses: { '200': { description: 'A list of routes and their route distances/times.' } },
      summary: 'Get distance and travel time between each pair of geographic points',
      tags: ['distance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('html')], { default: 'json' }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromPoints: Type.String(),
          toPoints: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
          maxPairs: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalDirections.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and a series of end points which are reordered to minimize distance/time for a commercial vehicle.',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      tags: ['directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalDirections.:outputFormat',
    describeRoute({
      description:
        'Represents the turn-by-turn directions, geometry, distance, and time of the shortest path or fastest path between a start point and one or more end points which are reordered to minimize distance or time.',
      responses: {
        '200': {
          description:
            'turn-by-turn directions, geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the directions, optimal path, distance and travel time between a start point and one or more end points which are reordered to minimize total distance or time.',
      tags: ['directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize distance or time for a commercial vehicle.',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time',
        },
      },
      summary:
        'Get the optimal path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time for a commercial vehicle',
      tags: ['route'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/optimalRoute.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between a start point and a series of end points which are reordered to minimize total distance or time.',
      responses: {
        '200': {
          description:
            'Geometry, distance, and time of the shortest or fastest route. End points are reordered to minimize total distance or time.',
        },
      },
      summary:
        'Get the path, distance and travel time between a start point and a series of end points which are reordered to minimize total distance or time.',
      tags: ['route'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/truck/route.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points for a commercial vehicle.',
      responses: {
        '200': { description: 'Geometry, distance, and time of the shortest or fastest route' },
      },
      summary:
        'Get the path, distance and travel time between a series of geographic points for a commercial vehicle',
      tags: ['route'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/truck/route.:outputFormat',
    describeRoute({
      description:
        'Represents the geometry, distance, and time of the shortest or fastest path between given start and end points.',
      responses: {
        '200': { description: 'Geometry, distance, and time of the shortest or fastest route' },
      },
      summary: 'Get the path, distance and travel time between a series of geographic points',
      tags: ['route'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          outputFormat: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('kml'), Type.Literal('html')], {
              default: 'json',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          points: Type.String(),
          outputSRS: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(4269),
                Type.Literal(3005),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
          criteria: Type.Optional(
            Type.Union([Type.Literal('shortest'), Type.Literal('fastest')], {
              default: 'shortest',
            }),
          ),
          distanceUnit: Type.Optional(
            Type.Union([Type.Literal('km'), Type.Literal('mi')], { default: 'km' }),
          ),
          roundTrip: Type.Optional(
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
          departure: Type.Optional(Type.String({ format: 'date-time' })),
          correctSide: Type.Optional(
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
          truckRouteMultiplier: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '9' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partition: Type.Optional(Type.String({ default: '' })),
          disable: Type.Optional(Type.String({ default: 'sc,tf,ev,td' })),
          routeDescription: Type.Optional(Type.String({ default: 'Routing results' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
