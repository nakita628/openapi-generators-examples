import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    administrativeAreaLevel1: t.String({
      example: 'RJ',
      description: 'Name of administrative area, such as the state or province.',
    }),
    countryCode: t.Optional(t.String({ example: 'BR', description: 'Two letter country code.' })),
    countryName: t.String({ example: 'Brasil', description: 'Name of the address country.' }),
    locality: t.String({
      example: 'Locality',
      description: 'Name of address locality, such as the city.',
    }),
    localityAreaLevel1: t.String({
      example: 'Locality area',
      description: 'Name of the address locality area, such as the neighborhood or district.',
    }),
    postalCode: t.String({ example: '20200-000', description: 'Address postal code.' }),
    route: t.String({ example: '51', description: 'Address route or street name.' }),
    streetNumber: t.String({ example: '999', description: 'Address street number.' }),
  },
  { title: 'Address' },
)

export const ProfileSchema = t.Object(
  {
    birthDate: t.Optional(
      t.String({ example: '1925-11-17', description: "Client's birth date in ISO 8601 format." }),
    ),
    document: t.String({ example: '12345678900', description: "Client's document." }),
    documentType: t.String({
      example: 'CPF',
      description: 'Type of document informed in `document`.',
    }),
    email: t.String({ example: 'john.doe@example.com', description: "Client's email address." }),
    firstName: t.String({ example: 'John', description: "Client's first name." }),
    lastName: t.String({ example: 'Doe', description: "Client's last name." }),
  },
  { title: 'Profile.' },
)

export const ProspectSchema = t.Unknown()

export const SchemaSchema = t.Object(
  {
    description: t.String({
      example: 'This schema describes a b2c customer profile.',
      description: "Schema's human readable description.",
    }),
    documentTTL: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1825,
        description:
          'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
      }),
    ),
    properties: t.Object(
      {
        '{fieldName}': t.Optional(
          t.Object(
            {
              items: t.Optional(
                t.Object(
                  {},
                  {
                    example: { type: 'string' },
                    description:
                      'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
                  },
                ),
              ),
              pii: t.Boolean({
                example: true,
                description: 'Indicates whether property is Personal Identifiable Information.',
              }),
              sensitive: t.Boolean({
                example: true,
                description: 'Indicates whether property is sensitive data.',
              }),
              type: t.String({ example: 'string', description: 'Schema property type.' }),
            },
            { description: 'Schema of any given field described in the `properties` field.' },
          ),
        ),
      },
      {
        description:
          'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
      },
    ),
    required: t.Array(t.String({ description: 'Key of a field that is rqeuired in the schema.' }), {
      example: ['firstName', 'lastName', 'email', 'document', 'documentType'],
      description: 'Schema required fields.',
    }),
    title: t.String({ example: 'Client profile schema', description: 'Schema title.' }),
    type: t.String({ example: 'object', description: 'Schema type.' }),
    'v-indexed': t.Optional(
      t.Array(t.Unknown(), { example: ['email', 'document'], description: '' }),
    ),
    'v-unique': t.Optional(
      t.Array(t.Unknown(), { example: ['email', 'document'], description: '' }),
    ),
    version: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Schema version.' }),
    ),
  },
  { title: 'Schema' },
)
