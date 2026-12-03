import { Hono } from 'hono'
import { getNOTICEHtmlGzHandler } from '../routes'

export const noticeHtmlGzHandler = new Hono().get(
  '/NOTICE.html.gz',
  getNOTICEHtmlGzHandler(async (c) => { throw new Error('Not implemented') }),
)
