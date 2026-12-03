import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const postHandler = new Hono()
  .get('/post/direct-mail/campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/direct-mail/campaigns/price',
    tbValidator(
      'json',
      Type.Object(
        {
          areas: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            }),
          ),
          file_urls: Type.Array(Type.Any(), {
            description: 'Campaign file urls. You can submit max 2 file urls.',
          }),
          name: Type.String({ description: 'Campaign name.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          size: Type.String({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/send',
    tbValidator(
      'json',
      Type.Object(
        {
          areas: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            }),
          ),
          file_urls: Type.Array(Type.Any(), {
            description: 'Campaign file urls. You can submit max 2 file urls.',
          }),
          name: Type.String({ description: 'Campaign name.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          size: Type.String({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    tbValidator('param', Type.Object({ country: Type.String(), query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/detect-address',
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          { content: Type.String({ description: 'Your file contents encoded in `base64`.' }) },
          { examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] },
        ),
        Type.Object(
          { address: Type.String({ description: 'Your file contents encoded in `base64`.' }) },
          { examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/letters/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/post/letters/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/price',
    tbValidator(
      'json',
      Type.Object(
        {
          colour: Type.Optional(Type.Number({ description: 'Is it in colored?' })),
          duplex: Type.Optional(Type.Number({ description: 'Is it in duplex?' })),
          file_url: Type.String({ description: 'Your URL to your PDF file.' }),
          priority_post: Type.Optional(
            Type.Number({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
          ),
          recipients: Type.Optional(Type.Array(Type.Any(), { description: 'Your recipients.' })),
          template_used: Type.Optional(
            Type.Number({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            }),
          ),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/send',
    tbValidator(
      'json',
      Type.Object(
        {
          colour: Type.Optional(
            Type.Number({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' }),
          ),
          duplex: Type.Optional(
            Type.Number({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' }),
          ),
          file_url: Type.String({ description: 'Your URL to your PDF file.' }),
          priority_post: Type.Optional(
            Type.Number({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
          ),
          recipients: Type.Optional(Type.Array(Type.Any(), { description: 'Your recipients.' })),
          template_used: Type.Optional(
            Type.Number({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            }),
          ),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/postcards/history', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/postcards/price',
    tbValidator(
      'json',
      Type.Object(
        {
          file_urls: Type.Array(Type.Any(), {
            description: 'Postcard file urls. You can submit max 2 file urls.',
          }),
          recipients: Type.Array(Type.Any(), { description: 'Your recipients.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/send',
    tbValidator(
      'json',
      Type.Object(
        {
          file_urls: Type.Array(Type.Any(), {
            description: 'Postcard file urls. You can submit max 2 file urls.',
          }),
          recipients: Type.Array(Type.Any(), { description: 'Your recipients.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/return-addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/return-addresses',
    tbValidator(
      'json',
      Type.Object(
        {
          address_city: Type.String({ description: 'Your address city.' }),
          address_country: Type.String({
            description: 'Two-letter country code defined in ISO 3166.',
          }),
          address_line_1: Type.String({ description: 'Your address line 1.' }),
          address_line_2: Type.Optional(Type.String({ description: 'Your address line 2.' })),
          address_name: Type.String({ description: 'Your address name.' }),
          address_postal_code: Type.Number({ description: 'Your address postal code.' }),
          address_state: Type.String({ description: 'Your address state.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses/:return_address_id',
    tbValidator(
      'param',
      Type.Object({
        return_address_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/post/return-addresses/:return_address_id',
    tbValidator(
      'param',
      Type.Object({
        return_address_id: Codec(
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
    tbValidator(
      'json',
      Type.Object(
        {
          address_city: Type.String({ description: 'Your address city.' }),
          address_country: Type.String({
            description: 'Two-letter country code defined in ISO 3166.',
          }),
          address_line_1: Type.String({ description: 'Your address line 1.' }),
          address_line_2: Type.Optional(Type.String({ description: 'Your address line 2.' })),
          address_name: Type.String({ description: 'Your address name.' }),
          address_postal_code: Type.Number({ description: 'Your address postal code.' }),
          address_state: Type.String({ description: 'Your address state.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    tbValidator(
      'param',
      Type.Object({
        return_address_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
