import { t, type UnwrapSchema } from 'elysia'

export const PostModel = {
  CalculateDirectMailCampaignPriceBody: t.Object(
    {
      areas: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        }),
      ),
      file_urls: t.Array(t.Unknown(), {
        description: 'Campaign file urls. You can submit max 2 file urls.',
      }),
      name: t.String({ description: 'Campaign name.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      size: t.String({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
    },
    {
      example: {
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
    },
  ),
  CreateNewCampaignBody: t.Object(
    {
      areas: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        }),
      ),
      file_urls: t.Array(t.Unknown(), {
        description: 'Campaign file urls. You can submit max 2 file urls.',
      }),
      name: t.String({ description: 'Campaign name.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      size: t.String({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
    },
    {
      example: {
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
    },
  ),
  SearchLocationsParams: t.Object({ country: t.String(), query: t.String() }),
  DetectAddressBody: t.Union([
    t.Object(
      { content: t.String({ description: 'Your file contents encoded in `base64`.' }) },
      { example: { content: 'Q29udGVudHMgb2YgZmlsZQ==' } },
    ),
    t.Object(
      { address: t.String({ description: 'Your file contents encoded in `base64`.' }) },
      { example: { address: 'John Doe, 123 Main Street, Perth WA 6000' } },
    ),
  ]),
  ExportPostLetterHistoryParams: t.Object({ filename: t.String() }),
  postPostLettersPriceBody: t.Object(
    {
      colour: t.Optional(t.Number({ description: 'Is it in colored?' })),
      duplex: t.Optional(t.Number({ description: 'Is it in duplex?' })),
      file_url: t.String({ description: 'Your URL to your PDF file.' }),
      priority_post: t.Optional(
        t.Number({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
      ),
      recipients: t.Optional(t.Array(t.Unknown(), { description: 'Your recipients.' })),
      template_used: t.Optional(
        t.Number({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  SendPostLetterBody: t.Object(
    {
      colour: t.Optional(
        t.Number({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' }),
      ),
      duplex: t.Optional(t.Number({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })),
      file_url: t.String({ description: 'Your URL to your PDF file.' }),
      priority_post: t.Optional(
        t.Number({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
      ),
      recipients: t.Optional(t.Array(t.Unknown(), { description: 'Your recipients.' })),
      template_used: t.Optional(
        t.Number({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        }),
      ),
    },
    {
      example: {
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
    },
  ),
  ExportPostcardHistoryParams: t.Object({ filename: t.String() }),
  CalculatePricingBody: t.Object(
    {
      file_urls: t.Array(t.Unknown(), {
        description: 'Postcard file urls. You can submit max 2 file urls.',
      }),
      recipients: t.Array(t.Unknown(), { description: 'Your recipients.' }),
    },
    {
      example: {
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
    },
  ),
  SendPostcardBody: t.Object(
    {
      file_urls: t.Array(t.Unknown(), {
        description: 'Postcard file urls. You can submit max 2 file urls.',
      }),
      recipients: t.Array(t.Unknown(), { description: 'Your recipients.' }),
    },
    {
      example: {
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
    },
  ),
  CreateAPostReturnAddressBody: t.Object(
    {
      address_city: t.String({ description: 'Your address city.' }),
      address_country: t.String({ description: 'Two-letter country code defined in ISO 3166.' }),
      address_line_1: t.String({ description: 'Your address line 1.' }),
      address_line_2: t.Optional(t.String({ description: 'Your address line 2.' })),
      address_name: t.String({ description: 'Your address name.' }),
      address_postal_code: t.Number({ description: 'Your address postal code.' }),
      address_state: t.String({ description: 'Your address state.' }),
    },
    {
      example: {
        address_city: 'Flynn',
        address_country: 'AU',
        address_line_1: 'Maritime Avenue',
        address_line_2: '',
        address_name: 'John Smith',
        address_postal_code: 6302,
        address_state: 'WA',
      },
    },
  ),
  GetPostReturnAddressParams: t.Object({ return_address_id: t.Number() }),
  UpdatePostReturnAddressParams: t.Object({ return_address_id: t.Number() }),
  UpdatePostReturnAddressBody: t.Object(
    {
      address_city: t.String({ description: 'Your address city.' }),
      address_country: t.String({ description: 'Two-letter country code defined in ISO 3166.' }),
      address_line_1: t.String({ description: 'Your address line 1.' }),
      address_line_2: t.Optional(t.String({ description: 'Your address line 2.' })),
      address_name: t.String({ description: 'Your address name.' }),
      address_postal_code: t.Number({ description: 'Your address postal code.' }),
      address_state: t.String({ description: 'Your address state.' }),
    },
    {
      example: {
        address_city: 'Flynn',
        address_country: 'AU',
        address_line_1: 'Maritime Avenue',
        address_line_2: '',
        address_name: 'John Smith',
        address_postal_code: 6302,
        address_state: 'WA',
      },
    },
  ),
  DeletePostReturnAddressParams: t.Object({ return_address_id: t.Number() }),
} as const

export type PostModel = { [k in keyof typeof PostModel]: UnwrapSchema<(typeof PostModel)[k]> }
