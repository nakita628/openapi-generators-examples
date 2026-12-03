import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  sValidator(
    'query',
    z.object({
      affiliateId: z.string().default('MNF').exactOptional(),
      sc: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  sValidator(
    'json',
    z
      .looseObject({
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z
              .string()
              .meta({
                description: 'Document informed by the customer.',
                examples: ['12345678900'],
              })
              .exactOptional(),
            documentType: z
              .string()
              .meta({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({ description: 'Email address.', examples: ['clark.kent@example.com'] })
              .exactOptional(),
            firstName: z
              .string()
              .meta({ description: 'First name.', examples: ['Clark'] })
              .exactOptional(),
            isCorporate: z
              .boolean()
              .meta({ description: 'Indicates whether the customer is a legal entity.' })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ description: 'Last name.', examples: ['Kent'] })
              .exactOptional(),
            phone: z
              .string()
              .meta({ description: 'Phone number.', examples: ['+552199999999'] })
              .exactOptional(),
            profileCompleteOnLoading: z
              .boolean()
              .meta({ description: 'Indicates whether profile is complete on loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates whether profile presents error on loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        country: z
          .string()
          .meta({
            description:
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            examples: ['BRA'],
          })
          .exactOptional(),
        geoCoordinates: z
          .array(z.number().meta({ examples: [-47.924747467041016] }))
          .default([-47.924747467041016, -15.832582473754883])
          .meta({
            description:
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
          })
          .exactOptional(),
        isCheckedIn: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates whether order is checked in.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The SKU ID.', examples: ['1'] })
                .exactOptional(),
              quantity: z
                .int32()
                .meta({
                  description:
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  examples: [1],
                })
                .exactOptional(),
              seller: z
                .string()
                .meta({
                  description:
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  examples: ['1'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array containing information about the SKUs inside the cart to be simulated.',
          })
          .exactOptional(),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .default('utmi_campaign-example')
              .meta({ description: 'utmi_campaign (internal utm).' })
              .exactOptional(),
            utmiPage: z
              .string()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm).' })
              .exactOptional(),
            utmiPart: z
              .string()
              .default('utmi_part-example')
              .meta({ description: 'utmi_part (internal utm).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'Postal code.', examples: ['12345-000'] })
          .exactOptional(),
        selectedSla: z
          .string()
          .meta({ description: 'SLA selected by the customer.', examples: ['Normal'] })
          .exactOptional(),
        storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
      })
      .refine((val) => ['id', 'quantity', 'seller'].every((key) => key in val)),
  ),
  (c) => { throw new Error('Not implemented') },
)
