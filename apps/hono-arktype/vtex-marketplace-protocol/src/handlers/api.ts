import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  sValidator(
    'query',
    type({
      'affiliateId?': 'string',
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  sValidator(
    'json',
    type({
      'clientProfileData?': type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        'customerClass?': type('string | null').describe('Customer class.'),
        'document?': type('string').describe('Document informed by the customer.'),
        'documentType?': type('string').describe('Type of the document informed by the customer.'),
        'email?': type('string').describe('Email address.'),
        'firstName?': type('string').describe('First name.'),
        'isCorporate?': type('boolean').describe(
          'Indicates whether the customer is a legal entity.',
        ),
        'lastName?': type('string').describe('Last name.'),
        'phone?': type('string').describe('Phone number.'),
        'profileCompleteOnLoading?': type('boolean').describe(
          'Indicates whether profile is complete on loading.',
        ),
        'profileErrorOnLoading?': type('boolean | null').describe(
          'Indicates whether profile presents error on loading.',
        ),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
      ),
      'geoCoordinates?': type('number[]').describe(
        'Array containing two floats with geocoordinates, first longitude, then latitude.',
      ),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'items?': type(
        type({
          'id?': type('string').describe('The SKU ID.'),
          'quantity?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The quantity of items of this specific SKU in the cart to be simulated.'),
          'seller?': type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
        }),
      )
        .array()
        .describe('Array containing information about the SKUs inside the cart to be simulated.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'postalCode?': type('string').describe('Postal code.'),
      'selectedSla?': type('string').describe('SLA selected by the customer.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      id: 'unknown',
      quantity: 'unknown',
      seller: 'unknown',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
