import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BelegSchema,
  BelegeSchema,
  MonatsbelegSchema,
  PostenSchema,
  RabattSchema,
  RegistrierkasseSchema,
  ZahlungSchema,
} from '../components'

const t = initTRPC.create()

export const registrierkassenRouter = t.router({
  getRegistrierkassenRegistrierkasseUuid: t.procedure
    .input(type({ registrierkasseUuid: 'string' }))
    .output(RegistrierkasseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrierkassenRegistrierkasseUuidAbschluss: t.procedure
    .input(
      type({
        registrierkasseUuid: 'string',
        'Abschluss-Beginn-Datum-Uhrzeit': 'string',
        'Abschluss-Ende-Datum-Uhrzeit': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelege: t.procedure
    .input(
      type({
        registrierkasseUuid: 'string',
        format: "'export' | 'beleg' | 'uuidlist'",
        'order?': "'asc' | 'desc'",
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'before?': 'string',
        'after?': 'string',
        'gte?': 'number.integer',
        'lte?': 'number.integer',
      }),
    )
    .output(BelegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(type({ registrierkasseUuid: 'string', belegUuid: 'string' }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistrierkassenRegistrierkasseUuidBelegeBelegUuid: t.procedure
    .input(
      type({
        registrierkasseUuid: 'string',
        belegUuid: 'string',
        'Externer-Beleg-Belegkreis?': 'string',
        'Externer-Beleg-Bezeichnung?': 'string',
        'Externer-Beleg-Referenz?': 'string',
        'Kunde?': 'string',
        'Notizen?': 'string[]',
        'Posten?': type(PostenSchema).array(),
        'Rabatte?': type(RabattSchema).array(),
        'Storno?': type('boolean').describe('Storno?'),
        'Storno-Beleg-UUID?': type('string.uuid').describe(
          'The `Beleg-UUID` property of the `Beleg` to be cancelled',
        ),
        'Storno-Text?': 'string',
        'Training?': type('boolean').describe('Training?'),
        'Unternehmen-Adresse1?': 'string',
        'Unternehmen-Adresse2?': 'string',
        'Unternehmen-Fusszeile?': 'string',
        'Unternehmen-ID?': 'string',
        'Unternehmen-ID-Typ?': "'steuernummer' | 'uid' | 'gln'",
        'Unternehmen-Kopfzeile?': 'string',
        'Unternehmen-Name?': 'string',
        'Unternehmen-Ort?': 'string',
        'Unternehmen-PLZ?': 'string',
        'Zahlungen?': type(ZahlungSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidDep: t.procedure
    .input(type({ registrierkasseUuid: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrierkassenRegistrierkasseUuidMonatsbelege: t.procedure
    .input(
      type({
        registrierkasseUuid: 'string',
        'year?': 'number.integer',
        'month?': 'number.integer',
      }),
    )
    .output(type(MonatsbelegSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
