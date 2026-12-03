import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/v1/donations/carbon_calculate',
    describeRoute({
      description:
        'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a physical shipment. This calculation depends on the weight, primary transportation method, and distance of the shipment. Provide the distance of the shipment using the origin and destination address, or directly with the number of miles. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { amount: 18, nonprofit_id: 'n_l8vRRYrxhw0ei8AMYto5FzU1' },
            },
          },
          description: 'successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Calculate shipping carbon offset',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          origin_address: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          destination_address: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          distance_mi: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          weight_lb: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          transportation_method: Type.Optional(
            Type.Union([
              Type.Literal('air'),
              Type.Literal('truck'),
              Type.Literal('rail'),
              Type.Literal('sea'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/donations/carbon_stats',
    describeRoute({
      description:
        'Measures your carbon offset impact in relatable terms. Provide the id of a donation to CarbonFund to see stats about that specific donation. If you omit the donation id, this endpoint returns aggregate stats for all of your CarbonFund donations.',
      responses: {
        '200': {
          content: {
            'application/json': { example: { amount: 107, co2_tonnes_offset: 0.107, trees: 1.8 } },
          },
          description: 'successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Retrieve carbon offset stats',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/donations/create',
    describeRoute({
      description:
        'Creates a donation to any nonprofit. CHANGE keeps track of your donations, bills you at the end of the month, and handles the nonprofit payouts for you.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                amount: 500,
                external_id: null,
                id: 'd_ZMHGi4XOLbIZNCcRdNQIYRMD',
                live_mode: true,
                merchant_id: 'm_ZRXrC36KAICbIBccukOYrpz2',
                nonprofit_id: 'n_t97eaBKgDzIiZpaB5miAGqmW',
                order_value: null,
                zip_code: '94104',
              },
            },
          },
          description: 'Donation successful',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 'nonprofit_invalid',
                detail: 'nonprofit_id n_invalid is invalid.',
                status: 400,
                title:
                  'The nonprofit is invalid. Please reference a nonprofit in the CHANGE network.',
              },
            },
          },
          description: 'Param `nonprofit_id` invalid',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Create a donation',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          amount: Type.String(),
          nonprofit_id: Type.String(),
          funding_source: Type.Union([Type.Literal('merchant'), Type.Literal('customer')]),
          zip_code: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/donations/crypto_calculate',
    describeRoute({
      description:
        'Calculates the donation amount (to CarbonFund 501\\(c\\)3) needed to offset a cryptocurrency transaction. For convenience, this endpoint also returns the id of the nonprofit CarbonFund, for making a subsequent donation to. See the [Carbon offsets guide](/recipes/carbon-offsets/) for more on using this endpoint.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { amount: 34, nonprofit_id: 'n_l8vRRYrxhw0ei8AMYto5FzU1' },
            },
          },
          description: 'successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Calculate crypto carbon offset',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          currency: Type.Union([Type.Literal('eth'), Type.Literal('btc')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/donations/index',
    describeRoute({
      description:
        "Retrieves a list of donations you've previously made. The donations are returned in order of creation, with the most recent donations appearing first. This endpoint is paginated.",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                donations: [
                  {
                    amount: 234,
                    created_at: '2021-05-05T20:18:05.494Z',
                    customer_funded: true,
                    external_id: null,
                    id: 6236,
                    invoice_id: 3078,
                    merchant_id: 5966,
                    nonprofit_id: 8202,
                    order_value: 2526,
                    public_id: 'd_U0M2sPsQpsKXx6d3XOInsOu4',
                    region: null,
                    sandbox: false,
                    updated_at: '2021-05-05T20:18:05.494Z',
                    zip_code: '46076-9506',
                  },
                  {
                    amount: 335,
                    created_at: '2021-05-05T20:18:05.482Z',
                    customer_funded: true,
                    external_id: null,
                    id: 6235,
                    invoice_id: 3078,
                    merchant_id: 5966,
                    nonprofit_id: 8201,
                    order_value: 2688,
                    public_id: 'd_nbvCMyqXdFyHvEFn98NZi281',
                    region: null,
                    sandbox: false,
                    updated_at: '2021-05-05T20:18:05.482Z',
                    zip_code: '71778',
                  },
                ],
                page: 1,
              },
            },
          },
          description: 'successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'List your donations',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/donations/show',
    describeRoute({
      description: "Retrieves the details of a donation you've previously made.",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                amount: 296,
                external_id: null,
                id: 'd_lrUNd3aQfnwLYzSRu6mrk4ZA',
                live_mode: true,
                merchant_id: 'm_CgzKWshXuPcI8nPKH8QZoeqL',
                nonprofit_id: 'n_h3ni9x9pH7OAkHXyghL2wjSZ',
                order_value: 1007,
                zip_code: '51689',
              },
            },
          },
          description: 'successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Retrieve a donation',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nonprofits/list',
    describeRoute({
      description:
        'Retrieves a list of nonprofits whose names match the provided name. This endpoint is paginated.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                nonprofits: [
                  {
                    address_line: '7510 Sanford Mountain',
                    city: 'Reicheltown',
                    classification: 'Y18',
                    ein: '158336879',
                    icon_url: 'https://nonprofit-icons.s3-us-west-1.amazonaws.com/Y.png',
                    id: 'n_Q0Pwyjw5H1GDCviVvJXbXAJF',
                    last_verified_at: null,
                    memo: null,
                    mission: 'Persistent 24 hour solution',
                    name: 'SOME NONPROFIT',
                    state: 'Tennessee',
                    website: 'http://abshire.info/ellsworth.kris',
                    zip_code: '07815-9329',
                  },
                ],
                page: 1,
              },
            },
          },
          description: 'List successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Search a nonprofit',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nonprofits/show',
    describeRoute({
      description: 'Retrieves information for a nonprofit.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                address_line: '8236 Leslie Gateway',
                city: 'Port Jasmineview',
                classification: 'C62',
                ein: '057310526',
                icon_url: 'https://nonprofit-icons.s3-us-west-1.amazonaws.com/C.png',
                id: 'n_LLWKUimvwSZ9A01gTdFo0uJe',
                memo: null,
                mission: 'Triple-buffered disintermediate projection',
                name: 'BERNIER-GIBSON',
                state: 'New Jersey',
                website: 'http://ziemann.co/rosalind',
                zip_code: '16409-3215',
              },
            },
          },
          description: 'Show successful',
        },
      },
      security: [{ basic_auth: [] }],
      summary: 'Show a nonprofit',
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
