import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const postHandler = new Hono()
  .get('/post/direct-mail/campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/direct-mail/campaigns/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          areas: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'List of location where you want to send your campaign, and the quantity per location.',
              ),
            ),
          ),
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Campaign file urls. You can submit max 2 file urls.'),
          ),
          name: v.pipe(v.string(), v.description('Campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          areas: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description(
                'List of location where you want to send your campaign, and the quantity per location.',
              ),
            ),
          ),
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Campaign file urls. You can submit max 2 file urls.'),
          ),
          name: v.pipe(v.string(), v.description('Campaign name.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    sValidator('param', v.object({ country: v.string(), query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/detect-address',
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.object({
            content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
          }),
          v.metadata({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
        ),
        v.pipe(
          v.object({
            address: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
          }),
          v.metadata({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/letters/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/post/letters/history/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          colour: v.optional(v.pipe(v.number(), v.description('Is it in colored?'))),
          duplex: v.optional(v.pipe(v.number(), v.description('Is it in duplex?'))),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          priority_post: v.optional(
            v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
          ),
          recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
          template_used: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          colour: v.optional(
            v.pipe(v.number(), v.description('Is it in colour? 0 = Black and White, 1 = Colour.')),
          ),
          duplex: v.optional(
            v.pipe(v.number(), v.description('Is it in duplex? 0 = Simplex, 1 = Duplex.')),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          priority_post: v.optional(
            v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
          ),
          recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
          template_used: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/postcards/history', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/postcards/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Postcard file urls. You can submit max 2 file urls.'),
          ),
          recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          file_urls: v.pipe(
            v.array(v.any()),
            v.description('Postcard file urls. You can submit max 2 file urls.'),
          ),
          recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/post/return-addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/post/return-addresses',
    sValidator(
      'json',
      v.pipe(
        v.object({
          address_city: v.pipe(v.string(), v.description('Your address city.')),
          address_country: v.pipe(
            v.string(),
            v.description('Two-letter country code defined in ISO 3166.'),
          ),
          address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
          address_name: v.pipe(v.string(), v.description('Your address name.')),
          address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
          address_state: v.pipe(v.string(), v.description('Your address state.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          address_city: v.pipe(v.string(), v.description('Your address city.')),
          address_country: v.pipe(
            v.string(),
            v.description('Two-letter country code defined in ISO 3166.'),
          ),
          address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
          address_name: v.pipe(v.string(), v.description('Your address name.')),
          address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
          address_state: v.pipe(v.string(), v.description('Your address state.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    sValidator(
      'param',
      v.object({
        return_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
