import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CalculateReachableRangePostDataParametersSchema,
  CalculateRoutePostDataParametersSchema,
  _403Response,
  _404Response,
  _405Response,
  _408Response,
  _414Response,
  _500Response,
  _502Response,
  _503Response,
  _504Response,
  _596Response,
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

export const routingHandler = new Hono()
  .get(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    describeRoute({
      description: 'Calculates a set of locations that can be reached from the origin point.',
      responses: {
        '200': {
          description:
            'OK: a range was calculated and the body of the response contains the polygon description and further data.',
        },
        '400': {
          description:
            'Bad request: one or more parameters were incorrectly specified or are mutually exclusive, or the origin point specified in the request is not near enough to a road.',
        },
        '403': _403Response,
        '404': _404Response,
        '405': _405Response,
        '408': _408Response,
        '414': _414Response,
        '500': _500Response,
        '502': _502Response,
        '503': _503Response,
        '504': _504Response,
        '596': _596Response,
      },
      summary: 'Reachable Range',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          origin: Type.String(),
          contentType: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json'), Type.Literal('jsonp')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fuelBudgetInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          energyBudgetInkWh: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeBudgetInSec: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(Type.String({ default: 'callback' })),
          report: Type.Optional(Type.Literal('effectiveSettings')),
          departAt: Type.Optional(Type.String({ default: 'now' })),
          arriveAt: Type.Optional(Type.String()),
          routeType: Type.Optional(
            Type.Union(
              [
                Type.Literal('fastest'),
                Type.Literal('shortest'),
                Type.Literal('eco'),
                Type.Literal('thrilling'),
              ],
              { default: 'fastest' },
            ),
          ),
          traffic: Type.Optional(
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
          avoid: Type.Optional(Type.String()),
          travelMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('taxi'),
                Type.Literal('bus'),
                Type.Literal('van'),
                Type.Literal('motorcycle'),
                Type.Literal('bicycle'),
                Type.Literal('pedestrian'),
              ],
              { default: 'car' },
            ),
          ),
          hilliness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          windingness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          vehicleMaxSpeed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleAxleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleLength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWidth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleHeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleCommercial: Type.Optional(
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
          vehicleLoadType: Type.Optional(Type.String()),
          constantSpeedConsumptionInLitersPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
          currentFuelInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          auxiliaryPowerInLitersPerHour: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          accelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          decelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uphillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          downhillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleEngineType: Type.Optional(
            Type.Union([Type.Literal('combustion'), Type.Literal('electric')], {
              default: 'combustion',
            }),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing/:versionNumber/calculateReachableRange/:origin/:contentType',
    describeRoute({
      description:
        'Calculates a set of locations that can be reached from the origin point. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
      responses: {
        '200': {
          description:
            'OK: a range was calculated and the body of the response contains the polygon description and further data.',
        },
        '400': {
          description:
            'Bad request: one or more parameters were incorrectly specified or are mutually exclusive, or the origin point specified in the request is not near enough to a road.',
        },
        '403': _403Response,
        '404': _404Response,
        '405': _405Response,
        '408': _408Response,
        '414': _414Response,
        '500': _500Response,
        '502': _502Response,
        '503': _503Response,
        '504': _504Response,
        '596': _596Response,
      },
      summary: 'Reachable Range',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          origin: Type.String(),
          contentType: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json'), Type.Literal('jsonp')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fuelBudgetInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          energyBudgetInkWh: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeBudgetInSec: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(Type.String({ default: 'callback' })),
          report: Type.Optional(Type.Literal('effectiveSettings')),
          departAt: Type.Optional(Type.String({ default: 'now' })),
          arriveAt: Type.Optional(Type.String()),
          routeType: Type.Optional(
            Type.Union(
              [
                Type.Literal('fastest'),
                Type.Literal('shortest'),
                Type.Literal('eco'),
                Type.Literal('thrilling'),
              ],
              { default: 'fastest' },
            ),
          ),
          traffic: Type.Optional(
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
          avoid: Type.Optional(Type.String()),
          travelMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('taxi'),
                Type.Literal('bus'),
                Type.Literal('van'),
                Type.Literal('motorcycle'),
                Type.Literal('bicycle'),
                Type.Literal('pedestrian'),
              ],
              { default: 'car' },
            ),
          ),
          hilliness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          windingness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          vehicleMaxSpeed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleAxleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleLength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWidth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleHeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleCommercial: Type.Optional(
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
          vehicleLoadType: Type.Optional(Type.String()),
          constantSpeedConsumptionInLitersPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
          currentFuelInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          auxiliaryPowerInLitersPerHour: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          accelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          decelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uphillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          downhillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleEngineType: Type.Optional(
            Type.Union([Type.Literal('combustion'), Type.Literal('electric')], {
              default: 'combustion',
            }),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CalculateReachableRangePostDataParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    describeRoute({
      description: 'Calculates a route between an origin and a destination.',
      responses: {
        '200': {
          description:
            'OK: a route was calculated and the body of the response contains the route description and any other requested data.',
        },
        '400': {
          description:
            'Bad request: one or more parameters were incorrectly specified, are mutually exclusive, the points in the request are not connected by the road network or the points in the request are not near enough to a road.',
        },
        '403': _403Response,
        '404': _404Response,
        '405': _405Response,
        '408': _408Response,
        '414': _414Response,
        '500': _500Response,
        '502': _502Response,
        '503': _503Response,
        '504': _504Response,
        '596': _596Response,
      },
      summary: 'Calculate Route',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          locations: Type.String(),
          contentType: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json'), Type.Literal('jsonp')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxAlternatives: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          alternativeType: Type.Optional(
            Type.Union([Type.Literal('anyRoute'), Type.Literal('betterRoute')], {
              default: 'anyRoute',
            }),
          ),
          minDeviationDistance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minDeviationTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          instructionsType: Type.Optional(
            Type.Union([Type.Literal('coded'), Type.Literal('text'), Type.Literal('tagged')]),
          ),
          language: Type.Optional(Type.String({ default: 'en-GB' })),
          computeBestOrder: Type.Optional(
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
          routeRepresentation: Type.Optional(
            Type.Union([Type.Literal('polyline'), Type.Literal('none')], { default: 'polyline' }),
          ),
          computeTravelTimeFor: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('all')], { default: 'none' }),
          ),
          vehicleHeading: Type.Optional(
            Codec(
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
                (value) => Number(value) <= 359,
                () => 'must be <= 359',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sectionType: Type.Optional(Type.String({ default: 'travelMode' })),
          callback: Type.Optional(Type.String({ default: 'callback' })),
          report: Type.Optional(Type.Literal('effectiveSettings')),
          departAt: Type.Optional(Type.String({ default: 'now' })),
          arriveAt: Type.Optional(Type.String()),
          routeType: Type.Optional(
            Type.Union(
              [
                Type.Literal('fastest'),
                Type.Literal('shortest'),
                Type.Literal('eco'),
                Type.Literal('thrilling'),
              ],
              { default: 'fastest' },
            ),
          ),
          traffic: Type.Optional(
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
          avoid: Type.Optional(Type.String()),
          travelMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('taxi'),
                Type.Literal('bus'),
                Type.Literal('van'),
                Type.Literal('motorcycle'),
                Type.Literal('bicycle'),
                Type.Literal('pedestrian'),
              ],
              { default: 'car' },
            ),
          ),
          hilliness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          windingness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          vehicleMaxSpeed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleAxleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleLength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWidth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleHeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleCommercial: Type.Optional(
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
          vehicleLoadType: Type.Optional(Type.String()),
          vehicleEngineType: Type.Optional(
            Type.Union([Type.Literal('combustion'), Type.Literal('electric')], {
              default: 'combustion',
            }),
          ),
          constantSpeedConsumptionInLitersPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
          currentFuelInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          auxiliaryPowerInLitersPerHour: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          accelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          decelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uphillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          downhillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/routing/:versionNumber/calculateRoute/:locations/:contentType',
    describeRoute({
      description:
        'Calculates a route between an origin and a destination. POST method handles additionally parameters: <em>supportingPoints</em>, <em>allowVignette</em>, <em>avoidVignette</em>, <em>avoidAreas</em>.',
      responses: {
        '200': {
          description:
            'OK: a route was calculated and the body of the response contains the route description and any other requested data.',
        },
        '400': {
          description:
            'Bad request: one or more parameters were incorrectly specified, are mutually exclusive, the points in the request are not connected by the road network or the points in the request are not near enough to a road.',
        },
        '403': _403Response,
        '404': _404Response,
        '405': _405Response,
        '408': _408Response,
        '414': _414Response,
        '500': _500Response,
        '502': _502Response,
        '503': _503Response,
        '504': _504Response,
        '596': _596Response,
      },
      summary: 'Calculate Route',
      tags: ['Routing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          locations: Type.String(),
          contentType: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json'), Type.Literal('jsonp')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxAlternatives: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5,
                () => 'must be <= 5',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          alternativeType: Type.Optional(
            Type.Union([Type.Literal('anyRoute'), Type.Literal('betterRoute')], {
              default: 'anyRoute',
            }),
          ),
          minDeviationDistance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          minDeviationTime: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          instructionsType: Type.Optional(
            Type.Union([Type.Literal('coded'), Type.Literal('text'), Type.Literal('tagged')]),
          ),
          language: Type.Optional(Type.String({ default: 'en-GB' })),
          computeBestOrder: Type.Optional(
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
          routeRepresentation: Type.Optional(
            Type.Union([Type.Literal('polyline'), Type.Literal('none')], { default: 'polyline' }),
          ),
          computeTravelTimeFor: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('all')], { default: 'none' }),
          ),
          vehicleHeading: Type.Optional(
            Codec(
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
                (value) => Number(value) <= 359,
                () => 'must be <= 359',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sectionType: Type.Optional(Type.String({ default: 'travelMode' })),
          callback: Type.Optional(Type.String({ default: 'callback' })),
          report: Type.Optional(Type.Literal('effectiveSettings')),
          departAt: Type.Optional(Type.String({ default: 'now' })),
          arriveAt: Type.Optional(Type.String()),
          routeType: Type.Optional(
            Type.Union(
              [
                Type.Literal('fastest'),
                Type.Literal('shortest'),
                Type.Literal('eco'),
                Type.Literal('thrilling'),
              ],
              { default: 'fastest' },
            ),
          ),
          traffic: Type.Optional(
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
          avoid: Type.Optional(Type.String()),
          travelMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('car'),
                Type.Literal('truck'),
                Type.Literal('taxi'),
                Type.Literal('bus'),
                Type.Literal('van'),
                Type.Literal('motorcycle'),
                Type.Literal('bicycle'),
                Type.Literal('pedestrian'),
              ],
              { default: 'car' },
            ),
          ),
          hilliness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          windingness: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
              default: 'normal',
            }),
          ),
          vehicleMaxSpeed: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleAxleWeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleLength: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleWidth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleHeight: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          vehicleCommercial: Type.Optional(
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
          vehicleLoadType: Type.Optional(Type.String()),
          vehicleEngineType: Type.Optional(
            Type.Union([Type.Literal('combustion'), Type.Literal('electric')], {
              default: 'combustion',
            }),
          ),
          constantSpeedConsumptionInLitersPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
          currentFuelInLiters: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          auxiliaryPowerInLitersPerHour: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fuelEnergyDensityInMJoulesPerLiter: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          accelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          decelerationEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          uphillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          downhillEfficiency: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          constantSpeedConsumptionInkWhPerHundredkm: Type.Optional(
            Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CalculateRoutePostDataParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
