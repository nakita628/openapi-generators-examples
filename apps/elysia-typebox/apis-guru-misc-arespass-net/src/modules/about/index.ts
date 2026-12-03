import { Elysia, t } from 'elysia'
import { AboutSchema } from '../../components/schemas'
import { AboutModel } from './model'

export const about = new Elysia()
  .model({ About: AboutSchema })
  .get('/about', ({ query }) => { throw new Error('Not implemented') }, {
    query: AboutModel.getAboutQuery,
    response: { 200: 'About', 400: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary:
        'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
      operationId: 'getAbout',
    },
  })
