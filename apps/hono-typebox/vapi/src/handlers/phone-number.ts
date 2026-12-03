import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateByoPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  UpdateByoPhoneNumberDTOSchema,
  UpdateTwilioPhoneNumberDTOSchema,
  UpdateVonagePhoneNumberDTOSchema,
  UpdateVapiPhoneNumberDTOSchema,
  UpdateTelnyxPhoneNumberDTOSchema,
} from '../components'

export const phoneNumberHandler = new Hono()
  .get(
    '/phone-number',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number',
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          CreateByoPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('byo-phone-number') }),
        ]),
        Type.Intersect([
          CreateTwilioPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('twilio') }),
        ]),
        Type.Intersect([
          CreateVonagePhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('vonage') }),
        ]),
        Type.Intersect([
          CreateVapiPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('vapi') }),
        ]),
        Type.Intersect([
          CreateTelnyxPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('telnyx') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-number/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-number/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/phone-number/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Union([
        Type.Intersect([
          UpdateByoPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('byo-phone-number') }),
        ]),
        Type.Intersect([
          UpdateTwilioPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('twilio') }),
        ]),
        Type.Intersect([
          UpdateVonagePhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('vonage') }),
        ]),
        Type.Intersect([
          UpdateVapiPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('vapi') }),
        ]),
        Type.Intersect([
          UpdateTelnyxPhoneNumberDTOSchema,
          Type.Object({ provider: Type.Literal('telnyx') }),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
