import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  sValidator(
    'query',
    v.object({
      affiliateId: v.optional(v.string(), 'MNF'),
      sc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  ),
  sValidator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  sValidator(
    'json',
    v.pipe(
      v.looseObject({
        clientProfileData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                corporateDocument: v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate document, if the customer is a legal entity.'),
                ),
                corporateName: v.pipe(
                  v.nullable(v.string()),
                  v.description('Company name, if the customer is a legal entity.'),
                ),
                corporatePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate phone number, if the customer is a legal entity.'),
                ),
                customerClass: v.pipe(v.nullable(v.string()), v.description('Customer class.')),
                document: v.pipe(
                  v.string(),
                  v.description('Document informed by the customer.'),
                  v.metadata({ examples: ['12345678900'] }),
                ),
                documentType: v.pipe(
                  v.string(),
                  v.description('Type of the document informed by the customer.'),
                  v.metadata({ examples: ['cpf'] }),
                ),
                email: v.pipe(
                  v.string(),
                  v.description('Email address.'),
                  v.metadata({ examples: ['clark.kent@example.com'] }),
                ),
                firstName: v.pipe(
                  v.string(),
                  v.description('First name.'),
                  v.metadata({ examples: ['Clark'] }),
                ),
                isCorporate: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether the customer is a legal entity.'),
                ),
                lastName: v.pipe(
                  v.string(),
                  v.description('Last name.'),
                  v.metadata({ examples: ['Kent'] }),
                ),
                phone: v.pipe(
                  v.string(),
                  v.description('Phone number.'),
                  v.metadata({ examples: ['+552199999999'] }),
                ),
                profileCompleteOnLoading: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether profile is complete on loading.'),
                ),
                profileErrorOnLoading: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates whether profile presents error on loading.'),
                ),
                stateInscription: v.pipe(
                  v.nullable(v.string()),
                  v.description('State inscription, if the customer is a legal entity.'),
                ),
                tradeName: v.pipe(
                  v.nullable(v.string()),
                  v.description('Trade name, if the customer is a legal entity.'),
                ),
              }),
            ),
            v.description("Customer's profile information."),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            ),
            v.metadata({ examples: ['BRA'] }),
          ),
        ),
        geoCoordinates: v.pipe(
          v.optional(
            v.array(v.pipe(v.number(), v.metadata({ examples: [-47.924747467041016] }))),
            [-47.924747467041016, -15.832582473754883],
          ),
          v.description(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
        ),
        isCheckedIn: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether order is checked in.'),
        ),
        items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The SKU ID.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  quantity: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  seller: v.pipe(
                    v.string(),
                    v.description(
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    ),
                    v.metadata({ examples: ['1'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Array containing information about the SKUs inside the cart to be simulated.',
            ),
          ),
        ),
        marketingData: v.optional(
          v.pipe(
            v.object({
              coupon: v.pipe(
                v.optional(v.string(), 'free-shipping'),
                v.description(
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                ),
              ),
              utmCampaign: v.pipe(
                v.optional(v.string(), 'Black friday'),
                v.description('UTM campaign'),
              ),
              utmMedium: v.pipe(v.optional(v.string(), 'CPC'), v.description('UTM medium.')),
              utmSource: v.pipe(v.optional(v.string(), 'Facebook'), v.description('UTM source.')),
              utmiCampaign: v.pipe(
                v.optional(v.string(), 'utmi_campaign-example'),
                v.description('utmi_campaign (internal utm).'),
              ),
              utmiPage: v.pipe(
                v.optional(v.string(), 'utmi_page-example'),
                v.description('utmi_page (internal utm).'),
              ),
              utmiPart: v.pipe(
                v.optional(v.string(), 'utmi_part-example'),
                v.description('utmi_part (internal utm).'),
              ),
            }),
            v.description(
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
            ),
          ),
        ),
        postalCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Postal code.'),
            v.metadata({ examples: ['12345-000'] }),
          ),
        ),
        selectedSla: v.optional(
          v.pipe(
            v.string(),
            v.description('SLA selected by the customer.'),
            v.metadata({ examples: ['Normal'] }),
          ),
        ),
        storeId: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the store.'))),
      }),
      v.check((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
