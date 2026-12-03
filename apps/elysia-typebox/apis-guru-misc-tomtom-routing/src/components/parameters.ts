import { t } from 'elysia'

export const AccelerationEfficiencyParamsSchema = t.Number({ format: 'float' })

export const AlternativeTypeParamsSchema = t.UnionEnum(['anyRoute', 'betterRoute'], {
  default: 'anyRoute',
})

export const ArriveAtParamsSchema = t.String()

export const AuxiliaryPowerInLitersPerHourParamsSchema = t.Number({ format: 'float' })

export const AuxiliaryPowerInkWParamsSchema = t.Number({ format: 'float' })

export const AvoidParamsSchema = t.String()

export const AvoidInCalculateReachableRangeParamsSchema = t.String()

export const CallbackParamsSchema = t.String({ default: 'callback' })

export const ComputeBestOrderParamsSchema = t.Boolean({ default: false })

export const ComputeTravelTimeForParamsSchema = t.UnionEnum(['none', 'all'], { default: 'none' })

export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = t.String({
  pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$',
})

export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = t.String({
  pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$',
})

export const ContentTypeParamsSchema = t.UnionEnum(['xml', 'json', 'jsonp'], { default: 'xml' })

export const CurrentChargeInkWhParamsSchema = t.Number({ format: 'float', minimum: 0 })

export const CurrentFuelInLitersParamsSchema = t.Number({ format: 'float' })

export const DecelerationEfficiencyParamsSchema = t.Number({ format: 'float' })

export const DepartAtParamsSchema = t.String({ default: 'now' })

export const DownhillEfficiencyParamsSchema = t.Number({ format: 'float' })

export const EnergyBudgetInkWhParamsSchema = t.Number({ format: 'float', minimum: 0 })

export const FuelBudgetInLitersParamsSchema = t.Number({ format: 'float', minimum: 0 })

export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = t.Number({ format: 'float' })

export const HillinessParamsSchema = t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })

export const InstructionsTypeParamsSchema = t.UnionEnum(['coded', 'text', 'tagged'], {
  default: undefined,
})

export const LanguageParamsSchema = t.String({ default: 'en-GB' })

export const LocationsParamsSchema = t.String()

export const MaxAlternativesParamsSchema = t.Integer({ minimum: 0, maximum: 5, default: 0 })

export const MaxChargeInkWhParamsSchema = t.Number({ format: 'float' })

export const MinDeviationDistanceParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const MinDeviationTimeParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const OriginParamsSchema = t.String()

export const ReportParamsSchema = t.Literal('effectiveSettings')

export const RouteRepresentationParamsSchema = t.UnionEnum(['polyline', 'none'], {
  default: 'polyline',
})

export const RouteTypeParamsSchema = t.UnionEnum(['fastest', 'shortest', 'eco', 'thrilling'], {
  default: 'fastest',
})

export const SectionTypeParamsSchema = t.String({ default: 'travelMode' })

export const TimeBudgetInSecParamsSchema = t.Number({ format: 'float', minimum: 0 })

export const TrafficParamsSchema = t.Boolean({ default: true })

export const TravelModeParamsSchema = t.UnionEnum(
  ['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'],
  { default: 'car' },
)

export const UphillEfficiencyParamsSchema = t.Number({ format: 'float' })

export const VehicleAxleWeightParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const VehicleCommercialParamsSchema = t.Boolean({ default: false })

export const VehicleEngineTypeParamsSchema = t.UnionEnum(['combustion', 'electric'], {
  default: 'combustion',
})

export const VehicleHeadingParamsSchema = t.Integer({ minimum: 0, maximum: 359 })

export const VehicleHeightParamsSchema = t.Number({ format: 'float', default: 0 })

export const VehicleLengthParamsSchema = t.Number({ format: 'float', default: 0 })

export const VehicleLoadTypeParamsSchema = t.String()

export const VehicleMaxSpeedParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const VehicleWeightParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const VehicleWidthParamsSchema = t.Number({ format: 'float', default: 0 })

export const VersionNumberParamsSchema = t.Literal(1)

export const WindingnessParamsSchema = t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })
