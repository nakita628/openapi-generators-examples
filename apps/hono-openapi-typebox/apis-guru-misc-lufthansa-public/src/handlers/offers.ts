import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const offersHandler = new Hono()
  .get(
    '/offers/lounges/:location',
    describeRoute({
      description: 'Lounge information',
      operationId: 'OffersLoungesByLocationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lounges',
      tags: ['Offers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cabinClass: Type.Optional(Type.String()),
          tierCode: Type.Optional(Type.String()),
          lang: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/seatmaps/:flightNumber/:origin/:destination/:date/:cabinClass',
    describeRoute({
      description: 'Cabin layout and seat characteristics.',
      operationId: 'OffersSeatmapsDestinationDateCabinClassByFlightNumberAndOriginGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Seat Maps',
      tags: ['Offers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          flightNumber: Type.String(),
          origin: Type.String(),
          destination: Type.String(),
          date: Type.String(),
          cabinClass: Type.String(),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
