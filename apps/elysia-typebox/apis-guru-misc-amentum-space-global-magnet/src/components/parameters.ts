import { t } from 'elysia'

export const AltitudeParamsSchema = t.Number({ example: 10 })

export const LatitudeParamsSchema = t.Number({ example: 80 })

export const LongitudeParamsSchema = t.Number({ example: 100 })

export const YearParamsSchema = t.Number({ example: 2020.5 })
