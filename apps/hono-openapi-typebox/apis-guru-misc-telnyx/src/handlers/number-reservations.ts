import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateNumberReservationRequestSchema,
  GenericErrorResponseResponse,
  ListNumberReservationsResponseResponse,
  NumberReservationResponseResponse,
} from '../components'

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

export const numberReservationsHandler = new Hono()
  .get(
    '/number_reservations',
    describeRoute({
      description: 'Gets a paginated list of phone number reservations.',
      operationId: 'listNumberReservations',
      responses: {
        '200': ListNumberReservationsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List number reservations',
      tags: ['Number Reservations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[status]': Type.Optional(Type.String()),
          'filter[created_at][gt]': Type.Optional(Type.String()),
          'filter[created_at][lt]': Type.Optional(Type.String()),
          'filter[phone_numbers.phone_number]': Type.Optional(Type.String()),
          'filter[customer_reference]': Type.Optional(Type.String()),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations',
    describeRoute({
      description: 'Creates a Phone Number Reservation for multiple numbers.',
      operationId: 'createNumberReservation',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('json', toStandardSchemaV1(CreateNumberReservationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_reservations/:number_reservation_id',
    describeRoute({
      description: 'Gets a single phone number reservation.',
      operationId: 'retrieveNumberReservation',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ number_reservation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/number_reservations/:number_reservation_id/actions/extend',
    describeRoute({
      description: 'Extends reservation expiry time on all phone numbers.',
      operationId: 'extendNumberReservationExpiryTime',
      responses: {
        '200': NumberReservationResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Extend a number reservation',
      tags: ['Number Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ number_reservation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
