import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AvailablePhoneNumberSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

const t = initTRPC.create()

export const availablePhoneNumbersRouter = t.router({
  getAvailablePhoneNumbers: t.procedure
    .input(
      type({
        'filter[phone_number][starts_with]?': 'string',
        'filter[phone_number][ends_with]?': 'string',
        'filter[phone_number][contains]?': 'string',
        'filter[locality]?': 'string',
        'filter[administrative_area]?': 'string',
        'filter[country_code]?': 'string',
        'filter[national_destination_code]?': 'string',
        'filter[rate_center]?': 'string',
        'filter[number_type]?': "'toll-free' | 'national' | 'mobile' | 'local'",
        'filter[features]?': type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
        'filter[limit]?': 'number.integer',
        'filter[best_effort]?': 'boolean',
        'filter[quickship]?': 'boolean',
        'filter[reservable]?': 'boolean',
        'filter[exclude_held_numbers]?': 'boolean',
      }),
    )
    .output(
      type({
        'data?': type(AvailablePhoneNumberSchema).array(),
        'meta?': AvailablePhoneNumbersMetadataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
