import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'id?': 'string',
                  'progress?': 'number',
                  'results?': type(
                    type({
                      'labels?': 'string[]',
                      'logo?': 'string',
                      'merchant?': 'string',
                      'transaction_id?': 'string',
                      'website?': 'string',
                    }),
                  ).array(),
                  'status?': 'string',
                  'updated_at?': 'string',
                }),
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
    validator('param', type({ id: 'string' })),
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
                type({
                  'id?': 'string',
                  'progress?': 'number',
                  'results?': type(
                    type({
                      'contact?': type({ 'email?': 'string', 'phone?': 'string' }),
                      'labels?': 'string[]',
                      'location?': type({
                        'address?': 'string',
                        'city?': 'string',
                        'country?': 'string',
                        'lat?': 'number',
                        'lon?': 'number',
                        'postal_code?': 'string',
                      }),
                      'logo?': 'string',
                      'merchant?': 'string',
                      'person?': 'string',
                      'rating?': type({ 'reviews?': 'number', 'value?': 'number' }),
                      'transaction_id?': 'string',
                      'website?': 'string',
                    }),
                  ).array(),
                  'status?': 'string',
                  'updated_at?': 'string',
                }),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
