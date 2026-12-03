import { t } from 'elysia'
import {
  ATSUIdentifierSchema,
  AlertCertaintySchema,
  AlertSeveritySchema,
  AlertUrgencySchema,
  AreaCodeSchema,
  DateSchema,
  GridpointForecastUnitsSchema,
  MarineRegionCodeSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  NWSForecastOfficeIdSchema,
  NWSOfficeIdSchema,
  NWSZoneIDSchema,
  PointStringSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from './schemas'

export const AlertAreaParamsSchema = t.Array(AreaCodeSchema)

export const AlertCertaintyParamsSchema = t.Array(AlertCertaintySchema)

export const AlertCodeParamsSchema = t.Array(t.String({ pattern: '^\\w{3}$' }))

export const AlertEventNameParamsSchema = t.Array(t.String({ pattern: '^[A-Za-z0-9 ]+$' }))

export const AlertMessageTypeParamsSchema = t.Array(
  t.UnionEnum(['alert', 'update', 'cancel'], { default: undefined }),
)

export const AlertPointParamsSchema = PointStringSchema

export const AlertRegionParamsSchema = t.Array(MarineRegionCodeSchema)

export const AlertRegionTypeParamsSchema = t.UnionEnum(['land', 'marine'], { default: undefined })

export const AlertSeverityParamsSchema = t.Array(AlertSeveritySchema)

export const AlertStatusParamsSchema = t.Array(
  t.UnionEnum(['actual', 'exercise', 'system', 'test', 'draft'], { default: undefined }),
)

export const AlertUrgencyParamsSchema = t.Array(AlertUrgencySchema)

export const AlertZoneParamsSchema = t.Array(NWSZoneIDSchema)

export const ATSUIdentifierParamsSchema = ATSUIdentifierSchema

export const CallSignParamsSchema = t.String()

export const DateParamsSchema = DateSchema

export const GridpointForecastFeatureFlagsParamsSchema = t.Array(
  t.UnionEnum(['forecast_temperature_qv', 'forecast_wind_speed_qv'], { default: undefined }),
)

export const GridpointForecastUnitsParamsSchema = GridpointForecastUnitsSchema

export const GridpointWFOParamsSchema = NWSForecastOfficeIdSchema

export const GridpointXParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const GridpointYParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const LatitudeParamsSchema = t.Number({ minimum: -90, maximum: 90, multipleOf: 0.0001 })

export const LongitudeParamsSchema = t.Number({ minimum: -180, maximum: 180, multipleOf: 0.0001 })

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 500, default: 500 })

export const NWSCenterWeatherServiceUnitIdParamsSchema = NWSCenterWeatherServiceUnitIdSchema

export const NWSOfficeIdParamsSchema = NWSOfficeIdSchema

export const NWSZoneIdParamsSchema = NWSZoneIDSchema

export const ObservationStationIdParamsSchema = t.String()

export const PaginationCursorParamsSchema = t.String()

export const QueryDateParamsSchema = DateSchema

export const QueryStartTimeParamsSchema = t.Date()

export const QueryEndTimeParamsSchema = t.Date()

export const SigmetSequenceNumberParamsSchema = SigmetSequenceNumberSchema

export const TimeParamsSchema = TimeSchema
