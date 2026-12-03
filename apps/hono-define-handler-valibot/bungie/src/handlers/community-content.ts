import { Hono } from 'hono'
import { getCommunityContentGetSortMediaFilterPageIndexHandler } from '../routes'

export const communityContentHandler = new Hono().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page/',
  getCommunityContentGetSortMediaFilterPageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
