import { t, type UnwrapSchema } from 'elysia'

export const OperationsModel = {
  OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetParams: t.Object({
    airportCode: t.String(),
    fromDateTime: t.String(),
  }),
  OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetHeaders: t.Object({
    accept: t.String(),
  }),
  OperationsFlightstatusArrivalsByAirportCodeAndFromDateTimeGetResponse200: t.Object({}),
  OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetParams: t.Object({
    airportCode: t.String(),
    fromDateTime: t.String(),
  }),
  OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetHeaders: t.Object({
    accept: t.String(),
  }),
  OperationsFlightstatusDeparturesByAirportCodeAndFromDateTimeGetResponse200: t.Object({}),
  OperationsFlightstatusRouteDateByOriginAndDestinationGetParams: t.Object({
    origin: t.String(),
    destination: t.String(),
    date: t.String(),
  }),
  OperationsFlightstatusRouteDateByOriginAndDestinationGetQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  OperationsFlightstatusRouteDateByOriginAndDestinationGetHeaders: t.Object({ accept: t.String() }),
  OperationsFlightstatusRouteDateByOriginAndDestinationGetResponse200: t.Object({}),
  OperationsFlightstatusByFlightNumberAndDateGetParams: t.Object({
    flightNumber: t.String(),
    date: t.String(),
  }),
  OperationsFlightstatusByFlightNumberAndDateGetQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  OperationsFlightstatusByFlightNumberAndDateGetHeaders: t.Object({ accept: t.String() }),
  OperationsFlightstatusByFlightNumberAndDateGetResponse200: t.Object({}),
  OperationsSchedulesFromDateTimeByOriginAndDestinationGetParams: t.Object({
    origin: t.String(),
    destination: t.String(),
    fromDateTime: t.String(),
  }),
  OperationsSchedulesFromDateTimeByOriginAndDestinationGetQuery: t.Object({
    directFlights: t.Optional(t.Boolean()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  OperationsSchedulesFromDateTimeByOriginAndDestinationGetHeaders: t.Object({ accept: t.String() }),
  OperationsSchedulesFromDateTimeByOriginAndDestinationGetResponse200: t.Object({}),
} as const

export type OperationsModel = {
  [k in keyof typeof OperationsModel]: UnwrapSchema<(typeof OperationsModel)[k]>
}
