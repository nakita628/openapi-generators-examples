import { Elysia, t } from 'elysia'
import {
  BgpSessionSchema,
  BgpSessionAddressFamilySchema,
  ErrorSchema,
  HrefSchema,
} from '../../components/schemas'
import { BgpModel } from './model'

export const bgp = new Elysia()
  .model({
    BgpSession: BgpSessionSchema,
    BgpSessionAddressFamily: BgpSessionAddressFamilySchema,
    Error: ErrorSchema,
    Href: HrefSchema,
  })
  .get('/bgp/sessions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BgpModel.findBgpSessionByIdParams,
    query: BgpModel.findBgpSessionByIdQuery,
    response: { 200: 'BgpSession', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['BGP'],
      summary: 'Retrieve a BGP session',
      description: 'Returns a BGP session',
      operationId: 'findBgpSessionById',
    },
  })
  .put('/bgp/sessions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BgpModel.updateBgpSessionParams,
    body: BgpModel.updateBgpSessionBody,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['BGP'],
      summary: 'Update the BGP session',
      description:
        'Updates the BGP session by either enabling or disabling the default route functionality.',
      operationId: 'updateBgpSession',
    },
  })
  .delete('/bgp/sessions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BgpModel.deleteBgpSessionParams,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['BGP'],
      summary: 'Delete the BGP session',
      description: 'Deletes the BGP session.',
      operationId: 'deleteBgpSession',
    },
  })
