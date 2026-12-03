import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['urn:uuid:d4b197a2-f2cf-8302-0ef8-566'] }),
                    ),
                    progress: v.pipe(v.number(), v.metadata({ examples: [68497089] })),
                    results: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            labels: v.pipe(
                              v.array(
                                v.pipe(v.string(), v.metadata({ examples: ['Cloud computing'] })),
                              ),
                              v.metadata({ examples: [['Cloud computing', 'Infrastructure']] }),
                            ),
                            logo: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: ['https://logo.clearbit.com/aws.amazon.com'],
                              }),
                            ),
                            merchant: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['Amazon Web Services'] }),
                            ),
                            transaction_id: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: ['xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x'],
                              }),
                            ),
                            website: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['https://aws.amazon.com/'] }),
                            ),
                          }),
                        ),
                      ),
                      v.metadata({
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
                      }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['finished'] })),
                    updated_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['1949-08-24T23:09:35.824Z'] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] })),
      }),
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['5d13df6c-6a20-59b6-9259-fb4f0ad90411'] }),
                    ),
                    progress: v.pipe(v.number(), v.metadata({ examples: [-62518197] })),
                    results: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            contact: v.partial(
                              v.object({
                                email: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep'] }),
                                ),
                                phone: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['exercitation esse sed nisi'] }),
                                ),
                              }),
                            ),
                            labels: v.pipe(
                              v.array(v.pipe(v.string(), v.metadata({ examples: ['eu quis pr'] }))),
                              v.metadata({ examples: [['eu quis pr', 'eu']] }),
                            ),
                            location: v.partial(
                              v.object({
                                address: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['pariatur esse officia cupidatat'] }),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['fugiat tempor reprehenderit'] }),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['ad ea ut id'] }),
                                ),
                                lat: v.pipe(
                                  v.number(),
                                  v.metadata({ examples: [-68164400.35857312] }),
                                ),
                                lon: v.pipe(
                                  v.number(),
                                  v.metadata({ examples: [85118979.13578662] }),
                                ),
                                postal_code: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['minim est'] }),
                                ),
                              }),
                            ),
                            logo: v.pipe(v.string(), v.metadata({ examples: ['laborum fugiat'] })),
                            merchant: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['do enim ullamco irure'] }),
                            ),
                            person: v.pipe(v.string(), v.metadata({ examples: ['non'] })),
                            rating: v.partial(
                              v.object({
                                reviews: v.pipe(v.number(), v.metadata({ examples: [49181631] })),
                                value: v.pipe(
                                  v.number(),
                                  v.metadata({ examples: [-18636660.679956168] }),
                                ),
                              }),
                            ),
                            transaction_id: v.pipe(
                              v.string(),
                              v.metadata({ examples: ['proident occaecat'] }),
                            ),
                            website: v.pipe(v.string(), v.metadata({ examples: [''] })),
                          }),
                        ),
                      ),
                      v.metadata({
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
                      }),
                    ),
                    status: v.pipe(v.string(), v.metadata({ examples: ['error'] })),
                    updated_at: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2014-05-05T08:09:39.758Z'] }),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
