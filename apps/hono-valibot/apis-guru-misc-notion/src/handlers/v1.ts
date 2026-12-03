import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/blocks/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          paragraph: v.partial(
            v.object({
              rich_text: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      text: v.partial(
                        v.object({
                          content: v.pipe(v.string(), v.metadata({ examples: ['hello to you'] })),
                        }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                    }),
                  ),
                ),
                v.metadata({ examples: [[{ text: { content: 'hello to you' }, type: 'text' }]] }),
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
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })) }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ page_size: v.pipe(v.string(), v.metadata({ examples: ['100'] })) })),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/blocks/:id/children',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          children: v.pipe(
            v.array(
              v.partial(
                v.object({
                  heading_2: v.partial(
                    v.object({
                      text: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              text: v.partial(
                                v.object({
                                  content: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['Lacinato kale'] }),
                                  ),
                                }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [[{ text: { content: 'Lacinato kale' }, type: 'text' }]],
                        }),
                      ),
                    }),
                  ),
                  object: v.pipe(v.string(), v.metadata({ examples: ['block'] })),
                  paragraph: v.partial(
                    v.object({
                      rich_text: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              text: v.partial(
                                v.object({
                                  content: v.pipe(
                                    v.string(),
                                    v.metadata({
                                      examples: [
                                        'Lacinato kale is a variety of kale with a long tradition in Italian cuisine, especially that of Tuscany. It is also known as Tuscan kale, Italian kale, dinosaur kale, kale, flat back kale, palm tree kale, or black Tuscan palm.',
                                      ],
                                    }),
                                  ),
                                  link: v.partial(
                                    v.object({
                                      url: v.pipe(
                                        v.string(),
                                        v.metadata({
                                          examples: ['https://en.wikipedia.org/wiki/Lacinato_kale'],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                            }),
                          ),
                        ),
                        v.metadata({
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
                        }),
                      ),
                    }),
                  ),
                  type: v.pipe(v.string(), v.metadata({ examples: ['heading_2'] })),
                }),
              ),
            ),
            v.metadata({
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
      v.partial(
        v.object({
          block_id: v.pipe(v.string(), v.metadata({ examples: ['{{BLOCK_ID}}'] })),
          page_size: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator('form', v.partial(v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/databases/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/databases/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          properties: v.partial(
            v.object({
              'Wine Pairing': v.partial(v.object({ rich_text: v.partial(v.object({})) })),
            }),
          ),
          title: v.pipe(
            v.array(
              v.partial(
                v.object({
                  text: v.partial(
                    v.object({
                      content: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Ever Better Reading List Title'] }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            v.metadata({ examples: [[{ text: { content: 'Ever Better Reading List Title' } }]] }),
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
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{DATABASE_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filter: v.partial(
            v.object({
              property: v.pipe(v.string(), v.metadata({ examples: ['Status'] })),
              select: v.partial(
                v.object({ equals: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })) }),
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
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
          '': v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/pages/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          properties: v.partial(
            v.object({
              Status: v.partial(
                v.object({
                  select: v.partial(
                    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Reading'] })) }),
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
      v.object({
        page_id: v.pipe(v.string(), v.metadata({ examples: ['{{PAGE_ID}}'] })),
        property_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{USER_ID}}'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'notion-version': v.pipe(v.string(), v.metadata({ examples: ['{{NOTION_VERSION}}'] })),
        }),
      ),
    ),
    sValidator('form', v.partial(v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
