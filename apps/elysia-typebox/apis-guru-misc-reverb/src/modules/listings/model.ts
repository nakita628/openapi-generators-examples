import { t, type UnwrapSchema } from 'elysia'

export const ListingsModel = {
  getListingsQuery: t.Object({
    query: t.Optional(t.String()),
    auction_price_max: t.Optional(t.Number({ format: 'float' })),
    category: t.Optional(t.String()),
    product_type: t.Optional(t.String()),
    conditions: t.Optional(t.Array(t.String())),
    decade: t.Optional(t.String()),
    finish: t.Optional(t.String()),
    handmade: t.Optional(t.Boolean()),
    item_city: t.Optional(t.String()),
    item_country: t.Optional(t.String()),
    item_region: t.Optional(t.String()),
    item_state: t.Optional(t.String()),
    make: t.Optional(t.Array(t.String())),
    model: t.Optional(t.String()),
    must_not: t.Optional(t.String()),
    price_max: t.Optional(t.Number({ format: 'float' })),
    price_min: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(t.String()),
    year_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accepts_gift_cards: t.Optional(t.Boolean()),
    preferred_seller: t.Optional(t.Boolean()),
    shop: t.Optional(t.String()),
    shop_id: t.Optional(t.String()),
    listing_type: t.Optional(t.String()),
    ships_to: t.Optional(t.String()),
    exclude_auctions: t.Optional(t.Boolean()),
    accepts_payment_plans: t.Optional(t.Boolean()),
    watchers_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    not_ids: t.Optional(t.Array(t.String())),
    local_pickup: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postListingsBody: t.Object({
    categories: t.Optional(
      t.Array(
        t.Object({
          uuid: t.Optional(t.String({ description: 'UUID of the category for this listing.' })),
        }),
      ),
    ),
    condition: t.Optional(
      t.Object(
        {
          uuid: t.UnionEnum(
            [
              'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
              '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
              '98777886-76d0-44c8-865e-bb40e669e934',
              'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
              'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
              'df268ad1-c462-4ba6-b6db-e007e23922ea',
              'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
              '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
              '9225283f-60c2-4413-ad18-1f5eba7a856f',
              '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
            ],
            { description: 'Condition UUID', default: undefined },
          ),
        },
        { description: 'Condition' },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'Product description. Please keep formatting to a minimum.' }),
    ),
    exclusive_channel: t.Optional(
      t.UnionEnum(['seller_site', 'reverb', 'none'], {
        description:
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        default: undefined,
      }),
    ),
    finish: t.Optional(t.String({ description: "Finish, e.g. 'Sunburst'" })),
    has_inventory: t.Optional(t.Boolean({ description: 'Set true if selling more than one' })),
    inventory: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of items available for sale. Reverb will increment and decrement automatically.',
      }),
    ),
    location: t.Optional(
      t.Object({
        country_code: t.Optional(t.String({ description: 'Ex: US' })),
        locality: t.Optional(t.String({ description: 'Ex: Chicago' })),
        region: t.Optional(t.String({ description: 'Ex: IL' })),
      }),
    ),
    make: t.Optional(t.String({ description: 'ex: Fender, Gibson' })),
    model: t.Optional(t.String({ description: 'ex: Stratocaster, SG' })),
    multi_item: t.Optional(
      t.Boolean({
        description: 'Specifies if the listing is a bundle of multiple individual items',
      }),
    ),
    offers_enabled: t.Optional(
      t.Boolean({ description: 'Whether the listing accepts negotiated offers (default: true)' }),
    ),
    origin_country_code: t.Optional(
      t.String({ description: 'Country of origin/manufacture, ISO code (e.g: US)' }),
    ),
    photos: t.Optional(
      t.Array(t.String(), {
        description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
      }),
    ),
    preorder_info: t.Optional(
      t.Object(
        {
          lead_time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
            }),
          ),
          lead_time_unit: t.UnionEnum(['days', 'weeks'], {
            description: 'The unit of time which lead_time is measured in',
            default: undefined,
          }),
          ship_date: t.Optional(
            t.String({
              description:
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
            }),
          ),
        },
        {
          description:
            'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        },
      ),
    ),
    price: t.Optional(
      t.Object({
        amount: t.String({
          description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
        }),
        currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
          description: 'The currency the money will be expressed in',
          default: undefined,
        }),
      }),
    ),
    prop_65_warning: t.Optional(
      t.String({
        description:
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      }),
    ),
    publish: t.Optional(t.Boolean({ description: 'Publish your listing if draft' })),
    seller: t.Optional(t.Object({ paypal_email: t.Optional(t.String()) })),
    seller_cost: t.Optional(
      t.String({
        description:
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      }),
    ),
    shipping: t.Optional(
      t.Object({
        local: t.Optional(t.Boolean({ description: 'True if you offer local pickup' })),
        rates: t.Optional(
          t.Array(
            t.Object({
              rate: t.Optional(
                t.Object({
                  amount: t.String({
                    description:
                      'The amount of money being expressed, as a POSIX-compliant decimal number',
                  }),
                  currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
                    description: 'The currency the money will be expressed in',
                    default: undefined,
                  }),
                }),
              ),
              region_code: t.Optional(
                t.String({
                  description:
                    'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                }),
              ),
            }),
            { description: 'List of shipping rates. Set to null to clear rates.' },
          ),
        ),
      }),
    ),
    shipping_profile_id: t.Optional(t.String({ description: "id of a shop's shipping profile" })),
    shipping_profile_name: t.Optional(
      t.String({
        description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      }),
    ),
    sku: t.Optional(t.String({ description: 'Unique identifier for product' })),
    sold_as_is: t.Optional(
      t.Boolean({ description: 'This item is sold As-Is and cannot be returned' }),
    ),
    storage_location: t.Optional(
      t.String({
        description:
          'Internal note used by sellers to back reference their catalog system when entering a listing',
      }),
    ),
    tax_exempt: t.Optional(t.Boolean({ description: 'Listing is exempt from taxes / VAT' })),
    title: t.Optional(t.String({ description: 'Title of your listing' })),
    upc: t.Optional(t.String({ description: 'Valid UPC code' })),
    upc_does_not_apply: t.Optional(
      t.Boolean({
        description:
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
      }),
    ),
    videos: t.Optional(
      t.Array(t.Object({ link: t.String({ description: 'Valid YouTube url' }) }), {
        description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED',
      }),
    ),
    year: t.Optional(
      t.String({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' }),
    ),
  }),
  getListingsAllQuery: t.Object({
    query: t.Optional(t.String()),
    auction_price_max: t.Optional(t.Number({ format: 'float' })),
    category: t.Optional(t.String()),
    product_type: t.Optional(t.String()),
    conditions: t.Optional(t.Array(t.String())),
    decade: t.Optional(t.String()),
    finish: t.Optional(t.String()),
    handmade: t.Optional(t.Boolean()),
    item_city: t.Optional(t.String()),
    item_country: t.Optional(t.String()),
    item_region: t.Optional(t.String()),
    item_state: t.Optional(t.String()),
    make: t.Optional(t.Array(t.String())),
    model: t.Optional(t.String()),
    must_not: t.Optional(t.String()),
    price_max: t.Optional(t.Number({ format: 'float' })),
    price_min: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(t.String()),
    year_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accepts_gift_cards: t.Optional(t.Boolean()),
    preferred_seller: t.Optional(t.Boolean()),
    shop: t.Optional(t.String()),
    shop_id: t.Optional(t.String()),
    listing_type: t.Optional(t.String()),
    ships_to: t.Optional(t.String()),
    exclude_auctions: t.Optional(t.Boolean()),
    accepts_payment_plans: t.Optional(t.Boolean()),
    watchers_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    not_ids: t.Optional(t.Array(t.String())),
    local_pickup: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getListingsByListing_idNegotiationParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idOfferParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idOfferBody: t.Object({
    message: t.Optional(t.String({ description: 'Message to include with counter offer' })),
    price: t.String({ description: 'Offer price' }),
    shipping_price: t.Optional(t.String({ description: 'Shipping price (sellers only)' })),
  }),
  getListingsByListing_idBumpParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idBumpByBudget_typeParams: t.Object({
    listing_id: t.String(),
    budget_type: t.String(),
  }),
  postListingsByListing_idConversationsParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idConversationsBody: t.Object({ body: t.String() }),
  getListingsByListing_idImagesParams: t.Object({ listing_id: t.String() }),
  deleteListingsByListing_idImagesByImage_idParams: t.Object({
    listing_id: t.String(),
    image_id: t.String(),
  }),
  getListingsByListing_idSalesParams: t.Object({ listing_id: t.String() }),
  getListingsByListing_idParams: t.Object({ listing_id: t.String() }),
  putListingsByListing_idParams: t.Object({ listing_id: t.String() }),
  putListingsByListing_idBody: t.Object({
    categories: t.Optional(
      t.Array(
        t.Object({
          uuid: t.Optional(t.String({ description: 'UUID of the category for this listing.' })),
        }),
      ),
    ),
    condition: t.Optional(
      t.Object(
        {
          uuid: t.UnionEnum(
            [
              'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
              '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
              '98777886-76d0-44c8-865e-bb40e669e934',
              'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
              'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
              'df268ad1-c462-4ba6-b6db-e007e23922ea',
              'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
              '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
              '9225283f-60c2-4413-ad18-1f5eba7a856f',
              '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
            ],
            { description: 'Condition UUID', default: undefined },
          ),
        },
        { description: 'Condition' },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'Product description. Please keep formatting to a minimum.' }),
    ),
    exclusive_channel: t.Optional(
      t.UnionEnum(['seller_site', 'reverb', 'none'], {
        description:
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        default: undefined,
      }),
    ),
    finish: t.Optional(t.String({ description: "Finish, e.g. 'Sunburst'" })),
    has_inventory: t.Optional(t.Boolean({ description: 'Set true if selling more than one' })),
    inventory: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of items available for sale. Reverb will increment and decrement automatically.',
      }),
    ),
    location: t.Optional(
      t.Object({
        country_code: t.Optional(t.String({ description: 'Ex: US' })),
        locality: t.Optional(t.String({ description: 'Ex: Chicago' })),
        region: t.Optional(t.String({ description: 'Ex: IL' })),
      }),
    ),
    make: t.Optional(t.String({ description: 'ex: Fender, Gibson' })),
    model: t.Optional(t.String({ description: 'ex: Stratocaster, SG' })),
    multi_item: t.Optional(
      t.Boolean({
        description: 'Specifies if the listing is a bundle of multiple individual items',
      }),
    ),
    offers_enabled: t.Optional(
      t.Boolean({ description: 'Whether the listing accepts negotiated offers (default: true)' }),
    ),
    origin_country_code: t.Optional(
      t.String({ description: 'Country of origin/manufacture, ISO code (e.g: US)' }),
    ),
    photos: t.Optional(
      t.Array(t.String(), {
        description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
      }),
    ),
    preorder_info: t.Optional(
      t.Object(
        {
          lead_time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
            }),
          ),
          lead_time_unit: t.UnionEnum(['days', 'weeks'], {
            description: 'The unit of time which lead_time is measured in',
            default: undefined,
          }),
          ship_date: t.Optional(
            t.String({
              description:
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
            }),
          ),
        },
        {
          description:
            'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        },
      ),
    ),
    price: t.Optional(
      t.Object({
        amount: t.String({
          description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
        }),
        currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
          description: 'The currency the money will be expressed in',
          default: undefined,
        }),
      }),
    ),
    prop_65_warning: t.Optional(
      t.String({
        description:
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      }),
    ),
    publish: t.Optional(t.Boolean({ description: 'Publish your listing if draft' })),
    seller: t.Optional(t.Object({ paypal_email: t.Optional(t.String()) })),
    seller_cost: t.Optional(
      t.String({
        description:
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      }),
    ),
    shipping: t.Optional(
      t.Object({
        local: t.Optional(t.Boolean({ description: 'True if you offer local pickup' })),
        rates: t.Optional(
          t.Array(
            t.Object({
              rate: t.Optional(
                t.Object({
                  amount: t.String({
                    description:
                      'The amount of money being expressed, as a POSIX-compliant decimal number',
                  }),
                  currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
                    description: 'The currency the money will be expressed in',
                    default: undefined,
                  }),
                }),
              ),
              region_code: t.Optional(
                t.String({
                  description:
                    'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                }),
              ),
            }),
            { description: 'List of shipping rates. Set to null to clear rates.' },
          ),
        ),
      }),
    ),
    shipping_profile_id: t.Optional(t.String({ description: "id of a shop's shipping profile" })),
    shipping_profile_name: t.Optional(
      t.String({
        description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      }),
    ),
    sku: t.Optional(t.String({ description: 'Unique identifier for product' })),
    sold_as_is: t.Optional(
      t.Boolean({ description: 'This item is sold As-Is and cannot be returned' }),
    ),
    storage_location: t.Optional(
      t.String({
        description:
          'Internal note used by sellers to back reference their catalog system when entering a listing',
      }),
    ),
    tax_exempt: t.Optional(t.Boolean({ description: 'Listing is exempt from taxes / VAT' })),
    title: t.Optional(t.String({ description: 'Title of your listing' })),
    upc: t.Optional(t.String({ description: 'Valid UPC code' })),
    upc_does_not_apply: t.Optional(
      t.Boolean({
        description:
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
      }),
    ),
    videos: t.Optional(
      t.Array(t.Object({ link: t.String({ description: 'Valid YouTube url' }) }), {
        description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED',
      }),
    ),
    year: t.Optional(
      t.String({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' }),
    ),
  }),
  deleteListingsByListing_idParams: t.Object({ listing_id: t.String() }),
  getListingsByListing_idEditParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idFlagParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idFlagBody: t.Object({
    description: t.Optional(
      t.String({
        description: 'User input description specifying what is flag-worthy about this listing',
      }),
    ),
    reason: t.String({
      description:
        "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
    }),
  }),
  getListingsByListing_idReviewsParams: t.Object({ listing_id: t.String() }),
  postListingsByListing_idReviewsParams: t.Object({ listing_id: t.String() }),
  getListingsByListing_idSimilar_listingsParams: t.Object({ listing_id: t.String() }),
} as const

export type ListingsModel = {
  [k in keyof typeof ListingsModel]: UnwrapSchema<(typeof ListingsModel)[k]>
}
