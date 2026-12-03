import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  SharedLinkOtpAllowlistEntrySchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { SharedItemsWebLinksModel } from './model'

export const sharedItemsWebLinks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/shared_items#web_links', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SharedItemsWebLinksModel.getSharedItemsWebLinksQuery,
    headers: SharedItemsWebLinksModel.getSharedItemsWebLinksHeaders,
    response: { 200: 'WebLink', 304: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Shared links (Web Links)'],
      summary: 'Find web link for shared link',
      description:
        'Returns the web link represented by a shared link.\n\nA shared web link can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared web link when only given a shared link.',
      operationId: 'get_shared_items#web_links',
    },
  })
