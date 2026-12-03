import { t } from 'elysia'

export const ExtensionSchema = t.Object(
  {
    avg_rating: t.Optional(t.Number({ format: 'float' })),
    extension_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    install_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    prev_avg_rating: t.Optional(t.Number({ format: 'float' })),
    prev_install_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    prev_rating_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rating_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    update_ts: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    example: {
      avg_rating: 4.5,
      extension_id: 4186,
      install_count: 2333,
      prev_avg_rating: 4.57142857142857,
      prev_install_count: 1225,
      prev_rating_count: 7,
      rating_count: 10,
      update_ts: 'Tue, 24 Sep 2019 22:16:41 GMT',
      url: 'https://chrome.google.com/webstore/detail/bitcoin-price-ticker/bgddejjmhilkdllbakkgddjodommlimc',
    },
  },
)
