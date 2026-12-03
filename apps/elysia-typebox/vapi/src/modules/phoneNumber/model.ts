import { t, type UnwrapSchema } from 'elysia'
import {
  ByoPhoneNumberSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  TelnyxPhoneNumberSchema,
  TwilioPhoneNumberSchema,
  UpdateByoPhoneNumberDTOSchema,
  UpdateTelnyxPhoneNumberDTOSchema,
  UpdateTwilioPhoneNumberDTOSchema,
  UpdateVapiPhoneNumberDTOSchema,
  UpdateVonagePhoneNumberDTOSchema,
  VapiPhoneNumberSchema,
  VonagePhoneNumberSchema,
} from '../../components/schemas'

export const PhoneNumberModel = {
  PhoneNumberController_findAllQuery: t.Object({
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  PhoneNumberController_findAllResponse200: t.Array(
    t.Union(
      [
        ByoPhoneNumberSchema,
        TwilioPhoneNumberSchema,
        VonagePhoneNumberSchema,
        VapiPhoneNumberSchema,
        TelnyxPhoneNumberSchema,
      ],
      { title: 'PhoneNumber' },
    ),
  ),
  PhoneNumberController_createBody: t.Union([
    CreateByoPhoneNumberDTOSchema,
    CreateTwilioPhoneNumberDTOSchema,
    CreateVonagePhoneNumberDTOSchema,
    CreateVapiPhoneNumberDTOSchema,
    CreateTelnyxPhoneNumberDTOSchema,
  ]),
  PhoneNumberController_createResponse201: t.Union(
    [
      ByoPhoneNumberSchema,
      TwilioPhoneNumberSchema,
      VonagePhoneNumberSchema,
      VapiPhoneNumberSchema,
      TelnyxPhoneNumberSchema,
    ],
    { title: 'PhoneNumber' },
  ),
  PhoneNumberController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PhoneNumberController_findOneResponse200: t.Union(
    [
      ByoPhoneNumberSchema,
      TwilioPhoneNumberSchema,
      VonagePhoneNumberSchema,
      VapiPhoneNumberSchema,
      TelnyxPhoneNumberSchema,
    ],
    { title: 'PhoneNumber' },
  ),
  PhoneNumberController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PhoneNumberController_removeResponse200: t.Union(
    [
      ByoPhoneNumberSchema,
      TwilioPhoneNumberSchema,
      VonagePhoneNumberSchema,
      VapiPhoneNumberSchema,
      TelnyxPhoneNumberSchema,
    ],
    { title: 'PhoneNumber' },
  ),
  PhoneNumberController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PhoneNumberController_updateBody: t.Union([
    UpdateByoPhoneNumberDTOSchema,
    UpdateTwilioPhoneNumberDTOSchema,
    UpdateVonagePhoneNumberDTOSchema,
    UpdateVapiPhoneNumberDTOSchema,
    UpdateTelnyxPhoneNumberDTOSchema,
  ]),
  PhoneNumberController_updateResponse200: t.Union(
    [
      ByoPhoneNumberSchema,
      TwilioPhoneNumberSchema,
      VonagePhoneNumberSchema,
      VapiPhoneNumberSchema,
      TelnyxPhoneNumberSchema,
    ],
    { title: 'PhoneNumber' },
  ),
} as const

export type PhoneNumberModel = {
  [k in keyof typeof PhoneNumberModel]: UnwrapSchema<(typeof PhoneNumberModel)[k]>
}
