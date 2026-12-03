import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    describeRoute({
      deprecated: false,
      description:
        "Creates new client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> The `id` field returned by this request is the `profileId` used to retrieve information on a specific profile later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'CreateClientProfile',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                document: {
                  birthDate: '1925-11-17',
                  document: '12345678911',
                  documentType: 'CPF',
                  email: 'john.doe@example.com',
                  firstName: 'John',
                  lastName: 'Doe',
                },
                id: 'c2cbebba-214e-40b2-b68f-98f862e755d5',
                meta: {
                  author: '82a2b53d-39be-4f49-bb7c-8971b58cb7dc',
                  creationDate: '2022-01-05T15:41:37.5009471+00:00',
                  lastUpdateDate: '2022-01-05T15:41:37.5009471+00:00',
                  version: '27112371-a71b-45d6-b3bc-93436a3a0b4f',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create client profile',
      tags: ['Profiles'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [365] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    describeRoute({
      deprecated: false,
      description:
        'Creates or updates profile schema.\n\r\n\r> Each account has one profile schema. Updating it with this request will substitute the previous version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreateOrUpdateProfileSchema',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create or update profile schema',
      tags: ['Schemas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves the information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'GetProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    birthDate: '1925-11-17',
                    document: '1**********',
                    documentType: 'CPF',
                    email: 'j***.d**@e******.c**',
                    firstName: 'J***',
                    lastName: 'D**',
                  },
                  id: '70caf394-8534-447e-a0ca-1803c669c771',
                  meta: {
                    author: 'e40e0b6d-0605-4fa6-8176-1d69fbaf0818',
                    creationDate: '13/12/2021T00:00:00Z',
                    lastUpdate: '13/12/2021T00:00:00Z',
                    version: 'abc',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get profile',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    describeRoute({
      deprecated: false,
      description:
        'Deletes a client profile by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'DeleteClientProfile',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete client profile',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    describeRoute({
      deprecated: false,
      description:
        "Updates one or more fields of an existing client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'UpdateClientProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  birthDate: '17/11/1992',
                  document: '12345678911',
                  documentType: 'CPF',
                  email: 'john.doe@gmail.com',
                  firstName: 'João',
                  lastName: 'Gomes',
                },
                id: '70caf394-8534-447e-a0ca-1803c669c771',
                meta: {
                  author: 'e40e0b6d-0605-4fa6-8176-1d69fbaf0818',
                  creationDate: '13/12/2021T00:00:00Z',
                  lastUpdate: '15/12/2021T00:00:00Z',
                  version: 'bb996089-b77c-4bf3-be35-b99b6d91f91c',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Updates client profile',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          ttl: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [365] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          birthDate: Schema.optionalKey(Schema.Unknown),
          document: Schema.optionalKey(Schema.Unknown),
          documentType: Schema.optionalKey(Schema.Unknown),
          email: Schema.optionalKey(Schema.Unknown),
          firstName: Schema.optionalKey(Schema.Unknown),
          lastName: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves information of all addresses of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked client addresses.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetClientAddresses',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    administrativeAreaLevel1: 'RJ',
                    countryCode: 'BR',
                    countryName: 'B*****',
                    locality: 'L*******',
                    localityAreaLevel1: 'locality area',
                    postalCode: '2****-0**',
                    profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                    route: '51',
                    streetNumber: '999',
                  },
                  id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                  meta: {
                    author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                    creationDate: '2022-01-18T18:51:34.1293829+00:00',
                    lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                    version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get client addresses',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    describeRoute({
      deprecated: false,
      description:
        'Creates new address for a given client profile.\n\r\n\r> The `id` field returned by this request is the `addressId` used to retrieve or update information of a specific address later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreateClientAddress',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'Brasil',
                  locality: 'Locality',
                  localityAreaLevel1: 'locality area',
                  postalCode: '20200-000',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '51',
                  streetNumber: '999',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                  version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create client address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves unmasked information of all addresses of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetUnmaskedClientAddresses',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    administrativeAreaLevel1: 'RJ',
                    countryCode: 'BR',
                    countryName: 'Brasil',
                    locality: 'Locality',
                    localityAreaLevel1: 'locality area',
                    postalCode: '20200-000',
                    profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                    route: '51',
                    streetNumber: '999',
                  },
                  id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                  meta: {
                    author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                    creationDate: '2022-01-18T18:51:34.1293829+00:00',
                    lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                    version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked client addresses',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked address data. For unmasked information, see Get unmasked address.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'B*****',
                  locality: 'L*******',
                  localityAreaLevel1: 'locality area',
                  postalCode: '2****-0**',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '51',
                  streetNumber: '999',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                  version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    describeRoute({
      deprecated: false,
      description:
        "Deletes a client's address by `profileId` and `addressId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'DeleteAddress',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    describeRoute({
      deprecated: false,
      description:
        'Updates one or more fields of an existing address for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'UpdateClientAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'Brasil',
                  locality: 'Locality',
                  localityAreaLevel1: 'locality area',
                  postalCode: '20200-000',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '34',
                  streetNumber: '333',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T21:08:02.9364099+00:00',
                  version: '86dfae79-1d23-43f2-a643-2fc8f1839461',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update client address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          administrativeAreaLevel1: Schema.optionalKey(Schema.Unknown),
          countryCode: Schema.optionalKey(Schema.Unknown),
          countryName: Schema.optionalKey(Schema.Unknown),
          locality: Schema.optionalKey(Schema.Unknown),
          localityAreaLevel1: Schema.optionalKey(Schema.Unknown),
          postalCode: Schema.optionalKey(Schema.Unknown),
          route: Schema.optionalKey(Schema.Unknown),
          streetNumber: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves unmasked information of a specific address of a given client, by its respectives `adderssId` and `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetUnmaskedAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'Brasil',
                  locality: 'Locality',
                  localityAreaLevel1: 'locality area',
                  postalCode: '20200-000',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '51',
                  streetNumber: '999',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                  version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked address',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves information of a specific version address of a given client.\n\r\n\r> For security and privacy reasons, this request returns masked address data by version. For unmasked information, see Get unmasked address by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetAddressByVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'B*****',
                  locality: 'L*******',
                  localityAreaLevel1: 'locality area',
                  postalCode: '2****-0**',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '51',
                  streetNumber: '999',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                  version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get address by version',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          addressVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves unmasked information of a specific address version of a given client.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetUnmaskedAddressByVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                document: {
                  administrativeAreaLevel1: 'RJ',
                  countryCode: 'BR',
                  countryName: 'Brasil',
                  locality: 'Locality',
                  localityAreaLevel1: 'locality area',
                  postalCode: '20200-000',
                  profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                  route: '51',
                  streetNumber: '999',
                },
                id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                meta: {
                  author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                  creationDate: '2022-01-18T18:51:34.1293829+00:00',
                  lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                  version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked address by version',
      tags: ['Addresses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          addressVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves purchase information of a given client, by its `profileId`.\n\r\n\r> For security and privacy reasons, this request returns masked data. For unmasked information, see Get unmasked purchase information.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetPurchaseInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{}],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get purchase information',
      tags: ['Purchase information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    describeRoute({
      deprecated: false,
      description:
        'Creates purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreatePurchaseInformation',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create purchase information',
      tags: ['Purchase information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    describeRoute({
      deprecated: false,
      description:
        'Deletes purchase informaiton by `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'DeletePurchaseInformation',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete purchase information',
      tags: ['Purchase information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    describeRoute({
      deprecated: false,
      description:
        'Updates one or more fields of existing purchase information for a given client profile.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'UpdatePurchaseInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update purchase information',
      tags: ['Purchase information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves unmasked purchase information of a given client, by its `profileId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetUnmaskedPurchaseInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    administrativeAreaLevel1: 'RJ',
                    countryCode: 'BR',
                    countryName: 'Brasil',
                    locality: 'Locality',
                    localityAreaLevel1: 'locality area',
                    postalCode: '20200-000',
                    profileId: '70caf394-8534-447e-a0ca-1803c669c771',
                    route: '51',
                    streetNumber: '999',
                  },
                  id: 'bf82180e-cf9e-4089-9af6-ae1518555992',
                  meta: {
                    author: '80aa79a3-aa89-4912-a20e-8ef69af19a6c',
                    creationDate: '2022-01-18T18:51:34.1293829+00:00',
                    lastUpdateDate: '2022-01-18T18:51:34.1293829+00:00',
                    version: 'c9c44895-4589-4d0d-a28d-e0e656ca1926',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked purchase information',
      tags: ['Purchase information'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves unmasked information of a specific client, by its `profileId`.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'GetUnmaskedProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    birthDate: '1925-11-17',
                    document: '12345678911',
                    documentType: 'CPF',
                    email: 'john.doe@example.com',
                    firstName: 'John',
                    lastName: 'Doe',
                  },
                  id: '70caf394-8534-447e-a0ca-1803c669c771',
                  meta: {
                    author: 'e40e0b6d-0605-4fa6-8176-1d69fbaf0818',
                    creationDate: '13/12/2021T00:00:00Z',
                    lastUpdate: '13/12/2021T00:00:00Z',
                    version: 'abc',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked profile',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves the information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> For security and privacy reasons, this request returns masked profile data. For unmasked information, see Get unmasked profile by version.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'GetProfileByVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    birthDate: '1925-11-17',
                    document: '1********',
                    documentType: 'CPF',
                    email: 'j***********',
                    firstName: 'J***',
                    lastName: 'G****',
                  },
                  id: '70caf394-8534-447e-a0ca-1803c669c771',
                  meta: {
                    author: 'e40e0b6d-0605-4fa6-8176-1d69fbaf0818',
                    creationDate: '13/12/2021T00:00:00Z',
                    lastUpdate: '15/12/2021T00:00:00Z',
                    version: 'bb996089-b77c-4bf3-be35-b99b6d91f91c',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get profile by version',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves unmasked information of a specific version of a client profile.\n\r\n\r> Since your store's profile schema is customizable, the schema and examples presented below may differ from yours. Your integration must be adapted accordingly.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.",
      operationId: 'GetUnmaskedProfileByVersion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  document: {
                    birthDate: '1925-11-17',
                    document: '12345678911',
                    documentType: 'CPF',
                    email: 'john.doe@example.com',
                    firstName: 'João',
                    lastName: 'Gomes',
                  },
                  id: '70caf394-8534-447e-a0ca-1803c669c771',
                  meta: {
                    author: 'e40e0b6d-0605-4fa6-8176-1d69fbaf0818',
                    creationDate: '13/12/2021T00:00:00Z',
                    lastUpdate: '15/12/2021T00:00:00Z',
                    version: 'bb996089-b77c-4bf3-be35-b99b6d91f91c',
                  },
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked profile by version',
      tags: ['Profiles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    describeRoute({
      deprecated: false,
      description:
        'Creates new prospect.\n\r\n\r> The `id` field returned by this request is the `prospectId` used to retrieve information on a specific prospect later.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'CreateProspect',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create prospect',
      tags: ['Prospects'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProspectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the information of a specific prospect, by its `prospectId`.\n\r\n\r> For security and privacy reasons, this request returns masked prospect data. For unmasked information, see Get unmasked prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetProspect',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{}],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get prospect',
      tags: ['Prospects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    describeRoute({
      deprecated: false,
      description:
        'Deletes a prospect by `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'DeleteProspect',
      responses: { '204': { description: 'No content' } },
      summary: 'Delete prospect',
      tags: ['Prospects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    describeRoute({
      deprecated: false,
      description:
        'Updates one or more fields of an existing prospect.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'UpdateProspect',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {},
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update prospect',
      tags: ['Prospects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves unmasked information of a specific prospect, by its `prospectId`.\n\r\n\r> Learn more about the [Profile System](https://developers.vtex.com/vtex-rest-api/docs/profile-system) and its other API endpoints.',
      operationId: 'GetUnmaskedProspect',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [{}],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get unmasked prospect',
      tags: ['Prospects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
