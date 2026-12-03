import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const postRouter = t.router({
  getPostDirectMailCampaigns: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostDirectMailCampaignsPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          areas: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            }),
          ),
          file_urls: Schema.Array(Schema.Unknown).annotate({
            description: 'Campaign file urls. You can submit max 2 file urls.',
          }),
          name: Schema.String.annotate({ description: 'Campaign name.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          size: Schema.String.annotate({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              areas: [
                { location_id: 22, quantity: 12 },
                { location_id: 21, quantity: 10 },
                { location_id: 21, quantity: 10 },
              ],
              custom_string: 'Custom String',
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477384503,
              size: 'A5',
              source: 'My Source',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostDirectMailCampaignsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          areas: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            }),
          ),
          file_urls: Schema.Array(Schema.Unknown).annotate({
            description: 'Campaign file urls. You can submit max 2 file urls.',
          }),
          name: Schema.String.annotate({ description: 'Campaign name.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          size: Schema.String.annotate({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              areas: [
                { location_id: 1, quantity: 100 },
                { location_id: 2, quantity: 100 },
                { location_id: 3, quantity: 50 },
              ],
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477032023,
              size: 'A5',
              source: 'wordpress',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostDirectMailLocationsSearchCountryQQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, query: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersDetectAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            content: Schema.String.annotate({
              description: 'Your file contents encoded in `base64`.',
            }),
          }).annotate({ jsonSchemaExamples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
          Schema.Struct({
            address: Schema.String.annotate({
              description: 'Your file contents encoded in `base64`.',
            }),
          }).annotate({
            jsonSchemaExamples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }],
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostLettersHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostLettersHistoryExportFilenameFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          colour: Schema.optionalKey(Schema.Number.annotate({ description: 'Is it in colored?' })),
          duplex: Schema.optionalKey(Schema.Number.annotate({ description: 'Is it in duplex?' })),
          file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
          priority_post: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Is it priority? 0 = Not Priority, 1 = Priority.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
          ),
          template_used: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostLettersSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          colour: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Is it in colour? 0 = Black and White, 1 = Colour.',
            }),
          ),
          duplex: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' }),
          ),
          file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
          priority_post: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Is it priority? 0 = Not Priority, 1 = Priority.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
          ),
          template_used: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostPostcardsExportFilenameFilename: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostPostcardsHistory: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostPostcardsPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_urls: Schema.Array(Schema.Unknown).annotate({
            description: 'Postcard file urls. You can submit max 2 file urls.',
          }),
          recipients: Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostPostcardsSend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_urls: Schema.Array(Schema.Unknown).annotate({
            description: 'Postcard file urls. You can submit max 2 file urls.',
          }),
          recipients: Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostReturnAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostReturnAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address_city: Schema.String.annotate({ description: 'Your address city.' }),
          address_country: Schema.String.annotate({
            description: 'Two-letter country code defined in ISO 3166.',
          }),
          address_line_1: Schema.String.annotate({ description: 'Your address line 1.' }),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your address line 2.' }),
          ),
          address_name: Schema.String.annotate({ description: 'Your address name.' }),
          address_postal_code: Schema.Number.annotate({ description: 'Your address postal code.' }),
          address_state: Schema.String.annotate({ description: 'Your address state.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostReturnAddressesReturnAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ return_address_id: Schema.Number })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPostReturnAddressesReturnAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          return_address_id: Schema.Number,
          address_city: Schema.String.annotate({ description: 'Your address city.' }),
          address_country: Schema.String.annotate({
            description: 'Two-letter country code defined in ISO 3166.',
          }),
          address_line_1: Schema.String.annotate({ description: 'Your address line 1.' }),
          address_line_2: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your address line 2.' }),
          ),
          address_name: Schema.String.annotate({ description: 'Your address name.' }),
          address_postal_code: Schema.Number.annotate({ description: 'Your address postal code.' }),
          address_state: Schema.String.annotate({ description: 'Your address state.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostReturnAddressesReturnAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ return_address_id: Schema.Number })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
