import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['urn:uuid:d4b197a2-f2cf-8302-0ef8-566'],
                      }),
                    ),
                    progress: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [68497089] }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          labels: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ jsonSchemaExamples: ['Cloud computing'] }),
                            ).annotate({
                              jsonSchemaExamples: [['Cloud computing', 'Infrastructure']],
                            }),
                          ),
                          logo: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['https://logo.clearbit.com/aws.amazon.com'],
                            }),
                          ),
                          merchant: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Amazon Web Services'] }),
                          ),
                          transaction_id: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x',
                              ],
                            }),
                          ),
                          website: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['https://aws.amazon.com/'],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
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
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['finished'] }),
                    ),
                    updated_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['1949-08-24T23:09:35.824Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['247ee045-3d04-4b3c-872b-a9160b810f33'],
          }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['5d13df6c-6a20-59b6-9259-fb4f0ad90411'],
                      }),
                    ),
                    progress: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [-62518197] }),
                    ),
                    results: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          contact: Schema.optionalKey(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep'],
                                }),
                              ),
                              phone: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['exercitation esse sed nisi'],
                                }),
                              ),
                            }),
                          ),
                          labels: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ jsonSchemaExamples: ['eu quis pr'] }),
                            ).annotate({ jsonSchemaExamples: [['eu quis pr', 'eu']] }),
                          ),
                          location: Schema.optionalKey(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['pariatur esse officia cupidatat'],
                                }),
                              ),
                              city: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['fugiat tempor reprehenderit'],
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['ad ea ut id'] }),
                              ),
                              lat: Schema.optionalKey(
                                Schema.Number.annotate({
                                  jsonSchemaExamples: [-68164400.35857312],
                                }),
                              ),
                              lon: Schema.optionalKey(
                                Schema.Number.annotate({ jsonSchemaExamples: [85118979.13578662] }),
                              ),
                              postal_code: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['minim est'] }),
                              ),
                            }),
                          ),
                          logo: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['laborum fugiat'] }),
                          ),
                          merchant: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['do enim ullamco irure'],
                            }),
                          ),
                          person: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['non'] }),
                          ),
                          rating: Schema.optionalKey(
                            Schema.Struct({
                              reviews: Schema.optionalKey(
                                Schema.Number.annotate({ jsonSchemaExamples: [49181631] }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.annotate({
                                  jsonSchemaExamples: [-18636660.679956168],
                                }),
                              ),
                            }),
                          ),
                          transaction_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['proident occaecat'] }),
                          ),
                          website: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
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
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['error'] }),
                    ),
                    updated_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2014-05-05T08:09:39.758Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['247ee045-3d04-4b3c-872b-a9160b810f33'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
