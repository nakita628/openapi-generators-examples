import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  HardwareReservationSchema,
  ActivateHardwareReservationRequestSchema,
  MoveHardwareReservationRequestSchema,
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

export const hardwareReservationsHandler = new Hono()
  .get(
    '/hardware-reservations/:id',
    describeRoute({
      description: 'Returns a single hardware reservation',
      operationId: 'findHardwareReservationById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HardwareReservationSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a hardware reservation',
      tags: ['HardwareReservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/activate',
    describeRoute({
      description: 'Activate a spare hardware reservation',
      operationId: 'activateHardwareReservation',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HardwareReservationSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Activate a spare hardware reservation',
      tags: ['HardwareReservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ActivateHardwareReservationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware-reservations/:id/move',
    describeRoute({
      description: 'Move a hardware reservation to another project',
      operationId: 'moveHardwareReservation',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HardwareReservationSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Move a hardware reservation',
      tags: ['HardwareReservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MoveHardwareReservationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
