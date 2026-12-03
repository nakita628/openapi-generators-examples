import { Type, type Static } from 'typebox'

export const ExtensionSchema = Type.Object(
  {
    avg_rating: Type.Optional(Type.Number()),
    extension_id: Type.Optional(Type.Integer()),
    install_count: Type.Optional(Type.Integer()),
    prev_avg_rating: Type.Optional(Type.Number()),
    prev_install_count: Type.Optional(Type.Integer()),
    prev_rating_count: Type.Optional(Type.Integer()),
    rating_count: Type.Optional(Type.Integer()),
    update_ts: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    ref: 'Extension',
    examples: [
      {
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
    ],
  },
)

export type Extension = Static<typeof ExtensionSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
