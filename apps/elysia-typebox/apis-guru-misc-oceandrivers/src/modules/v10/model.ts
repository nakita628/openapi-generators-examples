import { t, type UnwrapSchema } from 'elysia'

export const V10Model = {
  compareStationParams: t.Object({ stationName: t.String({ default: 'cnarenal' }) }),
  getAemetStationParams: t.Object({
    stationName: t.String({ default: 'aeropuertopalma' }),
    period: t.String({ default: 'lastdata' }),
  }),
  getEasywindParams: t.Object({ easywindId: t.String({ default: 'EW013' }) }),
  getEasywindQuery: t.Object({ period: t.String({ default: 'latestdata' }) }),
  getEventStationsParams: t.Object({ eventId: t.String({ default: 'trofeoprincesasofia' }) }),
  getForecastPointsParams: t.Object({
    yatchclubid: t.String({ default: 'cnarenal' }),
    language: t.String(),
  }),
  getForecastTimeSeriesParams: t.Object({
    latitude: t.Number({ format: 'float', default: 39.49 }),
    longitude: t.Number({ format: 'float', default: 2.74 }),
  }),
  getForecastTimeSeriesQuery: t.Object({
    inittime: t.Optional(t.String()),
    endtime: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hours: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    weather: t.String(),
    wave: t.Optional(t.String()),
    entryid: t.Optional(t.String()),
  }),
  getForecastTimeSeriesWrfParams: t.Object({
    latitude: t.Number({ format: 'float', default: 39.49 }),
    longitude: t.Number({ format: 'float', default: 2.74 }),
  }),
  getForecastTimeSeriesWrfQuery: t.Object({
    inittime: t.Optional(t.String()),
    endtime: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hours: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    weather: t.String(),
    wave: t.Optional(t.String()),
    entryid: t.Optional(t.String()),
  }),
  getSocibWeatherStationParams: t.Object({
    stationName: t.String({ default: 'boyaenderrocat' }),
    period: t.String({ default: 'lastdata' }),
  }),
  getWeatherDisplayParams: t.Object({ stationName: t.String({ default: 'cnarenal' }) }),
  getWeatherDisplayQuery: t.Object({ period: t.String({ default: 'latestdata' }) }),
} as const

export type V10Model = { [k in keyof typeof V10Model]: UnwrapSchema<(typeof V10Model)[k]> }
