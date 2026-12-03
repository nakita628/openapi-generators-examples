import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  GrantBlockSchema,
} from '../../components/schemas'
import { GrantBlocksModel } from './model'

export const grantBlocks = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    GrantBlock: GrantBlockSchema,
  })
  .get('/grant_blocks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GrantBlocksModel.list_grant_blocksQuery,
    headers: GrantBlocksModel.list_grant_blocksHeaders,
    response: {
      200: GrantBlocksModel.list_grant_blocksResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['grant_blocks'],
      summary: 'List grant blocks',
      description:
        'Returns a list of grant blocks meeting all the conditions specified in the filter parameters below.\n',
      operationId: 'list_grant_blocks',
      security: [{ BasicAuth: [] }],
    },
  })
