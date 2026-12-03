import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{BLOCK_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/blocks/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{BLOCK_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{BLOCK_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        paragraph: z
          .object({
            rich_text: z
              .array(
                z.object({
                  text: z
                    .object({
                      content: z
                        .string()
                        .meta({ examples: ['hello to you'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['text'] })
                    .exactOptional(),
                }),
              )
              .meta({ examples: [[{ text: { content: 'hello to you' }, type: 'text' }]] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/blocks/:id/children',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{PAGE_ID}}'] }) })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id/children',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{PAGE_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        children: z
          .array(
            z.object({
              heading_2: z
                .object({
                  text: z
                    .array(
                      z.object({
                        text: z
                          .object({
                            content: z
                              .string()
                              .meta({ examples: ['Lacinato kale'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ examples: ['text'] })
                          .exactOptional(),
                      }),
                    )
                    .meta({ examples: [[{ text: { content: 'Lacinato kale' }, type: 'text' }]] })
                    .exactOptional(),
                })
                .exactOptional(),
              object: z
                .string()
                .meta({ examples: ['block'] })
                .exactOptional(),
              paragraph: z
                .object({
                  rich_text: z
                    .array(
                      z.object({
                        text: z
                          .object({
                            content: z
                              .string()
                              .meta({
                                examples: [
                                  'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                ],
                              })
                              .exactOptional(),
                            link: z
                              .object({
                                url: z
                                  .string()
                                  .meta({
                                    examples: ['https://en.wikipedia.org/wiki/Lacinato_kale'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ examples: ['text'] })
                          .exactOptional(),
                      }),
                    )
                    .meta({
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
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['heading_2'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/comments',
    sValidator(
      'query',
      z.object({
        block_id: z
          .string()
          .meta({ examples: ['{{BLOCK_ID}}'] })
          .exactOptional(),
        page_size: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator('form', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/databases/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/databases/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        properties: z
          .object({
            'Wine Pairing': z.object({ rich_text: z.object({}).exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        title: z
          .array(
            z.object({
              text: z
                .object({
                  content: z
                    .string()
                    .meta({ examples: ['Ever Better Reading List Title'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ text: { content: 'Ever Better Reading List Title' } }]] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/databases/:id/query',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{DATABASE_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filter: z
          .object({
            property: z
              .string()
              .meta({ examples: ['Status'] })
              .exactOptional(),
            select: z
              .object({
                equals: z
                  .string()
                  .meta({ examples: ['Reading'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{PAGE_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
        '': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pages/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{PAGE_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        properties: z
          .object({
            Status: z
              .object({
                select: z
                  .object({
                    name: z
                      .string()
                      .meta({ examples: ['Reading'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/pages/:page_id/properties/:property_id',
    sValidator(
      'param',
      z.object({
        page_id: z.string().meta({ examples: ['{{PAGE_ID}}'] }),
        property_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['{{USER_ID}}'] }) })),
    sValidator(
      'header',
      z.object({
        'notion-version': z
          .string()
          .meta({ examples: ['{{NOTION_VERSION}}'] })
          .exactOptional(),
      }),
    ),
    sValidator('form', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
