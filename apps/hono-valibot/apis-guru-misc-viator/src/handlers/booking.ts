import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AgeBandIdSchema, BandIdSchema } from '../components'

export const bookingHandler = new Hono()
  .post(
    '/booking/availability',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ageBands: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bandId: AgeBandIdSchema,
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**number of people** in *this* age band'),
                  ),
                }),
              ),
            ),
            v.description(
              '**array of objects** specifying the age bands by which to to filter search results',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display tour grade pricing information',
            ),
          ),
          month: v.pipe(
            v.string(),
            v.description(
              '**month component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**unique alphanumeric identifier** of the product for which you wish to retrieve tour grade availability information',
            ),
          ),
          year: v.pipe(
            v.string(),
            v.description(
              '**year component** (text format) of the start of the date range for which to retrieve tour grade availability information (must be in the future)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/availability/dates',
    sValidator('query', v.partial(v.object({ productCode: v.string() }))),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ageBands: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bandId: BandIdSchema,
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('**numeric count** of number of travelers in *this* age band'),
                  ),
                }),
              ),
            ),
            v.description('**array** of ageBand objects'),
          ),
          bookingDate: v.pipe(
            v.string(),
            v.description(
              '**date** to enquire about available tour grades for *this* product (must be in the future)',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency in which to display pricing information',
            ),
          ),
          productCode: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/availability/tourgrades/pricingmatrix',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display pricing details'),
          ),
          month: v.pipe(
            v.string(),
            v.description(
              '**month of year** (as text) by which to filter results (must be in the future)',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**alphanumeric identifier** of product about which to retrieve tour grade and pricing information',
            ),
          ),
          year: v.pipe(
            v.string(),
            v.description('**year** (as text) by which to filter results (must be in the future)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/book',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          booker: v.pipe(
            v.object({
              cellPhone: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**telephone number** of the lead traveler\n\n**Note**:\n\n  * Must be included to enable CLC communications\n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  ),
                ),
              ),
              cellPhoneCountryCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '**country code** for the telephone number of the lead traveler\n\n**Note**: \n\n  * Must be included to enable CLC communications. \n  * See [Supplier communications](#section/Merchant-APIs/Supplier-communications) for more information\n',
                  ),
                ),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description('**email address** of the primary contact')),
              ),
              firstname: v.pipe(
                v.string(),
                v.description('**first name** of the primary contact\n'),
              ),
              homePhone: v.optional(
                v.pipe(v.string(), v.description('**phone number** (home) of the primary contact')),
              ),
              surname: v.pipe(v.string(), v.description('**surname** of the primary contact')),
              title: v.optional(
                v.pipe(v.string(), v.description('**title** of the primary contact')),
              ),
            }),
            v.description(
              "**object** containing details about the primary contact (**note**: this contact needn't be a traveller)",
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** for the currency the booking will be submitted in (you will be billed in this currency)',
            ),
          ),
          demo: v.pipe(
            v.boolean(),
            v.description(
              '**specifier**: `true` if this is a *demo* booking only (demos do not send any notifications, are automatically confirmed and OnRequest products become freesale products. Default value is true. Production must have `demo` set to `false`.',
            ),
          ),
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bookingQuestionAnswers: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          answer: v.pipe(
                            v.string(),
                            v.description(
                              '**answer** to the question for the `questionId` listed (recommended length for the answer is 500 characters)\n\n**Note**: To specify answers for each traveler, separate the values with a comma as in the per_person_booking_questions request example\n',
                            ),
                          ),
                          questionId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              '**numeric identifier** for the question (**note**: `questionId` can be retrieved from the [/product](#operation/product) service)',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of objects containing booking questions and the answers provided for them for *this* product\n- If a booking question is available in the `bookingQuestions` array in the response from [/product](#operation/product) for *this* product, the matching `bookingQuestionAnswers` must be passed to *this* service. \n- If a product does not have any booking questions, you can omit the `bookingQuestionAnswers` array in your request. \n- Any invalid or unrequired booking-question answers that are passed to *this* service will be ignored (and, no exceptions will be raised) \n- You will need to include this array if [/product](#operation/product) returns any questions in the `bookingQuestions` array.\n',
                    ),
                  ),
                  hotelId: v.pipe(
                    v.string(),
                    v.description(
                      '**specifer** of the hotel\nIf [/product](#operation/product) returns `hotelPickup`: `true` and a list of hotels is available for *this* product in [/booking/hotels](#operation/bookingHotels), a `hotelId` must be captured (as per the hotel service id field); or, use an alternative `hotelId`, such as:\n \n - `"notBooked"`: the customer has not yet booked their hotel\n - `"notListed"`: the customer\'s hotel is not listed\n\n If the customer chooses one of these options, the product supplier may need to correspond with the user to find out their pick-up location. The best way to do this is by enabling [Closed-Loop-Communication (CLC)](#section/Merchant-APIs/Supplier-communications).\n',
                    ),
                  ),
                  languageOptionCode: v.pipe(
                    v.string(),
                    v.description(
                      '**specifier** of language service provided for this product that has been chosen for this booking (usually in the format langcode/Service eg en/SERVICE_GUIDE. If the product details service [/product](#operation/product) for the product returns a langService, this must be provided.)',
                    ),
                  ),
                  partnerItemDetail: v.pipe(
                    v.partial(
                      v.object({
                        distributorItemRef: v.pipe(
                          v.string(),
                          v.description(
                            "**unique alphanumeric code** for the order ('itinerary') (merchant API partners must pass a `distributorItemRef` into the `partnerItemDetails` object for each item in *this* object\n- this code can be any alphanumeric string and is defined by the distributor\n",
                          ),
                        ),
                      }),
                    ),
                    v.description('**object** containing partner details at a per-item level'),
                  ),
                  pickupPoint: v.pipe(
                    v.string(),
                    v.description(
                      "**details** about the hotel pick-up point (must be provided if the `hotelId` selected by the user is `'notListed'` or if no hotels are returned for *this* product in [/booking/hotels](#operation/bookingHotels) where `hotelPickup` is `true`.",
                    ),
                  ),
                  productCode: v.pipe(
                    v.string(),
                    v.description('**unique alphanumeric identifier** of the product to be booked'),
                  ),
                  specialRequirements: v.pipe(
                    v.string(),
                    v.description(
                      '**text field** to capture any additional requirements for the booking, such as dietary requirements or if a wheelchair is required',
                    ),
                  ),
                  tourGradeCode: v.pipe(
                    v.string(),
                    v.description(
                      "**specifier** of the tour grade to be booked (if tour grades are supplied in [/product](#operation/product), you must allow the customer to select a tour grade code. If no tour grades are available for *this* product, set this to `'DEFAULT'`.)",
                    ),
                  ),
                  travelDate: v.pipe(
                    v.string(),
                    v.description('**date** of travel for the item in format yyyy-mm-dd'),
                  ),
                  travellers: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          bandId: BandIdSchema,
                          firstname: v.pipe(
                            v.string(),
                            v.description('**first name** of *this* traveller'),
                          ),
                          leadTraveller: v.pipe(
                            v.boolean(),
                            v.description(
                              '**indicator**: `true` if this traveler is the lead traveler',
                            ),
                          ),
                          surname: v.pipe(
                            v.string(),
                            v.description('**surname** of *this* traveler'),
                          ),
                          title: v.pipe(
                            v.string(),
                            v.description(
                              "**title** of the traveler (e.g `'Mr'`, `'Mrs'`, `'Ms'`, `'Miss'`, `'Mstr'`, `'Dr'`)",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '**array** of traveler names, details and whether they are the lead traveller',
                    ),
                  ),
                }),
              ),
            ),
            v.description('**array** of items to be booked'),
          ),
          partnerDetail: v.pipe(
            v.partial(
              v.object({
                distributorRef: v.pipe(
                  v.string(),
                  v.description(
                    "**unique alphanumeric reference code** for the distributor\n- Merchant API partners must pass a `distributorRef` at the order (A.K.A. 'itinerary') level in the `partnerDetail` object. The `distributorRef` passed must be alphanumeric and unique to bookings made by the merchant.\n- Passing an existing `distributorRef`: If an existing `distributorRef` is passed, the booking with the matching `distributorRef` will be returned in the response and a new booking will not be made. The fields in the response are identical to the response for a new booking.\n",
                  ),
                ),
              }),
            ),
            v.description(
              'Applicable only for extra partner detail for either partner or merchant partner for sending partner specific information\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/calculateprice',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          currencyCode: v.pipe(
            v.string(),
            v.description('**currency code** for the currency in which to display pricing details'),
          ),
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  productCode: v.pipe(
                    v.string(),
                    v.description(
                      '**unique alphanumeric identifier** of the product the total price for which you which to calculate',
                    ),
                  ),
                  tourGradeCode: v.pipe(
                    v.string(),
                    v.description(
                      '**alphanumeric identifier** for the tour grade for which to calculate the total price',
                    ),
                  ),
                  travelDate: v.pipe(
                    v.string(),
                    v.description(
                      '**date** for which to calculate the total price (must be in the future)',
                    ),
                  ),
                  travellers: v.pipe(
                    v.array(v.partial(v.object({ bandId: BandIdSchema }))),
                    v.description(
                      '**array of objects** detailing the age bands for which to calculate the total price',
                    ),
                  ),
                }),
              ),
            ),
            v.description('**array** of travel detail objects'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/hotels',
    sValidator(
      'query',
      v.partial(
        v.object({
          productCode: v.string(),
          destId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/mybookings',
    sValidator(
      'query',
      v.partial(
        v.object({ voucherKey: v.string(), email: v.string(), itineraryOrItemId: v.string() }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/pastbooking',
    sValidator(
      'query',
      v.partial(v.object({ voucherKey: v.string(), email: v.string(), itemId: v.string() })),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/pricingmatrix',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          bookingDate: v.pipe(
            v.string(),
            v.description(
              '**date** for which to retrieve pricing data  (must be in the future) (**note**: this is an optional parameter for normal products; if the date is *not* provided then the nearest available date is determined)',
            ),
          ),
          currencyCode: v.pipe(
            v.string(),
            v.description(
              '**currency code** of the currency in which to display pricing information',
            ),
          ),
          productCode: v.pipe(
            v.string(),
            v.description(
              '**unique alphanumeric identifier** of the product for which to retrieve the pricing matrix',
            ),
          ),
          tourGradeCode: v.pipe(
            v.string(),
            v.description(
              '**alphanumeric identifier** of the product tour grade for which to retrieve the pricing matrix',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            bookingDateFrom: v.pipe(
              v.string(),
              v.description('**earliest date** for *this* booking (must be in the future)'),
            ),
            bookingDateTo: v.pipe(
              v.string(),
              v.description('**latest date** for *this* booking (must be in the future)'),
            ),
            distributorItemRefs: v.pipe(
              v.array(v.string()),
              v.description(
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              ),
            ),
            distributorRefs: v.pipe(
              v.array(v.string()),
              v.description('**array** of partner-defined distributor reference identifiers'),
            ),
            itemIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric item identifier**'),
                ),
              ),
              v.description('**array** of item identifiers to check'),
            ),
            leadFirstName: v.pipe(v.string(), v.description('**first name** of the lead traveler')),
            leadSurname: v.pipe(v.string(), v.description('**surname** of the lead traveler')),
            test: v.pipe(
              v.boolean(),
              v.description(
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only (recommended for testing)\n- `false`: (default)\n',
              ),
            ),
          }),
        ),
        v.description('**note**: all items are optional, but at least one needs to be included'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/booking/status/items',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            bookingDateFrom: v.pipe(
              v.string(),
              v.description(
                '**earliest date** for when the booking(s) in question were made (must be in the future)',
              ),
            ),
            bookingDateTo: v.pipe(
              v.string(),
              v.description(
                '**latest date** for when the booking(s) in question were made (must be in the future)',
              ),
            ),
            distributorItemRefs: v.pipe(
              v.array(v.string()),
              v.description(
                "**array** of partner-defined distributor item reference identifiers e.g. `['refItem1','refItem2','refItem3']`",
              ),
            ),
            distributorRefs: v.pipe(
              v.array(v.string()),
              v.description('**array** of partner-defined distributor reference identifiers'),
            ),
            itemIds: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('**numeric item identifier**'),
                ),
              ),
              v.description(
                '**array** of booking-reference numbers to check\n\n `itemId` (booking-reference provided by Viator). For more information, see [Booking references](#section/Key-concepts/Booking-references)\n',
              ),
            ),
            leadFirstName: v.pipe(v.string(), v.description('**first name** of the lead traveler')),
            leadSurname: v.pipe(v.string(), v.description('**surname** of the lead traveler')),
            test: v.pipe(
              v.boolean(),
              v.description(
                '**specifier**:\n- `true`: bypass the poll limit in the prelive environment only\n- `false`: (default) make a *real* booking, not a test\n',
              ),
            ),
          }),
        ),
        v.description('**note**: all items are optional, but at least one needs to be included'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/booking/voucher',
    sValidator(
      'query',
      v.partial(
        v.object({
          leadLastName: v.string(),
          itemId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          embeddedResources: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          voucherKey: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '3299307:93c7f36a56b18ba1068787ba7fb7988da5c8ad08db77604110141ff21498603e:600033670',
              ],
            }),
          ),
          fullHTML: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          mobileVoucher: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
