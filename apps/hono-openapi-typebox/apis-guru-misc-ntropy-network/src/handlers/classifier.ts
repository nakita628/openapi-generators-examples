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

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    describeRoute({
      description: 'Get a batch of business transaction classification results.',
      operationId: 'getABatchOfBusinessTransactionClassificationResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Returned a batch of business transaction classification results.': {
                  value: {
                    id: 'urn:uuid:d4b197a2-f2cf-8302-0ef8-566',
                    progress: 68497089,
                    results: [
                      {
                        labels: ['Cloud computing', 'Infrastructure'],
                        logo: 'https://logo.clearbit.com/aws.amazon.com',
                        merchant: 'Amazon Web Services',
                        transaction_id: 'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x',
                        website: 'https://aws.amazon.com/',
                      },
                      {
                        labels: ['Cloud computing', 'Infrastructure'],
                        logo: 'https://logo.clearbit.com/aws.amazon.com',
                        merchant: 'Amazon Web Services',
                        transaction_id: 'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x',
                        website: 'https://aws.amazon.com/',
                      },
                    ],
                    status: 'finished',
                    updated_at: '1949-08-24T23:09:35.824Z',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ examples: ['urn:uuid:d4b197a2-f2cf-8302-0ef8-566'] }),
                    ),
                    progress: Type.Optional(Type.Number({ examples: [68497089] })),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          labels: Type.Optional(
                            Type.Array(Type.String({ examples: ['Cloud computing'] }), {
                              examples: [['Cloud computing', 'Infrastructure']],
                            }),
                          ),
                          logo: Type.Optional(
                            Type.String({ examples: ['https://logo.clearbit.com/aws.amazon.com'] }),
                          ),
                          merchant: Type.Optional(
                            Type.String({ examples: ['Amazon Web Services'] }),
                          ),
                          transaction_id: Type.Optional(
                            Type.String({
                              examples: ['xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x'],
                            }),
                          ),
                          website: Type.Optional(
                            Type.String({ examples: ['https://aws.amazon.com/'] }),
                          ),
                        }),
                        {
                          examples: [
                            [
                              {
                                labels: ['Cloud computing', 'Infrastructure'],
                                logo: 'https://logo.clearbit.com/aws.amazon.com',
                                merchant: 'Amazon Web Services',
                                transaction_id: 'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x',
                                website: 'https://aws.amazon.com/',
                              },
                              {
                                labels: ['Cloud computing', 'Infrastructure'],
                                logo: 'https://logo.clearbit.com/aws.amazon.com',
                                merchant: 'Amazon Web Services',
                                transaction_id: 'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x',
                                website: 'https://aws.amazon.com/',
                              },
                            ],
                          ],
                        },
                      ),
                    ),
                    status: Type.Optional(Type.String({ examples: ['finished'] })),
                    updated_at: Type.Optional(
                      Type.String({ examples: ['1949-08-24T23:09:35.824Z'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returned a batch of business transaction classification results.',
        },
        '404': {
          content: { 'text/plain': { examples: { 'Not found.': { value: '' } } } },
          description: 'Not found.',
        },
        '500': {
          content: { 'text/plain': { examples: { 'Internal server error.': { value: '' } } } },
          description: 'Internal server error.',
        },
      },
      summary: 'Get a batch of business transaction classification results.',
      tags: ['classifier', 'business', 'batch1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifier/consumer/batch/:id',
    describeRoute({
      description: 'Get a batch of consumer transaction classification results.',
      operationId: 'getABatchOfConsumerTransactionClassificationResults',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'Returned a batch of consumer transaction classification results.': {
                  value: {
                    id: '5d13df6c-6a20-59b6-9259-fb4f0ad90411',
                    progress: -62518197,
                    results: [
                      {
                        contact: {
                          email: 'hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep',
                          phone: 'exercitation esse sed nisi',
                        },
                        labels: ['eu quis pr', 'eu'],
                        location: {
                          address: 'pariatur esse officia cupidatat',
                          city: 'fugiat tempor reprehenderit',
                          country: 'ad ea ut id',
                          lat: -68164400.35857312,
                          lon: 85118979.13578662,
                          postal_code: 'minim est',
                        },
                        logo: 'laborum fugiat',
                        merchant: 'do enim ullamco irure',
                        person: 'non',
                        rating: { reviews: 49181631, value: -18636660.679956168 },
                        transaction_id: 'proident occaecat',
                        website: '',
                      },
                      {
                        contact: {
                          email: 'B2b9F6BqZI@dnlLjJGCVnHqEgVFyDwSWrcCVtCuR.wsx',
                          phone: 'incididunt reprehenderit do cupidatat',
                        },
                        labels: ['non cupidatat et esse', 'nisi reprehenderit est conse'],
                        location: {
                          address: 'irure magna',
                          city: 'deserunt ut in',
                          country: 'dolore Excepteur aliqua do',
                          lat: -53232704.415080525,
                          lon: 24234387.569050018,
                          postal_code: 'officia dolore dolor',
                        },
                        logo: 'est',
                        merchant: 'laboris culpa Excepteur consequat consectetur',
                        person: 'fugiat',
                        rating: { reviews: 97241118, value: -51476788.074969985 },
                        transaction_id: 'labore Ut',
                        website: 'cillum laborum c',
                      },
                    ],
                    status: 'error',
                    updated_at: '2014-05-05T08:09:39.758Z',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ examples: ['5d13df6c-6a20-59b6-9259-fb4f0ad90411'] }),
                    ),
                    progress: Type.Optional(Type.Number({ examples: [-62518197] })),
                    results: Type.Optional(
                      Type.Array(
                        Type.Object({
                          contact: Type.Optional(
                            Type.Object({
                              email: Type.Optional(
                                Type.String({ examples: ['hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep'] }),
                              ),
                              phone: Type.Optional(
                                Type.String({ examples: ['exercitation esse sed nisi'] }),
                              ),
                            }),
                          ),
                          labels: Type.Optional(
                            Type.Array(Type.String({ examples: ['eu quis pr'] }), {
                              examples: [['eu quis pr', 'eu']],
                            }),
                          ),
                          location: Type.Optional(
                            Type.Object({
                              address: Type.Optional(
                                Type.String({ examples: ['pariatur esse officia cupidatat'] }),
                              ),
                              city: Type.Optional(
                                Type.String({ examples: ['fugiat tempor reprehenderit'] }),
                              ),
                              country: Type.Optional(Type.String({ examples: ['ad ea ut id'] })),
                              lat: Type.Optional(Type.Number({ examples: [-68164400.35857312] })),
                              lon: Type.Optional(Type.Number({ examples: [85118979.13578662] })),
                              postal_code: Type.Optional(Type.String({ examples: ['minim est'] })),
                            }),
                          ),
                          logo: Type.Optional(Type.String({ examples: ['laborum fugiat'] })),
                          merchant: Type.Optional(
                            Type.String({ examples: ['do enim ullamco irure'] }),
                          ),
                          person: Type.Optional(Type.String({ examples: ['non'] })),
                          rating: Type.Optional(
                            Type.Object({
                              reviews: Type.Optional(Type.Number({ examples: [49181631] })),
                              value: Type.Optional(
                                Type.Number({ examples: [-18636660.679956168] }),
                              ),
                            }),
                          ),
                          transaction_id: Type.Optional(
                            Type.String({ examples: ['proident occaecat'] }),
                          ),
                          website: Type.Optional(Type.String({ examples: [''] })),
                        }),
                        {
                          examples: [
                            [
                              {
                                contact: {
                                  email: 'hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep',
                                  phone: 'exercitation esse sed nisi',
                                },
                                labels: ['eu quis pr', 'eu'],
                                location: {
                                  address: 'pariatur esse officia cupidatat',
                                  city: 'fugiat tempor reprehenderit',
                                  country: 'ad ea ut id',
                                  lat: -68164400.35857312,
                                  lon: 85118979.13578662,
                                  postal_code: 'minim est',
                                },
                                logo: 'laborum fugiat',
                                merchant: 'do enim ullamco irure',
                                person: 'non',
                                rating: { reviews: 49181631, value: -18636660.679956168 },
                                transaction_id: 'proident occaecat',
                                website: '',
                              },
                              {
                                contact: {
                                  email: 'B2b9F6BqZI@dnlLjJGCVnHqEgVFyDwSWrcCVtCuR.wsx',
                                  phone: 'incididunt reprehenderit do cupidatat',
                                },
                                labels: ['non cupidatat et esse', 'nisi reprehenderit est conse'],
                                location: {
                                  address: 'irure magna',
                                  city: 'deserunt ut in',
                                  country: 'dolore Excepteur aliqua do',
                                  lat: -53232704.415080525,
                                  lon: 24234387.569050018,
                                  postal_code: 'officia dolore dolor',
                                },
                                logo: 'est',
                                merchant: 'laboris culpa Excepteur consequat consectetur',
                                person: 'fugiat',
                                rating: { reviews: 97241118, value: -51476788.074969985 },
                                transaction_id: 'labore Ut',
                                website: 'cillum laborum c',
                              },
                            ],
                          ],
                        },
                      ),
                    ),
                    status: Type.Optional(Type.String({ examples: ['error'] })),
                    updated_at: Type.Optional(
                      Type.String({ examples: ['2014-05-05T08:09:39.758Z'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returned a batch of consumer transaction classification results.',
        },
        '404': {
          content: { 'text/plain': { examples: { 'Not found': { value: '' } } } },
          description: 'Not found',
        },
        '500': {
          content: { 'text/plain': { examples: { 'Internal server error': { value: '' } } } },
          description: 'Internal server error',
        },
      },
      summary: 'Get a batch of consumer transaction classification results.',
      tags: ['classifier', 'consumer', 'batch'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
