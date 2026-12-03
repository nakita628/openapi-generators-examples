import { t } from 'elysia'

export const APParamsSchema = t.Number({ example: 30 })

export const AltitudeParamsSchema = t.Number({ example: 300 })

export const DayParamsSchema = t.Integer({ maximum: 9007199254740991, example: 23 })

export const F107ParamsSchema = t.Number({ example: 120 })

export const F107AParamsSchema = t.Number({ example: 120 })

export const GeodeticLatitudeParamsSchema = t.Number({ example: 42 })

export const GeodeticLongitudeParamsSchema = t.Number({ example: 42 })

export const HourParamsSchema = t.Integer({ maximum: 9007199254740991, example: 15 })

export const LatitudeParamsSchema = t.Number({ example: 42 })

export const LongitudeParamsSchema = t.Number({ example: 42 })

export const MinuteParamsSchema = t.Integer({ maximum: 9007199254740991, example: 10 })

export const MonthParamsSchema = t.Integer({ maximum: 9007199254740991, example: 5 })

export const UTCParamsSchema = t.Number({ example: 2 })

export const YearParamsSchema = t.Integer({ maximum: 9007199254740991, example: 2020 })
