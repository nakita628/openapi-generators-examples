import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AvailablePhoneNumberBlockSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

const t = initTRPC.create()

export const availablePhoneNumberBlocksRouter = t.router({
  getAvailablePhoneNumberBlocks: t.procedure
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
        'filter[number_type]?': "'toll-free'",
        'filter[features]?': type("'sms' | 'mms' | 'voice' | 'fax' | 'emergency'").array(),
        'filter[minimum_block_size]?': 'number.integer',
        'filter[limit]?': 'number.integer',
      }),
    )
    .output(
      type({
        'data?': type(AvailablePhoneNumberBlockSchema).array(),
        'meta?': AvailablePhoneNumbersMetadataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
