import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        affiliateId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MNF'))),
        sc: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          clientProfileData: Schema.optionalKey(
            Schema.Struct({
              corporateDocument: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate document, if the customer is a legal entity.',
                }),
              ),
              corporateName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Company name, if the customer is a legal entity.',
                }),
              ),
              corporatePhone: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate phone number, if the customer is a legal entity.',
                }),
              ),
              customerClass: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
              ),
              document: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document informed by the customer.',
                  jsonSchemaExamples: ['12345678900'],
                }),
              ),
              documentType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of the document informed by the customer.',
                  jsonSchemaExamples: ['cpf'],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email address.',
                  jsonSchemaExamples: ['clark.kent@example.com'],
                }),
              ),
              firstName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'First name.',
                  jsonSchemaExamples: ['Clark'],
                }),
              ),
              isCorporate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the customer is a legal entity.',
                }),
              ),
              lastName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Last name.', jsonSchemaExamples: ['Kent'] }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone number.',
                  jsonSchemaExamples: ['+552199999999'],
                }),
              ),
              profileCompleteOnLoading: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether profile is complete on loading.',
                }),
              ),
              profileErrorOnLoading: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Indicates whether profile presents error on loading.',
                }),
              ),
              stateInscription: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'State inscription, if the customer is a legal entity.',
                }),
              ),
              tradeName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Trade name, if the customer is a legal entity.',
                }),
              ),
            }).annotate({ description: "Customer's profile information." }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
              jsonSchemaExamples: ['BRA'],
            }),
          ),
          geoCoordinates: Schema.Array(
            Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([-47.924747467041016, -15.832582473754883]),
              ),
            )
            .annotate({
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          isCheckedIn: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Indicates whether order is checked in.' }),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['1'] }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                seller: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array containing information about the SKUs inside the cart to be simulated.',
            }),
          ),
          marketingData: Schema.Struct({
            coupon: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('free-shipping')),
            ).annotate({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            }),
            utmCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Black friday')),
            ).annotate({ description: 'UTM campaign' }),
            utmMedium: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('CPC')),
            ).annotate({ description: 'UTM medium.' }),
            utmSource: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Facebook')),
            ).annotate({ description: 'UTM source.' }),
            utmiCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')),
            ).annotate({ description: 'utmi_campaign (internal utm).' }),
            utmiPage: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_page-example')),
            ).annotate({ description: 'utmi_page (internal utm).' }),
            utmiPart: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_part-example')),
            ).annotate({ description: 'utmi_part (internal utm).' }),
          }).annotate({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          }),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Postal code.',
              jsonSchemaExamples: ['12345-000'],
            }),
          ),
          selectedSla: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SLA selected by the customer.',
              jsonSchemaExamples: ['Normal'],
            }),
          ),
          storeId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
