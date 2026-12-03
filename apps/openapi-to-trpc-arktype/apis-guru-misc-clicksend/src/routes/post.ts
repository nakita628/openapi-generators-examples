import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const postRouter = t.router({
  getPostDirectMailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostDirectMailCampaignsPrice: t.procedure
    .input(
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostDirectMailCampaignsSend: t.procedure
    .input(
      type({
        'areas?': type('unknown[]').describe(
          'List of location where you want to send your campaign, and the quantity per location.',
        ),
        file_urls: type('unknown[]').describe(
          'Campaign file urls. You can submit max 2 file urls.',
        ),
        name: type('string').describe('Campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        size: type('string').describe('Campaign file size. It can be A5 or DL.'),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostDirectMailLocationsSearchCountryQQuery: t.procedure
    .input(type({ country: 'string', query: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersDetectAddress: t.procedure
    .input(
      type(
        type({ content: type('string').describe('Your file contents encoded in `base64`.') }),
      ).or(type({ address: type('string').describe('Your file contents encoded in `base64`.') })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostLettersHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostLettersHistoryExportFilenameFilename: t.procedure
    .input(type({ filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersPrice: t.procedure
    .input(
      type({
        'colour?': type('number').describe('Is it in colored?'),
        'duplex?': type('number').describe('Is it in duplex?'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersSend: t.procedure
    .input(
      type({
        'colour?': type('number').describe('Is it in colour? 0 = Black and White, 1 = Colour.'),
        'duplex?': type('number').describe('Is it in duplex? 0 = Simplex, 1 = Duplex.'),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'priority_post?': type('number').describe(
          'Is it priority? 0 = Not Priority, 1 = Priority.',
        ),
        'recipients?': type('unknown[]').describe('Your recipients.'),
        'template_used?': type('number').describe(
          'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostPostcardsExportFilenameFilename: t.procedure
    .input(type({ filename: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostPostcardsHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostPostcardsPrice: t.procedure
    .input(
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostPostcardsSend: t.procedure
    .input(
      type({
        file_urls: type('unknown[]').describe(
          'Postcard file urls. You can submit max 2 file urls.',
        ),
        recipients: type('unknown[]').describe('Your recipients.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostReturnAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostReturnAddresses: t.procedure
    .input(
      type({
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostReturnAddressesReturnAddressId: t.procedure
    .input(type({ return_address_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostReturnAddressesReturnAddressId: t.procedure
    .input(
      type({
        return_address_id: 'number',
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostReturnAddressesReturnAddressId: t.procedure
    .input(type({ return_address_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
