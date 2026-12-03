import { Elysia } from 'elysia'
import { AxisSchema, WebfontSchema, WebfontListSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ Axis: AxisSchema, Webfont: WebfontSchema, WebfontList: WebfontListSchema })
  .get('/v1/webfonts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.webfontsWebfontsListQuery,
    response: { 200: 'WebfontList' },
    detail: {
      tags: ['webfonts'],
      description:
        'Retrieves the list of fonts currently served by the Google Fonts Developer API.',
      operationId: 'webfonts.webfonts.list',
    },
  })
