import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  tbValidator(
    'query',
    Type.Object({
      affiliateId: Type.Optional(Type.String({ default: 'MNF' })),
      sc: Type.Optional(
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
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      accept: Type.Optional(Type.String({ default: 'application/json' })),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      clientProfileData: Type.Optional(
        Type.Object(
          {
            corporateDocument: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Corporate document, if the customer is a legal entity.',
                }),
                Type.Null(),
              ]),
            ),
            corporateName: Type.Optional(
              Type.Union([
                Type.String({ description: 'Company name, if the customer is a legal entity.' }),
                Type.Null(),
              ]),
            ),
            corporatePhone: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Corporate phone number, if the customer is a legal entity.',
                }),
                Type.Null(),
              ]),
            ),
            customerClass: Type.Optional(
              Type.Union([Type.String({ description: 'Customer class.' }), Type.Null()]),
            ),
            document: Type.Optional(
              Type.String({
                description: 'Document informed by the customer.',
                examples: ['12345678900'],
              }),
            ),
            documentType: Type.Optional(
              Type.String({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              }),
            ),
            email: Type.Optional(
              Type.String({ description: 'Email address.', examples: ['clark.kent@example.com'] }),
            ),
            firstName: Type.Optional(
              Type.String({ description: 'First name.', examples: ['Clark'] }),
            ),
            isCorporate: Type.Optional(
              Type.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
            ),
            lastName: Type.Optional(Type.String({ description: 'Last name.', examples: ['Kent'] })),
            phone: Type.Optional(
              Type.String({ description: 'Phone number.', examples: ['+552199999999'] }),
            ),
            profileCompleteOnLoading: Type.Optional(
              Type.Boolean({ description: 'Indicates whether profile is complete on loading.' }),
            ),
            profileErrorOnLoading: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Indicates whether profile presents error on loading.',
                }),
                Type.Null(),
              ]),
            ),
            stateInscription: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'State inscription, if the customer is a legal entity.',
                }),
                Type.Null(),
              ]),
            ),
            tradeName: Type.Optional(
              Type.Union([
                Type.String({ description: 'Trade name, if the customer is a legal entity.' }),
                Type.Null(),
              ]),
            ),
          },
          { description: "Customer's profile information." },
        ),
      ),
      country: Type.Optional(
        Type.String({
          description:
            'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
          examples: ['BRA'],
        }),
      ),
      geoCoordinates: Type.Optional(
        Type.Array(Type.Number({ examples: [-47.924747467041016] }), {
          description:
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          default: [-47.924747467041016, -15.832582473754883],
        }),
      ),
      isCheckedIn: Type.Optional(
        Type.Boolean({ description: 'Indicates whether order is checked in.', default: false }),
      ),
      items: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(Type.String({ description: 'The SKU ID.', examples: ['1'] })),
            quantity: Type.Optional(
              Type.Integer({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                examples: [1],
              }),
            ),
            seller: Type.Optional(
              Type.String({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                examples: ['1'],
              }),
            ),
          }),
          {
            description:
              'Array containing information about the SKUs inside the cart to be simulated.',
          },
        ),
      ),
      marketingData: Type.Optional(
        Type.Object(
          {
            coupon: Type.Optional(
              Type.String({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                default: 'free-shipping',
              }),
            ),
            utmCampaign: Type.Optional(
              Type.String({ description: 'UTM campaign', default: 'Black friday' }),
            ),
            utmMedium: Type.Optional(Type.String({ description: 'UTM medium.', default: 'CPC' })),
            utmSource: Type.Optional(
              Type.String({ description: 'UTM source.', default: 'Facebook' }),
            ),
            utmiCampaign: Type.Optional(
              Type.String({
                description: 'utmi_campaign (internal utm).',
                default: 'utmi_campaign-example',
              }),
            ),
            utmiPage: Type.Optional(
              Type.String({
                description: 'utmi_page (internal utm).',
                default: 'utmi_page-example',
              }),
            ),
            utmiPart: Type.Optional(
              Type.String({
                description: 'utmi_part (internal utm).',
                default: 'utmi_part-example',
              }),
            ),
          },
          {
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          },
        ),
      ),
      postalCode: Type.Optional(
        Type.String({ description: 'Postal code.', examples: ['12345-000'] }),
      ),
      selectedSla: Type.Optional(
        Type.String({ description: 'SLA selected by the customer.', examples: ['Normal'] }),
      ),
      storeId: Type.Optional(
        Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
      ),
      id: Type.Unknown(),
      quantity: Type.Unknown(),
      seller: Type.Unknown(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
