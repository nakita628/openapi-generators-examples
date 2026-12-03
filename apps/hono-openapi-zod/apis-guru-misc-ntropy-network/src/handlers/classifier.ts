import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['urn:uuid:d4b197a2-f2cf-8302-0ef8-566'] })
                    .exactOptional(),
                  progress: z
                    .number()
                    .meta({ examples: [68497089] })
                    .exactOptional(),
                  results: z
                    .array(
                      z.object({
                        labels: z
                          .array(z.string().meta({ examples: ['Cloud computing'] }))
                          .meta({ examples: [['Cloud computing', 'Infrastructure']] })
                          .exactOptional(),
                        logo: z
                          .string()
                          .meta({ examples: ['https://logo.clearbit.com/aws.amazon.com'] })
                          .exactOptional(),
                        merchant: z
                          .string()
                          .meta({ examples: ['Amazon Web Services'] })
                          .exactOptional(),
                        transaction_id: z
                          .string()
                          .meta({ examples: ['xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x'] })
                          .exactOptional(),
                        website: z
                          .string()
                          .meta({ examples: ['https://aws.amazon.com/'] })
                          .exactOptional(),
                      }),
                    )
                    .meta({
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
                    })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['finished'] })
                    .exactOptional(),
                  updated_at: z
                    .string()
                    .meta({ examples: ['1949-08-24T23:09:35.824Z'] })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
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
                z.object({
                  id: z
                    .string()
                    .meta({ examples: ['5d13df6c-6a20-59b6-9259-fb4f0ad90411'] })
                    .exactOptional(),
                  progress: z
                    .number()
                    .meta({ examples: [-62518197] })
                    .exactOptional(),
                  results: z
                    .array(
                      z.object({
                        contact: z
                          .object({
                            email: z
                              .string()
                              .meta({ examples: ['hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep'] })
                              .exactOptional(),
                            phone: z
                              .string()
                              .meta({ examples: ['exercitation esse sed nisi'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        labels: z
                          .array(z.string().meta({ examples: ['eu quis pr'] }))
                          .meta({ examples: [['eu quis pr', 'eu']] })
                          .exactOptional(),
                        location: z
                          .object({
                            address: z
                              .string()
                              .meta({ examples: ['pariatur esse officia cupidatat'] })
                              .exactOptional(),
                            city: z
                              .string()
                              .meta({ examples: ['fugiat tempor reprehenderit'] })
                              .exactOptional(),
                            country: z
                              .string()
                              .meta({ examples: ['ad ea ut id'] })
                              .exactOptional(),
                            lat: z
                              .number()
                              .meta({ examples: [-68164400.35857312] })
                              .exactOptional(),
                            lon: z
                              .number()
                              .meta({ examples: [85118979.13578662] })
                              .exactOptional(),
                            postal_code: z
                              .string()
                              .meta({ examples: ['minim est'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        logo: z
                          .string()
                          .meta({ examples: ['laborum fugiat'] })
                          .exactOptional(),
                        merchant: z
                          .string()
                          .meta({ examples: ['do enim ullamco irure'] })
                          .exactOptional(),
                        person: z
                          .string()
                          .meta({ examples: ['non'] })
                          .exactOptional(),
                        rating: z
                          .object({
                            reviews: z
                              .number()
                              .meta({ examples: [49181631] })
                              .exactOptional(),
                            value: z
                              .number()
                              .meta({ examples: [-18636660.679956168] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        transaction_id: z
                          .string()
                          .meta({ examples: ['proident occaecat'] })
                          .exactOptional(),
                        website: z
                          .string()
                          .meta({ examples: [''] })
                          .exactOptional(),
                      }),
                    )
                    .meta({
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
                    })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ examples: ['error'] })
                    .exactOptional(),
                  updated_at: z
                    .string()
                    .meta({ examples: ['2014-05-05T08:09:39.758Z'] })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({ id: z.string().meta({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
