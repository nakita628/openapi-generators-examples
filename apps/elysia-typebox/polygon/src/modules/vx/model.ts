import { t, type UnwrapSchema } from 'elysia'

export const VxModel = {
  ListIPOsQuery: t.Object({
    ticker: t.Optional(t.String()),
    us_code: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    listing_date: t.Optional(t.Date()),
    ipo_status: t.Optional(
      t.UnionEnum(
        ['direct_listing_process', 'history', 'new', 'pending', 'postponed', 'rumor', 'withdrawn'],
        { default: undefined },
      ),
    ),
    'listing_date.gte': t.Optional(t.Date()),
    'listing_date.gt': t.Optional(t.Date()),
    'listing_date.lte': t.Optional(t.Date()),
    'listing_date.lt': t.Optional(t.Date()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, example: 10, default: 10 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'listing_date',
          'ticker',
          'last_updated',
          'security_type',
          'issuer_name',
          'currency_code',
          'isin',
          'us_code',
          'final_issue_price',
          'min_shares_offered',
          'max_shares_offered',
          'lowest_offer_price',
          'highest_offer_price',
          'total_offer_size',
          'shares_outstanding',
          'primary_exchange',
          'lot_size',
          'security_description',
          'ipo_status',
          'announced_date',
        ],
        { example: 'listing_date', default: 'listing_date' },
      ),
    ),
  }),
  ListIPOsResponse200: t.Object({
    next_url: t.Optional(
      t.String({
        description: 'If present, this value can be used to fetch the next page of data.',
      }),
    ),
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Array(
        t.Object({
          announced_date: t.Optional(
            t.Date({
              example: '2023-01-01',
              description: 'The date when the IPO event was announced.',
            }),
          ),
          currency_code: t.Optional(
            t.String({ example: 'USD', description: 'Underlying currency of the security.' }),
          ),
          final_issue_price: t.Optional(
            t.Number({
              format: 'float',
              example: 14.5,
              description:
                'The price set by the company and its underwriters before the IPO goes live.',
            }),
          ),
          highest_offer_price: t.Optional(
            t.Number({
              format: 'float',
              example: 20,
              description:
                'The highest price within the IPO price range that the company might use to price the shares.',
            }),
          ),
          ipo_status: t.UnionEnum(
            [
              'direct_listing_process',
              'history',
              'new',
              'pending',
              'postponed',
              'rumor',
              'withdrawn',
            ],
            {
              example: 'history',
              description:
                'The status of the IPO event. IPO events start out as status "rumor" or "pending". On listing day, the status changes to "new". After the listing day, the status changes to "history".\n\nThe status "direct_listing_process" corresponds to a type of offering where, instead of going through all the IPO processes, the company decides to list its shares directly on an exchange, without using an investment bank or other intermediaries. This is called a direct listing, direct placement, or direct public offering (DPO).',
              default: undefined,
            },
          ),
          isin: t.Optional(
            t.String({
              example: 'US0378331005',
              description:
                'International Securities Identification Number. This is a unique twelve-digit code that is assigned to every security issuance in the world.',
            }),
          ),
          issuer_name: t.String({ example: 'Apple Inc.', description: 'Name of issuer.' }),
          last_updated: t.Date({
            example: '2023-01-02',
            description: 'The date when the IPO event was last modified.',
          }),
          listing_date: t.Optional(
            t.Date({
              example: '2023-02-01',
              description: 'First trading date for the newly listed entity.',
            }),
          ),
          lot_size: t.Optional(
            t.Number({
              example: 100,
              description:
                'The minimum number of shares that can be bought or sold in a single transaction.',
            }),
          ),
          lowest_offer_price: t.Optional(
            t.Number({
              format: 'float',
              example: 10,
              description:
                'The lowest price within the IPO price range that the company is willing to offer its shares to investors.',
            }),
          ),
          max_shares_offered: t.Optional(
            t.Number({
              example: 1000,
              description:
                'The upper limit of the shares that the company is offering to investors.',
            }),
          ),
          min_shares_offered: t.Optional(
            t.Number({
              example: 1000,
              description:
                'The lower limit of shares that the company is willing to sell in the IPO.',
            }),
          ),
          primary_exchange: t.Optional(
            t.String({
              example: 'XNAS',
              description:
                'Market Identifier Code (MIC) of the primary exchange where the security is listed. The Market Identifier Code (MIC) (ISO 10383) is a unique identification code used to identify securities trading exchanges, regulated and non-regulated trading markets.',
            }),
          ),
          security_description: t.Optional(
            t.String({
              example: 'Ordinary Shares - Class A',
              description: 'Description of the security.',
            }),
          ),
          security_type: t.String({
            example: 'CS',
            description:
              'The classification of the stock. For example, "CS" stands for Common Stock.',
          }),
          shares_outstanding: t.Optional(
            t.Number({
              example: 1000000,
              description:
                'The total number of shares that the company has issued and are held by investors.',
            }),
          ),
          ticker: t.String({ example: 'TSLA', description: 'The ticker symbol of the IPO event.' }),
          total_offer_size: t.Optional(
            t.Number({
              format: 'float',
              example: 1000000,
              description: 'The total amount raised by the company for IPO.',
            }),
          ),
          us_code: t.Optional(
            t.String({
              example: 37833100,
              description:
                'This is a unique nine-character alphanumeric code that identifies a North American financial security for the purposes of facilitating clearing and settlement of trades.',
            }),
          ),
        }),
        { description: 'An array of results containing the requested data.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
  GetEventsParams: t.Object({ id: t.String() }),
  GetEventsQuery: t.Object({ types: t.Optional(t.String()) }),
  GetEventsResponse200: t.Object({
    request_id: t.Optional(t.String({ description: 'A request id assigned by the server.' })),
    results: t.Optional(
      t.Object(
        {
          events: t.Optional(
            t.Array(
              t.Object({
                date: t.Date({ description: 'The date the event took place' }),
                event_type: t.String({ description: 'The type of historical event for the asset' }),
                ticker_change: t.Optional(
                  t.Object(
                    { ticker: t.Optional(t.String({ description: 'A ticker symbol' })) },
                    { description: 'Details about a ticker change' },
                  ),
                ),
              }),
              { description: 'An array of event containing the requested data.' },
            ),
          ),
          name: t.Optional(t.String({ description: 'The name of the asset.' })),
        },
        { description: 'Contains the requested event data for the specified ticker.' },
      ),
    ),
    status: t.Optional(t.String({ description: "The status of this request's response." })),
  }),
} as const

export type VxModel = { [k in keyof typeof VxModel]: UnwrapSchema<(typeof VxModel)[k]> }
