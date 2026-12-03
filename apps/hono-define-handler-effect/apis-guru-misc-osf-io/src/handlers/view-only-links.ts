import { Hono } from 'hono'
import {
  getViewOnlyLinksLinkIdIndexHandler,
  getViewOnlyLinksLinkIdNodesIndexHandler,
} from '../routes'

export const viewOnlyLinksHandler = new Hono()
  .get(
    '/view_only_links/:link_id/',
    getViewOnlyLinksLinkIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/view_only_links/:link_id/nodes/',
    getViewOnlyLinksLinkIdNodesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
