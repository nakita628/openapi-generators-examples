import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const postHandler = new Hono()
  .get('/post/direct-mail/campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/direct-mail/campaigns/price',
    sValidator(
      'json',
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/send',
    sValidator(
      'json',
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    sValidator('param', z.object({ country: z.string(), query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/detect-address',
    sValidator(
      'json',
      z.union([
        z
          .object({
            content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
        z
          .object({
            address: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/letters/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/post/letters/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/price',
    sValidator(
      'json',
      z
        .object({
          colour: z.number().meta({ description: 'Is it in colored?' }).exactOptional(),
          duplex: z.number().meta({ description: 'Is it in duplex?' }).exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/send',
    sValidator(
      'json',
      z
        .object({
          colour: z
            .number()
            .meta({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' })
            .exactOptional(),
          duplex: z
            .number()
            .meta({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/postcards/history', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/postcards/price',
    sValidator(
      'json',
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/send',
    sValidator(
      'json',
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/return-addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/return-addresses',
    sValidator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
