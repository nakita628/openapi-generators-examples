import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{BLOCK_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{BLOCK_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{BLOCK_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        paragraph: Type.Optional(
          Type.Object({
            rich_text: Type.Optional(
              Type.Array(
                Type.Object({
                  text: Type.Optional(
                    Type.Object({
                      content: Type.Optional(Type.String({ examples: ['hello to you'] })),
                    }),
                  ),
                  type: Type.Optional(Type.String({ examples: ['text'] })),
                }),
                { examples: [[{ text: { content: 'hello to you' }, type: 'text' }]] },
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/blocks/:id/children',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{PAGE_ID}}'] }) })),
    tbValidator(
      'query',
      Type.Object({ page_size: Type.Optional(Type.String({ examples: ['100'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id/children',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{PAGE_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        children: Type.Optional(
          Type.Array(
            Type.Object({
              heading_2: Type.Optional(
                Type.Object({
                  text: Type.Optional(
                    Type.Array(
                      Type.Object({
                        text: Type.Optional(
                          Type.Object({
                            content: Type.Optional(Type.String({ examples: ['Lacinato kale'] })),
                          }),
                        ),
                        type: Type.Optional(Type.String({ examples: ['text'] })),
                      }),
                      { examples: [[{ text: { content: 'Lacinato kale' }, type: 'text' }]] },
                    ),
                  ),
                }),
              ),
              object: Type.Optional(Type.String({ examples: ['block'] })),
              paragraph: Type.Optional(
                Type.Object({
                  rich_text: Type.Optional(
                    Type.Array(
                      Type.Object({
                        text: Type.Optional(
                          Type.Object({
                            content: Type.Optional(
                              Type.String({
                                examples: [
                                  'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                ],
                              }),
                            ),
                            link: Type.Optional(
                              Type.Object({
                                url: Type.Optional(
                                  Type.String({
                                    examples: ['https://en.wikipedia.org/wiki/Lacinato_kale'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        type: Type.Optional(Type.String({ examples: ['text'] })),
                      }),
                      {
                        examples: [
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
                      },
                    ),
                  ),
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['heading_2'] })),
            }),
            {
              examples: [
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
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/comments',
    tbValidator(
      'query',
      Type.Object({
        block_id: Type.Optional(Type.String({ examples: ['{{BLOCK_ID}}'] })),
        page_size: Type.Optional(Type.String({ examples: ['100'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator('form', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/databases/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/databases/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        properties: Type.Optional(
          Type.Object({
            'Wine Pairing': Type.Optional(
              Type.Object({ rich_text: Type.Optional(Type.Object({})) }),
            ),
          }),
        ),
        title: Type.Optional(
          Type.Array(
            Type.Object({
              text: Type.Optional(
                Type.Object({
                  content: Type.Optional(
                    Type.String({ examples: ['Ever Better Reading List Title'] }),
                  ),
                }),
              ),
            }),
            { examples: [[{ text: { content: 'Ever Better Reading List Title' } }]] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/databases/:id/query',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{DATABASE_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        filter: Type.Optional(
          Type.Object({
            property: Type.Optional(Type.String({ examples: ['Status'] })),
            select: Type.Optional(
              Type.Object({ equals: Type.Optional(Type.String({ examples: ['Reading'] })) }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{PAGE_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
        '': Type.Optional(Type.String({ examples: [''] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pages/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{PAGE_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        properties: Type.Optional(
          Type.Object({
            Status: Type.Optional(
              Type.Object({
                select: Type.Optional(
                  Type.Object({ name: Type.Optional(Type.String({ examples: ['Reading'] })) }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:page_id/properties/:property_id',
    tbValidator(
      'param',
      Type.Object({
        page_id: Type.String({ examples: ['{{PAGE_ID}}'] }),
        property_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['{{USER_ID}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'notion-version': Type.Optional(Type.String({ examples: ['{{NOTION_VERSION}}'] })),
      }),
    ),
    tbValidator('form', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
