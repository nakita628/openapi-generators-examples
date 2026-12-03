import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const quittungHandler = new Hono()
  .post(
    '/quittung/commit',
    describeRoute({
      description:
        'Uses collected fields or provided fields to create a final receipt (Strom-Quittung).\n',
      operationId: 'quittungComit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Finishs a collection of data and finalizes receipt. Use this method after collecting all data via quittung/prepare',
      tags: ['Strom-Quittung'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/create',
    describeRoute({
      description:
        'Creates a full featured receipt (Quittung) for an energy delivery as it appears on a charging session or similar events. Allows to embed receipt generation directly into external services.\n',
      operationId: 'quittungCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description:
                      "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Create a receipt for an energy delivery (only valid in Germany).',
      tags: ['Strom-Quittung'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ email: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/prepare',
    describeRoute({
      description:
        'During the first call an account parameter will be returned within the result object. Any other parameter will be set inside the preperation. If account is put into body/request in following requests, the existing collection will be extended/updated with the provided body parameters/values.\n',
      operationId: 'quittungPrepare',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description: 'All collected values for an account (eq. session).',
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Allows to collect data with several requests (or a single) for a receipt.',
      tags: ['Strom-Quittung'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tse',
    describeRoute({
      description:
        'Allows to retrieve all relevant data assiciated to a TSE service call. E.q. Input parameters, public key and signature.\n',
      operationId: 'quittungTSE',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Any({ description: 'JSON object that got signed by TSE.' }),
                    ),
                    publickey: Type.Optional(Type.String({ description: 'Public Key of TSE' })),
                    raw: Type.Optional(
                      Type.String({
                        description:
                          'Datastring of JSON Object as it got used to create signature.',
                      }),
                    ),
                    signature: Type.Optional(
                      Type.String({
                        description:
                          'Resulting signature by signing raw datastring using private key of TSE.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Data for a given receipt (Strom-Quittung).',
      tags: ['Strom-Quittung', 'TSE'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsedata',
    describeRoute({
      description: 'Allows to retrieve input string for a signing process.\n',
      operationId: 'quittungTSEData',
      responses: { '200': { description: 'Success' } },
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) raw data  only for a given receipt (Strom-Quittung).',
      tags: ['Strom-Quittung', 'TSE'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quittung/tsesignature',
    describeRoute({
      description: 'Allows to retrieve digital signature for a given receipt.\n',
      operationId: 'quittungTSEsignature',
      responses: { '200': { description: 'Success' } },
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Signature only for a given receipt (Strom-Quittung).',
      tags: ['Strom-Quittung', 'TSE'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quittung/zugferd',
    describeRoute({
      description: 'Allows to retrieve XML of the zugferd invoice.\n',
      operationId: 'quittungZugferd',
      responses: { '200': { description: 'Success' } },
      summary: 'Retrieve Zugferd XML for a given receipt (Strom-Quittung).',
      tags: ['Strom-Quittung', 'TSE'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
