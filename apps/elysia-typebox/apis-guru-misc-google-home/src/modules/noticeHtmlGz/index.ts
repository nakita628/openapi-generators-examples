import { Elysia, t } from 'elysia'
import { NoticeHtmlGzModel } from './model'

export const noticeHtmlGz = new Elysia().get('/NOTICE.html.gz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Static Files'],
    summary: 'Legal Notice',
    description: 'All licenses of programs used by Home.',
    operationId: 'LegalNotice',
  },
})
