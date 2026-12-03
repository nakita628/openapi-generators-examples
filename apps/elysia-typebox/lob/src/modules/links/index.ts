import { Elysia } from 'elysia'
import {
  CountSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinkUpdateSchema,
  LinksResponseSchema,
  ListSchema,
  MetadataSchema,
  ObjectSchema,
  RedirectLinkSchema,
} from '../../components/schemas'
import { LinksModel } from './model'

export const links = new Elysia()
  .model({
    Count: CountSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    LinkDeleteResponse: LinkDeleteResponseSchema,
    LinkResponse: LinkResponseSchema,
    LinkSingle: LinkSingleSchema,
    LinkUpdate: LinkUpdateSchema,
    LinksResponse: LinksResponseSchema,
    List: ListSchema,
    Metadata: MetadataSchema,
    Object: ObjectSchema,
    RedirectLink: RedirectLinkSchema,
  })
  .get('/links/:link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LinksModel.links_getParams,
    response: { 200: 'LinkResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Retrieve a link',
      description: 'Retrieves a single shortened link.',
      operationId: 'links_get',
    },
  })
  .delete('/links/:link_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LinksModel.links_deleteParams,
    response: { 200: 'LinkDeleteResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Delete Link',
      description: 'Delete the shortened link.',
      operationId: 'links_delete',
    },
  })
  .patch('/links/:link_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LinksModel.link_updateParams,
    body: 'LinkUpdate',
    response: { 200: 'LinkResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Update a Link',
      description: 'Update any of the properties of a shortened link.',
      operationId: 'link_update',
    },
  })
  .get('/links', ({ query }) => { throw new Error('Not implemented') }, {
    query: LinksModel.links_listQuery,
    response: { 200: 'LinksResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'List all links',
      description:
        'Retrieves a list of shortened links. The list is sorted by  creation date, with the most recently created appearing first.',
      operationId: 'links_list',
    },
  })
  .post('/links', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LinkSingle',
    response: { 200: 'LinkResponse', default: 'Error' },
    detail: {
      tags: ['URL Shortener'],
      summary: 'Create Link',
      description:
        "Given a long URL, shorten your URL either by using a custom domain or Lob's own short domain.",
      operationId: 'link_create',
    },
  })
