import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollectionSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  SharedLinkOtpAllowlistEntrySchema,
  SharedLinkOtpAllowlistEntryWritableSchema,
  SharedLinkOtpWritableSchema,
  SharedLinkOtpWritableAllowlistSchema,
  SharedLinkOtpWritableNoneSchema,
  SharedLinkOtpWritableOpenSchema,
  TrashWebLinkSchema,
  TrashWebLinkRestoredSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { WebLinksModel } from './model'

export const webLinks = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collection: CollectionSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    SharedLinkOtpAllowlistEntry: SharedLinkOtpAllowlistEntrySchema,
    SharedLinkOtpAllowlistEntryWritable: SharedLinkOtpAllowlistEntryWritableSchema,
    SharedLinkOtpWritable: SharedLinkOtpWritableSchema,
    SharedLinkOtpWritableAllowlist: SharedLinkOtpWritableAllowlistSchema,
    SharedLinkOtpWritableNone: SharedLinkOtpWritableNoneSchema,
    SharedLinkOtpWritableOpen: SharedLinkOtpWritableOpenSchema,
    TrashWebLink: TrashWebLinkSchema,
    TrashWebLinkRestored: TrashWebLinkRestoredSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .post('/web_links', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebLinksModel.post_web_linksBody,
    response: { 200: 'WebLink', default: 'ClientError' },
    detail: {
      tags: ['Web links'],
      summary: 'Create web link',
      description: 'Creates a web link object within a folder.',
      operationId: 'post_web_links',
    },
  })
  .get('/web_links/:web_link_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.get_web_links_idParams,
    headers: WebLinksModel.get_web_links_idHeaders,
    response: { 200: 'WebLink', default: 'ClientError' },
    detail: {
      tags: ['Web links'],
      summary: 'Get web link',
      description: 'Retrieve information about a web link.',
      operationId: 'get_web_links_id',
    },
  })
  .put('/web_links/:web_link_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.put_web_links_idParams,
    body: WebLinksModel.put_web_links_idBody,
    response: { 200: 'WebLink', default: 'ClientError' },
    detail: {
      tags: ['Web links'],
      summary: 'Update web link',
      description: 'Updates a web link object.',
      operationId: 'put_web_links_id',
    },
  })
  .post('/web_links/:web_link_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.post_web_links_idParams,
    query: WebLinksModel.post_web_links_idQuery,
    body: WebLinksModel.post_web_links_idBody,
    response: {
      201: 'TrashWebLinkRestored',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Trashed web links'],
      summary: 'Restore web link',
      description:
        'Restores a web link that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the  web link to in case\nthe original folder has been deleted.',
      operationId: 'post_web_links_id',
    },
  })
  .delete('/web_links/:web_link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.delete_web_links_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Web links'],
      summary: 'Remove web link',
      description: 'Deletes a web link.',
      operationId: 'delete_web_links_id',
    },
  })
  .get('/web_links/:web_link_id/trash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.get_web_links_id_trashParams,
    query: WebLinksModel.get_web_links_id_trashQuery,
    response: { 200: 'TrashWebLink', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed web links'],
      summary: 'Get trashed web link',
      description: 'Retrieves a web link that has been moved to the trash.',
      operationId: 'get_web_links_id_trash',
    },
  })
  .delete('/web_links/:web_link_id/trash', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebLinksModel.delete_web_links_id_trashParams,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Trashed web links'],
      summary: 'Permanently remove web link',
      description:
        'Permanently deletes a web link that is in the trash.\nThis action cannot be undone.',
      operationId: 'delete_web_links_id_trash',
    },
  })
