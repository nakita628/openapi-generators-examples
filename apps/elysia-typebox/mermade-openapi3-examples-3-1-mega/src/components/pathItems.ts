export const MyPathItemPathItem = {
  post: {
    requestBody: {
      required: true,
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              type: { type: 'string' },
              int: { type: 'integer', exclusiveMaximum: 100, exclusiveMinimum: 0 },
              none: { type: 'null' },
              arr: { type: 'array', $comment: 'Array without items keyword' },
              either: { type: ['string', 'null'] },
            },
            discriminator: { propertyName: 'type', 'x-extension': true },
            myArbitraryKeyword: true,
          },
        },
      },
    },
  },
} as const
