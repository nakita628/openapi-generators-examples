import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AgeBandIdSchema, BandIdSchema } from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        ageBands: Type.Optional(
          Type.Array(
            Type.Object({
              bandId: Type.Optional(AgeBandIdSchema),
              count: Type.Optional(
                Type.Integer({ description: '**number of people** in *this* age band' }),
              ),
            }),
            {
              description:
                '**array of objects** specifying the age bands by which to to filter search results',
            },
          ),
        ),
        currencyCode: Type.Optional(
          Type.String({
            description:
              '**currency code** for the currency in which to display tour grade pricing information',
          }),
        ),
        month: Type.Optional(
          Type.String({
            description:
              '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          }),
        ),
        productCode: Type.Optional(
          Type.String({
            description:
              '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
          }),
        ),
        year: Type.Optional(
          Type.String({
            description:
              '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/availability/dates',
    tbValidator('query', Type.Object({ productCode: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        ageBands: Type.Optional(
          Type.Array(
            Type.Object({
              bandId: Type.Optional(BandIdSchema),
              count: Type.Optional(
                Type.Integer({
                  description: '**numeric count** of number of travelers in *this* age band',
                }),
              ),
            }),
            { description: '**array** of ageBand objects' },
          ),
        ),
        bookingDate: Type.Optional(
          Type.String({
            description:
              '**date** to enquire about available tour grades for *this* product (must be in the future)',
          }),
        ),
        currencyCode: Type.Optional(
          Type.String({
            description:
              '**currency code** for the currency in which to display pricing information',
          }),
        ),
        productCode: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        currencyCode: Type.Optional(
          Type.String({
            description: '**currency code** for the currency in which to display pricing details',
          }),
        ),
        month: Type.Optional(
          Type.String({
            description:
              '**month of year** (as text) by which to filter results (must be in the future)',
          }),
        ),
        productCode: Type.Optional(
          Type.String({
            description:
              '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
          }),
        ),
        year: Type.Optional(
          Type.String({
            description: '**year** (as text) by which to filter results (must be in the future)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/book',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        booker: Type.Optional(
          Type.Object(
            {
              cellPhone: Type.Optional(
                Type.String({
                  description:
                    '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                }),
              ),
              cellPhoneCountryCode: Type.Optional(
                Type.String({
                  description:
                    '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                }),
              ),
              email: Type.Optional(
                Type.String({ description: '**email address** of the primary contact' }),
              ),
              firstname: Type.String({ description: '**first name** of the primary contact\n' }),
              homePhone: Type.Optional(
                Type.String({ description: '**phone number** (home) of the primary contact' }),
              ),
              surname: Type.String({ description: '**surname** of the primary contact' }),
              title: Type.Optional(
                Type.String({ description: '**title** of the primary contact' }),
              ),
            },
            {
              description:
                "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
            },
          ),
        ),
        currencyCode: Type.Optional(
          Type.String({
            description:
              '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
          }),
        ),
        demo: Type.Optional(
          Type.Boolean({
            description:
              '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
          }),
        ),
        items: Type.Optional(
          Type.Array(
            Type.Object({
              bookingQuestionAnswers: Type.Optional(
                Type.Array(
                  Type.Object({
                    answer: Type.Optional(
                      Type.String({
                        description:
                          '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                      }),
                    ),
                    questionId: Type.Optional(
                      Type.Integer({
                        description:
                          '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                      }),
                    ),
                  }),
                  {
                    description:
                      '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                  },
                ),
              ),
              hotelId: Type.Optional(
                Type.String({
                  description:
                    '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                }),
              ),
              languageOptionCode: Type.Optional(
                Type.String({
                  description:
                    '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                }),
              ),
              partnerItemDetail: Type.Optional(
                Type.Object(
                  {
                    distributorItemRef: Type.Optional(
                      Type.String({
                        description:
                          "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                      }),
                    ),
                  },
                  { description: '**object** containing partner details at a per-item level' },
                ),
              ),
              pickupPoint: Type.Optional(
                Type.String({
                  description:
                    "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                }),
              ),
              productCode: Type.Optional(
                Type.String({
                  description: '**unique alphanumeric identifier** of the product to be booked',
                }),
              ),
              specialRequirements: Type.Optional(
                Type.String({
                  description:
                    '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                }),
              ),
              tourGradeCode: Type.Optional(
                Type.String({
                  description:
                    "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                }),
              ),
              travelDate: Type.Optional(
                Type.String({
                  description: '**date** of travel for the item in format yyyy-mm-dd',
                }),
              ),
              travellers: Type.Optional(
                Type.Array(
                  Type.Object({
                    bandId: Type.Optional(BandIdSchema),
                    firstname: Type.Optional(
                      Type.String({ description: '**first name** of *this* traveller' }),
                    ),
                    leadTraveller: Type.Optional(
                      Type.Boolean({
                        description: '**indicator**: `true` if this traveler is the lead traveler',
                      }),
                    ),
                    surname: Type.Optional(
                      Type.String({ description: '**surname** of *this* traveler' }),
                    ),
                    title: Type.Optional(
                      Type.String({
                        description:
                          "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                      }),
                    ),
                  }),
                  {
                    description:
                      '**array** of traveler names, details and whether they are the lead traveller',
                  },
                ),
              ),
            }),
            { description: '**array** of items to be booked' },
          ),
        ),
        partnerDetail: Type.Optional(
          Type.Object(
            {
              distributorRef: Type.Optional(
                Type.String({
                  description:
                    "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
                }),
              ),
            },
            {
              description:
                'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/calculateprice',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        currencyCode: Type.Optional(
          Type.String({
            description: '**currency code** for the currency in which to display pricing details',
          }),
        ),
        items: Type.Optional(
          Type.Array(
            Type.Object({
              productCode: Type.Optional(
                Type.String({
                  description:
                    '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                }),
              ),
              tourGradeCode: Type.Optional(
                Type.String({
                  description:
                    '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                }),
              ),
              travelDate: Type.Optional(
                Type.String({
                  description:
                    '**date** for which to calculate the total price (must be in the future)',
                }),
              ),
              travellers: Type.Optional(
                Type.Array(Type.Object({ bandId: Type.Optional(BandIdSchema) }), {
                  description:
                    '**array of objects** detailing the age bands for which to calculate the total price',
                }),
              ),
            }),
            { description: '**array** of travel detail objects' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/hotels',
    tbValidator(
      'query',
      Type.Object({
        productCode: Type.Optional(Type.String()),
        destId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    tbValidator(
      'query',
      Type.Object({
        voucherKey: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        itineraryOrItemId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    tbValidator(
      'query',
      Type.Object({
        voucherKey: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        itemId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        bookingDate: Type.Optional(
          Type.String({
            description:
              '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
          }),
        ),
        currencyCode: Type.Optional(
          Type.String({
            description:
              '**currency code** of the currency in which to display pricing information',
          }),
        ),
        productCode: Type.Optional(
          Type.String({
            description:
              '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
          }),
        ),
        tourGradeCode: Type.Optional(
          Type.String({
            description:
              '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          bookingDateFrom: Type.Optional(
            Type.String({
              description: '**earliest date** for *this* booking (must be in the future)',
            }),
          ),
          bookingDateTo: Type.Optional(
            Type.String({
              description: '**latest date** for *this* booking (must be in the future)',
            }),
          ),
          distributorItemRefs: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            }),
          ),
          distributorRefs: Type.Optional(
            Type.Array(Type.String(), {
              description: '**array** of partner-defined distributor reference identifiers',
            }),
          ),
          itemIds: Type.Optional(
            Type.Array(Type.Integer({ description: '**numeric item identifier**' }), {
              description: '**array** of item identifiers to check',
            }),
          ),
          leadFirstName: Type.Optional(
            Type.String({ description: '**first name** of the lead traveler' }),
          ),
          leadSurname: Type.Optional(
            Type.String({ description: '**surname** of the lead traveler' }),
          ),
          test: Type.Optional(
            Type.Boolean({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
            }),
          ),
        },
        { description: '**note**: all items are optional, but at least one needs to be included' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status/items',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          bookingDateFrom: Type.Optional(
            Type.String({
              description:
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
            }),
          ),
          bookingDateTo: Type.Optional(
            Type.String({
              description:
                '**latest date** for when the booking(s) in question were made (must be in the future)',
            }),
          ),
          distributorItemRefs: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
            }),
          ),
          distributorRefs: Type.Optional(
            Type.Array(Type.String(), {
              description: '**array** of partner-defined distributor reference identifiers',
            }),
          ),
          itemIds: Type.Optional(
            Type.Array(Type.Integer({ description: '**numeric item identifier**' }), {
              description:
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
            }),
          ),
          leadFirstName: Type.Optional(
            Type.String({ description: '**first name** of the lead traveler' }),
          ),
          leadSurname: Type.Optional(
            Type.String({ description: '**surname** of the lead traveler' }),
          ),
          test: Type.Optional(
            Type.Boolean({
              description:
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
            }),
          ),
        },
        { description: '**note**: all items are optional, but at least one needs to be included' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/voucher',
    tbValidator(
      'query',
      Type.Object({
        leadLastName: Type.Optional(Type.String()),
        itemId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        embeddedResources: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        voucherKey: Type.Optional(
          Type.String({
            examples: [
              '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
            ],
          }),
        ),
        fullHTML: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mobileVoucher: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
