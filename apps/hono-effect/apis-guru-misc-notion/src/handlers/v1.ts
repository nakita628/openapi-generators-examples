import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{BLOCK_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/blocks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{BLOCK_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{BLOCK_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paragraph: Schema.optionalKey(
            Schema.Struct({
              rich_text: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    text: Schema.optionalKey(
                      Schema.Struct({
                        content: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['hello to you'] }),
                        ),
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['text'] }),
                    ),
                  }),
                ).annotate({
                  jsonSchemaExamples: [[{ text: { content: 'hello to you' }, type: 'text' }]],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/blocks/:id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{PAGE_ID}}'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id/children',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{PAGE_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          children: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                heading_2: Schema.optionalKey(
                  Schema.Struct({
                    text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          text: Schema.optionalKey(
                            Schema.Struct({
                              content: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Lacinato kale'] }),
                              ),
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['text'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [{ text: { content: 'Lacinato kale' }, type: 'text' }],
                        ],
                      }),
                    ),
                  }),
                ),
                object: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['block'] }),
                ),
                paragraph: Schema.optionalKey(
                  Schema.Struct({
                    rich_text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          text: Schema.optionalKey(
                            Schema.Struct({
                              content: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: [
                                    'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                  ],
                                }),
                              ),
                              link: Schema.optionalKey(
                                Schema.Struct({
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: [
                                        'https://en.wikipedia.org/wiki/Lacinato_kale',
                                      ],
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['text'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              text: {
                                content:
                                  'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                link: { url: 'https://en.wikipedia.org/wiki/Lacinato_kale' },
                              },
                              type: 'text',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['heading_2'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    heading_2: { text: [{ text: { content: 'Lacinato kale' }, type: 'text' }] },
                    object: 'block',
                    type: 'heading_2',
                  },
                  {
                    object: 'block',
                    paragraph: {
                      rich_text: [
                        {
                          text: {
                            content:
                              'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                            link: { url: 'https://en.wikipedia.org/wiki/Lacinato_kale' },
                          },
                          type: 'text',
                        },
                      ],
                    },
                    type: 'paragraph',
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/comments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{BLOCK_ID}}'] }),
          ),
          page_size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/databases/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/databases/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          properties: Schema.optionalKey(
            Schema.Struct({
              'Wine Pairing': Schema.optionalKey(
                Schema.Struct({ rich_text: Schema.optionalKey(Schema.Struct({})) }),
              ),
            }),
          ),
          title: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                text: Schema.optionalKey(
                  Schema.Struct({
                    content: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Ever Better Reading List Title'],
                      }),
                    ),
                  }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [[{ text: { content: 'Ever Better Reading List Title' } }]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/databases/:id/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{DATABASE_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Struct({
              property: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Status'] }),
              ),
              select: Schema.optionalKey(
                Schema.Struct({
                  equals: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Reading'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{PAGE_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
          '': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pages/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{PAGE_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          properties: Schema.optionalKey(
            Schema.Struct({
              Status: Schema.optionalKey(
                Schema.Struct({
                  select: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Reading'] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:page_id/properties/:property_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_id: Schema.String.annotate({ jsonSchemaExamples: ['{{PAGE_ID}}'] }),
          property_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['{{USER_ID}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notion-version': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{NOTION_VERSION}}'] }),
          ),
        }),
      ),
    ),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
