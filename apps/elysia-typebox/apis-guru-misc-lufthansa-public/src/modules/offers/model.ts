import { t, type UnwrapSchema } from 'elysia'

export const OffersModel = {
  OffersLoungesByLocationGetParams: t.Object({ location: t.String() }),
  OffersLoungesByLocationGetQuery: t.Object({
    cabinClass: t.Optional(t.String()),
    tierCode: t.Optional(t.String()),
    lang: t.Optional(t.String()),
  }),
  OffersLoungesByLocationGetHeaders: t.Object({ accept: t.String() }),
  OffersLoungesByLocationGetResponse200: t.Object({}),
  OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetParams: t.Object({
    flightNumber: t.String(),
    origin: t.String(),
    destination: t.String(),
    date: t.String(),
    cabinClass: t.String(),
  }),
  OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetHeaders: t.Object({
    accept: t.String(),
  }),
  OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGetResponse200: t.Object({}),
} as const

export type OffersModel = { [k in keyof typeof OffersModel]: UnwrapSchema<(typeof OffersModel)[k]> }
