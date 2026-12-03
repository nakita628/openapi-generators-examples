import { t, type UnwrapSchema } from 'elysia'

export const ClassifierModel = {
  getABatchOfBusinessTransactionClassificationResultsParams: t.Object({
    id: t.String({ example: '247ee045-3d04-4b3c-872b-a9160b810f33' }),
  }),
  getABatchOfBusinessTransactionClassificationResultsResponse200: t.Object({
    id: t.Optional(t.String({ example: 'urn:uuid:d4b197a2-f2cf-8302-0ef8-566' })),
    progress: t.Optional(t.Number({ example: 68497089 })),
    results: t.Optional(
      t.Array(
        t.Object({
          labels: t.Optional(
            t.Array(t.String({ example: 'Cloud computing' }), {
              example: ['Cloud computing', 'Infrastructure'],
            }),
          ),
          logo: t.Optional(t.String({ example: 'https://logo.clearbit.com/aws.amazon.com' })),
          merchant: t.Optional(t.String({ example: 'Amazon Web Services' })),
          transaction_id: t.Optional(
            t.String({ example: 'xbx8YP14g565Xketw3tFmn4yp49x3tbj9mD8DB4fM8DDY6x' }),
          ),
          website: t.Optional(t.String({ example: 'https://aws.amazon.com/' })),
        }),
        {
          example: [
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
        },
      ),
    ),
    status: t.Optional(t.String({ example: 'finished' })),
    updated_at: t.Optional(t.String({ example: '1949-08-24T23:09:35.824Z' })),
  }),
  getABatchOfConsumerTransactionClassificationResultsParams: t.Object({
    id: t.String({ example: '247ee045-3d04-4b3c-872b-a9160b810f33' }),
  }),
  getABatchOfConsumerTransactionClassificationResultsResponse200: t.Object({
    id: t.Optional(t.String({ example: '5d13df6c-6a20-59b6-9259-fb4f0ad90411' })),
    progress: t.Optional(t.Number({ example: -62518197 })),
    results: t.Optional(
      t.Array(
        t.Object({
          contact: t.Optional(
            t.Object({
              email: t.Optional(t.String({ example: 'hUkvsYKUamGpI@rWdfbzlEMyCxWD.ep' })),
              phone: t.Optional(t.String({ example: 'exercitation esse sed nisi' })),
            }),
          ),
          labels: t.Optional(
            t.Array(t.String({ example: 'eu quis pr' }), { example: ['eu quis pr', 'eu'] }),
          ),
          location: t.Optional(
            t.Object({
              address: t.Optional(t.String({ example: 'pariatur esse officia cupidatat' })),
              city: t.Optional(t.String({ example: 'fugiat tempor reprehenderit' })),
              country: t.Optional(t.String({ example: 'ad ea ut id' })),
              lat: t.Optional(t.Number({ example: -68164400.35857312 })),
              lon: t.Optional(t.Number({ example: 85118979.13578662 })),
              postal_code: t.Optional(t.String({ example: 'minim est' })),
            }),
          ),
          logo: t.Optional(t.String({ example: 'laborum fugiat' })),
          merchant: t.Optional(t.String({ example: 'do enim ullamco irure' })),
          person: t.Optional(t.String({ example: 'non' })),
          rating: t.Optional(
            t.Object({
              reviews: t.Optional(t.Number({ example: 49181631 })),
              value: t.Optional(t.Number({ example: -18636660.679956168 })),
            }),
          ),
          transaction_id: t.Optional(t.String({ example: 'proident occaecat' })),
          website: t.Optional(t.String({ example: '' })),
        }),
        {
          example: [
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
        },
      ),
    ),
    status: t.Optional(t.String({ example: 'error' })),
    updated_at: t.Optional(t.String({ example: '2014-05-05T08:09:39.758Z' })),
  }),
} as const

export type ClassifierModel = {
  [k in keyof typeof ClassifierModel]: UnwrapSchema<(typeof ClassifierModel)[k]>
}
