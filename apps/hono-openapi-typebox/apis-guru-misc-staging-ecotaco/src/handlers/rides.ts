import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ridesHandler = new Hono()
  .get(
    '/rides/:id',
    describeRoute({
      description: '',
      operationId: 'Get a ride',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ride: {
                      booking_user_id: 11,
                      comment: null,
                      company_id: null,
                      distance: 10.079,
                      driver: { first_name: 'Céline', phone: '0629453814' },
                      driver_arrival: null,
                      duration: 1096,
                      estimated_end: '2014-06-12T17:03:55+02:00',
                      estimated_start: '2014-06-12T16:45:39+02:00',
                      eta: 1357,
                      flight_number: null,
                      id: 322,
                      nb_passengers: 1,
                      passengers: [
                        {
                          email: 'admin@ecota.co',
                          first_name: 'Jean-Phil',
                          id: 315,
                          main: true,
                          name: 'Monslip',
                          phone: '0629453814',
                          user_id: 11,
                        },
                      ],
                      pick_up_or_tacking_out: false,
                      points: [
                        {
                          address: '53-57 Rue Masséna',
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: 'Lille',
                          comment: null,
                          contacts: [{ email: '', first_name: '', last_name: '', phone: '' }],
                          country: 'France',
                          id: 631,
                          latitude: 50.63217,
                          longitude: 3.054924,
                          postal_code: 59800,
                          type_point: 'start',
                          user_input: '53-57 Rue Masséna',
                        },
                        {
                          address: "Rue de l'Harmonie",
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: "Villeneuve-d'Ascq",
                          country: 'France',
                          id: 632,
                          latitude: 50.60511,
                          longitude: 3.15199,
                          postal_code: 59650,
                          ride_id: 322,
                          type_point: 'end',
                          user_input: "Rue de l'Harmonie",
                        },
                      ],
                      price: 19.8,
                      product_id: 1,
                      promotional_code_used: null,
                      real_end: null,
                      real_start: null,
                      refused_label: '',
                      requested_start: '2014-06-12T16:23:02+02:00',
                      reserved_by_phone: false,
                      status: 'in_progress',
                      total_price: 19.8,
                      train_number: null,
                      vehicle: { color: 'gris', manufacturer: 'Audi', model: 'A4' },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a ride',
      tags: ['Rides'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rides/:id/cancel',
    describeRoute({
      description: '**Must be authenticate**',
      operationId: 'Cancel a Ride',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ride: {
                      booking_user_id: 11,
                      comment: null,
                      company_id: null,
                      created_at: '2014-07-02T17:33:55+02:00',
                      distance: 24.248,
                      driver: { first_name: 'Céline', phone: '0629453814' },
                      driver_arrival: null,
                      duration: 1424,
                      estimated_end: '2014-07-02T18:05:48+02:00',
                      estimated_start: '2014-07-02T17:42:04+02:00',
                      eta: 397,
                      flight_number: null,
                      id: 378,
                      nb_passengers: 1,
                      passengers: [
                        { main: true, user_id: 11 },
                        {
                          company_relation: null,
                          email: 'passager@gmail.com',
                          first_name: 'Non registered',
                          main: false,
                          name: 'Passenger',
                          phone: '0606060606',
                          register: false,
                        },
                        {
                          company_relation: 'collaborator',
                          email: 'passager2@gmail.com',
                          first_name: 'To registered',
                          main: false,
                          name: 'Passenger',
                          phone: '0606060606',
                          register: true,
                        },
                      ],
                      pick_up_or_tacking_out: false,
                      points: [
                        {
                          address: '53-57 Rue Masséna',
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: 'Lille',
                          comment: null,
                          contacts: [{ email: '', first_name: '', last_name: '', phone: '' }],
                          country: 'France',
                          id: 631,
                          latitude: 50.63217,
                          longitude: 3.054924,
                          postal_code: 59800,
                          type_point: 'start',
                          user_input: '53-57 Rue Masséna',
                        },
                        {
                          address: "Rue de l'Harmonie",
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: "Villeneuve-d'Ascq",
                          country: 'France',
                          id: 632,
                          latitude: 50.60511,
                          longitude: 3.15199,
                          postal_code: 59650,
                          ride_id: 322,
                          type_point: 'end',
                          user_input: "Rue de l'Harmonie",
                        },
                      ],
                      price: 39.8,
                      promotional_code_used: null,
                      real_end: null,
                      real_start: null,
                      refused_label: '',
                      requested_start: '2014-07-02T17:35:27+02:00',
                      reserved_by_phone: false,
                      status: 'cancelled',
                      total_price: 39.8,
                      train_number: null,
                      updated_at: '2014-07-02T17:35:34+02:00',
                      vehicle: { color: 'gris', manufacturer: 'Audi', model: 'A4' },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel a Ride',
      tags: ['Rides'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rides/:id/cancel_fees',
    describeRoute({
      description: '**Must be authenticate**',
      operationId: 'Cancel fee of a Ride',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { fee_percent: 0, fee_total: 0, message: 'No cancellation fee.' },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel fee of a Ride',
      tags: ['Rides'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rides/:id/estimate',
    describeRoute({
      description: '',
      operationId: 'Estimate a ride',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ride: {
                      booking_user_id: 11,
                      comment: null,
                      company_id: null,
                      created_at: '2014-07-02T17:33:55+02:00',
                      distance: 24.248,
                      driver: { first_name: 'Céline', phone: '0629453814' },
                      driver_arrival: null,
                      duration: 1424,
                      estimated_end: '2014-07-02T18:03:56+02:00',
                      estimated_start: '2014-07-02T17:40:12+02:00',
                      eta: 397,
                      flight_number: null,
                      id: 378,
                      nb_passengers: 1,
                      pick_up_or_tacking_out: false,
                      points: [
                        {
                          address: '53-57 Rue Masséna',
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: 'Lille',
                          comment: null,
                          contacts: [{ email: '', first_name: '', last_name: '', phone: '' }],
                          country: 'France',
                          id: 631,
                          latitude: 50.63217,
                          longitude: 3.054924,
                          postal_code: 59800,
                          type_point: 'start',
                          user_input: '53-57 Rue Masséna',
                        },
                        {
                          address: "Rue de l'Harmonie",
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: "Villeneuve-d'Ascq",
                          country: 'France',
                          id: 632,
                          latitude: 50.60511,
                          longitude: 3.15199,
                          postal_code: 59650,
                          ride_id: 322,
                          type_point: 'end',
                          user_input: "Rue de l'Harmonie",
                        },
                      ],
                      price: 39.8,
                      promotional_code_used: null,
                      real_end: null,
                      real_start: null,
                      refused_label: '',
                      requested_start: '2014-07-02T17:33:35+02:00',
                      reserved_by_phone: false,
                      status: 'estimated',
                      total_price: 39.8,
                      train_number: null,
                      updated_at: '2014-07-02T17:34:02+02:00',
                      vehicle: { color: 'gris', manufacturer: 'Audi', model: 'A4' },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Estimate a ride',
      tags: ['Rides'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rides/:id/reserve',
    describeRoute({
      description:
        'To book, the ride must belong to the connected user. The ride must have a main passenger at least, the booking user id and the payment hash must be set.\n\n**Must be authenticate**',
      operationId: 'Reserve a ride',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ride: {
                      booking_user_id: 11,
                      comment: null,
                      company_id: null,
                      created_at: '2014-07-02T17:33:55+02:00',
                      distance: 24.248,
                      driver: { first_name: 'Céline', phone: '0629453814' },
                      driver_arrival: null,
                      duration: 1424,
                      estimated_end: '2014-07-02T18:05:48+02:00',
                      estimated_start: '2014-07-02T17:42:04+02:00',
                      eta: 397,
                      flight_number: null,
                      id: 378,
                      nb_passengers: 1,
                      passengers: [
                        { main: true, user_id: 11 },
                        {
                          company_relation: null,
                          email: 'passager@gmail.com',
                          first_name: 'Non registered',
                          main: false,
                          name: 'Passenger',
                          phone: '0606060606',
                          register: false,
                        },
                        {
                          company_relation: 'collaborator',
                          email: 'passager2@gmail.com',
                          first_name: 'To registered',
                          main: false,
                          name: 'Passenger',
                          phone: '0606060606',
                          register: true,
                        },
                      ],
                      pick_up_or_tacking_out: false,
                      points: [
                        {
                          address: '53-57 Rue Masséna',
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: 'Lille',
                          comment: null,
                          contacts: [{ email: '', first_name: '', last_name: '', phone: '' }],
                          country: 'France',
                          id: 631,
                          latitude: 50.63217,
                          longitude: 3.054924,
                          postal_code: 59800,
                          type_point: 'start',
                          user_input: '53-57 Rue Masséna',
                        },
                        {
                          address: "Rue de l'Harmonie",
                          address_complement: null,
                          catchement_areas_id: [1],
                          city: "Villeneuve-d'Ascq",
                          country: 'France',
                          id: 632,
                          latitude: 50.60511,
                          longitude: 3.15199,
                          postal_code: 59650,
                          ride_id: 322,
                          type_point: 'end',
                          user_input: "Rue de l'Harmonie",
                        },
                      ],
                      price: 39.8,
                      promotional_code_used: null,
                      real_end: null,
                      real_start: null,
                      refused_label: '',
                      requested_start: '2014-07-02T17:35:27+02:00',
                      reserved_by_phone: false,
                      status: 'sent',
                      total_price: 39.8,
                      train_number: null,
                      updated_at: '2014-07-02T17:35:30+02:00',
                      vehicle: { color: 'gris', manufacturer: 'Audi', model: 'A4' },
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Reserve a ride',
      tags: ['Rides'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String()),
          'accept-language': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
