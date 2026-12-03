import { Hono } from 'hono'
import {
  getSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler,
  putSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler,
  postSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler,
  deleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler,
  getSourceLocationSourceLocationNameHandler,
  putSourceLocationSourceLocationNameHandler,
  postSourceLocationSourceLocationNameHandler,
  deleteSourceLocationSourceLocationNameHandler,
  getSourceLocationSourceLocationNameVodSourceVodSourceNameHandler,
  putSourceLocationSourceLocationNameVodSourceVodSourceNameHandler,
  postSourceLocationSourceLocationNameVodSourceVodSourceNameHandler,
  deleteSourceLocationSourceLocationNameVodSourceVodSourceNameHandler,
  getSourceLocationSourceLocationNameLiveSourcesHandler,
  getSourceLocationSourceLocationNameVodSourcesHandler,
} from '../routes'

export const sourceLocationHandler = new Hono()
  .get(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    getSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    putSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    postSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName',
    deleteSourceLocationSourceLocationNameLiveSourceLiveSourceNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sourceLocation/:SourceLocationName',
    getSourceLocationSourceLocationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sourceLocation/:SourceLocationName',
    putSourceLocationSourceLocationNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sourceLocation/:SourceLocationName',
    postSourceLocationSourceLocationNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sourceLocation/:SourceLocationName',
    deleteSourceLocationSourceLocationNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    getSourceLocationSourceLocationNameVodSourceVodSourceNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    putSourceLocationSourceLocationNameVodSourceVodSourceNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    postSourceLocationSourceLocationNameVodSourceVodSourceNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sourceLocation/:SourceLocationName/vodSource/:VodSourceName',
    deleteSourceLocationSourceLocationNameVodSourceVodSourceNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sourceLocation/:SourceLocationName/liveSources',
    getSourceLocationSourceLocationNameLiveSourcesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sourceLocation/:SourceLocationName/vodSources',
    getSourceLocationSourceLocationNameVodSourcesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
