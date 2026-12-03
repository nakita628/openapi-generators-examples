import { Hono } from 'hono'
import {
  postWebLinksHandler,
  getWebLinksWebLinkIdHandler,
  putWebLinksWebLinkIdHandler,
  postWebLinksWebLinkIdHandler,
  deleteWebLinksWebLinkIdHandler,
  getWebLinksWebLinkIdTrashHandler,
  deleteWebLinksWebLinkIdTrashHandler,
  getWebLinksWebLinkIdGetSharedLinkHandler,
  putWebLinksWebLinkIdAddSharedLinkHandler,
  putWebLinksWebLinkIdUpdateSharedLinkHandler,
  putWebLinksWebLinkIdRemoveSharedLinkHandler,
} from '../routes'

export const webLinksHandler = new Hono()
  .post(
    '/web_links',
    postWebLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/web_links/:web_link_id',
    getWebLinksWebLinkIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/web_links/:web_link_id',
    putWebLinksWebLinkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/web_links/:web_link_id',
    postWebLinksWebLinkIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/web_links/:web_link_id',
    deleteWebLinksWebLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/web_links/:web_link_id/trash',
    getWebLinksWebLinkIdTrashHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/web_links/:web_link_id/trash',
    deleteWebLinksWebLinkIdTrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/web_links/:web_link_id#get_shared_link',
    getWebLinksWebLinkIdGetSharedLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/web_links/:web_link_id#add_shared_link',
    putWebLinksWebLinkIdAddSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/web_links/:web_link_id#update_shared_link',
    putWebLinksWebLinkIdUpdateSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/web_links/:web_link_id#remove_shared_link',
    putWebLinksWebLinkIdRemoveSharedLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
