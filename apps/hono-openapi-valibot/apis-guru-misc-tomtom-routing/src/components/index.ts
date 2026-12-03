import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CalculateReachableRangePostDataParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowVignette: v.array(v.string()),
        avoidAreas: v.partial(
          v.object({
            rectangles: v.array(
              v.partial(
                v.object({
                  northEastCorner: v.partial(
                    v.object({ latitude: v.string(), longitude: v.string() }),
                  ),
                  southWestCorner: v.partial(
                    v.object({ latitude: v.string(), longitude: v.string() }),
                  ),
                }),
              ),
            ),
          }),
        ),
        avoidVignette: v.array(v.string()),
      }),
    ),
    v.metadata({
      examples: [
        {
          avoidAreas: {
            rectangles: [
              {
                northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
                southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
              },
            ],
          },
          avoidVignette: ['AUS', 'CHE'],
          supportingPoints: [
            { latitude: 52.5093, longitude: 13.42936 },
            { latitude: 52.50844, longitude: 13.42859 },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'calculateReachableRangePostDataParameters' }),
)

export type CalculateReachableRangePostDataParameters = v.InferOutput<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowVignette: v.array(v.string()),
        avoidAreas: v.partial(
          v.object({
            rectangles: v.array(
              v.partial(
                v.object({
                  northEastCorner: v.partial(
                    v.object({ latitude: v.string(), longitude: v.string() }),
                  ),
                  southWestCorner: v.partial(
                    v.object({ latitude: v.string(), longitude: v.string() }),
                  ),
                }),
              ),
            ),
          }),
        ),
        avoidVignette: v.array(v.string()),
        supportingPoints: v.array(
          v.partial(v.object({ latitude: v.string(), longitude: v.string() })),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          avoidAreas: {
            rectangles: [
              {
                northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
                southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
              },
            ],
          },
          avoidVignette: ['AUS', 'CHE'],
          supportingPoints: [
            { latitude: 52.5093, longitude: 13.42936 },
            { latitude: 52.50844, longitude: 13.42859 },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'calculateRoutePostDataParameters' }),
)

export type CalculateRoutePostDataParameters = v.InferOutput<
  typeof CalculateRoutePostDataParametersSchema
>

export const AccelerationEfficiencyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const AlternativeTypeParamsSchema = resolver(
  v.optional(v.picklist(['anyRoute', 'betterRoute']), 'anyRoute'),
)
export const ArriveAtParamsSchema = resolver(v.string())
export const AuxiliaryPowerInLitersPerHourParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const AuxiliaryPowerInkWParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const AvoidParamsSchema = resolver(v.string())
export const AvoidInCalculateReachableRangeParamsSchema = resolver(v.string())
export const CallbackParamsSchema = resolver(v.optional(v.string(), 'callback'))
export const ComputeBestOrderParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ComputeTravelTimeForParamsSchema = resolver(
  v.optional(v.picklist(['none', 'all']), 'none'),
)
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)),
)
export const ContentTypeParamsSchema = resolver(
  v.optional(v.picklist(['xml', 'json', 'jsonp']), 'xml'),
)
export const CurrentChargeInkWhParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
)
export const CurrentFuelInLitersParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const DecelerationEfficiencyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const DepartAtParamsSchema = resolver(v.optional(v.string(), 'now'))
export const DownhillEfficiencyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const EnergyBudgetInkWhParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
)
export const FuelBudgetInLitersParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const HillinessParamsSchema = resolver(
  v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
)
export const InstructionsTypeParamsSchema = resolver(v.picklist(['coded', 'text', 'tagged']))
export const LanguageParamsSchema = resolver(v.optional(v.string(), 'en-GB'))
export const LocationsParamsSchema = resolver(v.string())
export const MaxAlternativesParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(5),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const MaxChargeInkWhParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const MinDeviationDistanceParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const MinDeviationTimeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const OriginParamsSchema = resolver(v.string())
export const ReportParamsSchema = resolver(v.literal('effectiveSettings'))
export const RouteRepresentationParamsSchema = resolver(
  v.optional(v.picklist(['polyline', 'none']), 'polyline'),
)
export const RouteTypeParamsSchema = resolver(
  v.optional(v.picklist(['fastest', 'shortest', 'eco', 'thrilling']), 'fastest'),
)
export const SectionTypeParamsSchema = resolver(v.optional(v.string(), 'travelMode'))
export const TimeBudgetInSecParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
  ),
)
export const TrafficParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const TravelModeParamsSchema = resolver(
  v.optional(
    v.picklist(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian']),
    'car',
  ),
)
export const UphillEfficiencyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const VehicleAxleWeightParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VehicleCommercialParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const VehicleEngineTypeParamsSchema = resolver(
  v.optional(v.picklist(['combustion', 'electric']), 'combustion'),
)
export const VehicleHeadingParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0, maximum: 359 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
    v.maxValue(359),
  ),
)
export const VehicleHeightParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VehicleLengthParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VehicleLoadTypeParamsSchema = resolver(v.string())
export const VehicleMaxSpeedParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VehicleWeightParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VehicleWidthParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const VersionNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', enum: [1] }),
    v.transform((input) => Number(input)),
    v.literal(1),
  ),
)
export const WindingnessParamsSchema = resolver(
  v.optional(v.picklist(['low', 'normal', 'high']), 'normal'),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const _403Response = {
  description:
    'Permission, capacity, or authentication issues:\n  - Forbidden\n  - Not authorized\n  - Account inactive\n  - Account over queries per second limit\n  - Account over rate limit\n  - Rate limit exceeded',
}
export const _404Response = {
  description:
    'Not Found: the requested resource could not be found, but it may be available again in the future.',
}
export const _405Response = {
  description: 'Method Not Allowed: the client used a HTTP method other than GET or POST.',
}
export const _408Response = { description: 'Request timeout.' }
export const _414Response = { description: 'Requested uri is too long.' }
export const _500Response = {
  description: 'An error occurred while processing the request. Please try again later.',
}
export const _502Response = { description: 'Internal network connectivity issue.' }
export const _503Response = { description: 'Service currently unavailable.' }
export const _504Response = {
  description:
    'Internal network connectivity issue or a request that has taken too long to complete.',
}
export const _596Response = { description: 'Service not found.' }
